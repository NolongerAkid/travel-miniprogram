const BASE_URL = 'http://localhost:3000/api';

const request = (url, method = 'GET', data = {}) => {
  return new Promise((resolve, reject) => {
    wx.request({
      url: BASE_URL + url,
      method,
      data,
      header: { 'Content-Type': 'application/json' },
      success(res) {
        if (res.data.code === 0) {
          resolve(res.data.data);
        } else {
          reject(res.data.message || '请求失败');
        }
      },
      fail(err) {
        reject(err.errMsg || '网络错误');
      }
    });
  });
};

function queryString(params) {
  return Object.keys(params || {})
    .filter(k => params[k] !== '' && params[k] !== undefined && params[k] !== null)
    .map(k => k + '=' + encodeURIComponent(params[k]))
    .join('&');
}

module.exports = {
  // 首页
  getHomeData: () => request('/wx/home'),

  // 线路
  getTours: (params) => {
    var qs = queryString(params);
    return request('/wx/tours' + (qs ? '?' + qs : ''));
  },
  getTourDetail: (id) => request('/wx/tours/' + id),

  // 订单
  getOrders: (status) => request('/orders' + (status ? '?status=' + status : '')),
  createOrder: (data) => request('/orders', 'POST', data),
  updateOrderStatus: (id, status) => request('/orders/' + id + '/status', 'PATCH', { status }),

  // 客服
  sendMessage: (convId, content) => request('/conversations/' + convId + '/messages', 'POST', { content, sender: 'user' }),
};
