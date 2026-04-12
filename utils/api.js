// 自动判断环境：开发工具用 localhost，真机用线上域名
// var BASE_URL = 'https://api.qiharshuangfeng.com/api';
// 本地调试时取消下面这行的注释：
var BASE_URL = 'http://localhost:3000/api';
var BASE_ROOT = BASE_URL.replace('/api', '');

// token 存储
var _token = '';

var setToken = function (token) {
  _token = token;
  try { wx.setStorageSync('travel_token', token); } catch (e) {}
};

var getToken = function () {
  if (_token) return _token;
  try { _token = wx.getStorageSync('travel_token') || ''; } catch (e) {}
  return _token;
};

var request = function (url, method, data) {
  method = method || 'GET';
  data = data || {};
  var header = { 'Content-Type': 'application/json' };
  var token = getToken();
  if (token) {
    header['Authorization'] = 'Bearer ' + token;
  }

  return new Promise(function (resolve, reject) {
    wx.request({
      url: BASE_URL + url,
      method: method,
      data: data,
      header: header,
      success: function (res) {
        if (res.data.code === 0) {
          resolve(res.data.data);
        } else {
          reject(res.data.message || '请求失败');
        }
      },
      fail: function (err) {
        reject(err.errMsg || '网络错误');
      }
    });
  });
};

function queryString(params) {
  return Object.keys(params || {})
    .filter(function (k) { return params[k] !== '' && params[k] !== undefined && params[k] !== null; })
    .map(function (k) { return k + '=' + encodeURIComponent(params[k]); })
    .join('&');
}

module.exports = {
  BASE_ROOT: BASE_ROOT,
  setToken: setToken,
  getToken: getToken,

  // ==================== 微信登录 ====================
  wxLogin: function () {
    return new Promise(function (resolve, reject) {
      wx.login({
        success: function (loginRes) {
          if (!loginRes.code) {
            reject('wx.login 失败');
            return;
          }
          // 发送 code 到后端换取 token
          request('/wx/login', 'POST', { code: loginRes.code })
            .then(function (data) {
              if (data.token) {
                setToken(data.token);
              }
              resolve(data);
            })
            .catch(reject);
        },
        fail: function (err) {
          reject(err.errMsg || 'wx.login 失败');
        }
      });
    });
  },

  // ==================== 首页 ====================
  getHomeData: function () { return request('/wx/home'); },

  // ==================== 线路 ====================
  getTours: function (params) {
    var qs = queryString(params);
    return request('/wx/tours' + (qs ? '?' + qs : ''));
  },
  getTourDetail: function (id) { return request('/wx/tours/' + id); },

  // ==================== 订单 ====================
  getOrders: function (status) { return request('/wx/orders' + (status ? '?status=' + status : '')); },
  createOrder: function (data) { return request('/orders', 'POST', data); },
  updateOrderStatus: function (id, status) { return request('/orders/' + id + '/status', 'PATCH', { status: status }); },

  // ==================== 支付 ====================
  createPayment: function (orderId) { return request('/wx/pay/create', 'POST', { orderId: orderId }); },
  mockPayComplete: function (orderId) { return request('/wx/pay/mock-complete', 'POST', { orderId: orderId }); },

  // 发起微信支付（真实环境用 wx.requestPayment）
  requestPayment: function (orderId) {
    var self = this;
    return new Promise(function (resolve, reject) {
      // 先创建支付订单获取支付参数
      self.createPayment(orderId).then(function (payParams) {
        // 检查是否为开发模式的模拟参数
        if (payParams.package && payParams.package.indexOf('dev_mock') >= 0) {
          // 开发模式：使用模拟支付完成
          self.mockPayComplete(orderId).then(resolve).catch(reject);
          return;
        }

        // 生产模式：调用微信支付
        wx.requestPayment({
          timeStamp: payParams.timeStamp,
          nonceStr: payParams.nonceStr,
          package: payParams.package,
          signType: payParams.signType || 'RSA',
          paySign: payParams.paySign,
          success: function () { resolve({ success: true }); },
          fail: function (err) {
            if (err.errMsg && err.errMsg.indexOf('cancel') >= 0) {
              reject('用户取消支付');
            } else {
              reject(err.errMsg || '支付失败');
            }
          }
        });
      }).catch(reject);
    });
  },

  // ==================== 客服 ====================
  sendMessage: function (convId, content) { return request('/conversations/' + convId + '/messages', 'POST', { content: content, sender: 'user' }); }
};
