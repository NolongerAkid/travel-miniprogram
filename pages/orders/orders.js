// pages/orders/orders.js
var api = require('../../utils/api')

var tabs = [
  { key: 'all', label: '全部' },
  { key: 'pending_pay', label: '待付款' },
  { key: 'pending_travel', label: '待出行' },
  { key: 'completed', label: '已完成' },
  { key: 'cancelled', label: '已取消' }
];

var emptyTexts = {
  all: '暂无订单，快去预订心仪的旅行线路吧',
  pending_pay: '没有待付款的订单',
  pending_travel: '没有待出行的订单，快去预订吧',
  completed: '还没有完成的旅行，期待您的第一次出发',
  cancelled: '没有已取消的订单'
};

// 状态文本映射
var statusTextMap = {
  pending_pay: '待付款',
  pending_travel: '待出行',
  completed: '已完成',
  cancelled: '已取消'
};

Page({
  data: {
    tabs: tabs,
    activeTab: 'all',
    orders: [],
    filteredOrders: [],
    emptyText: '',
    loading: false
  },

  onLoad: function () {
    // onShow 会触发加载
  },

  onShow: function () {
    this.loadOrders()
  },

  loadOrders: function () {
    var that = this
    var status = this.data.activeTab === 'all' ? '' : this.data.activeTab
    this.setData({ loading: true })
    wx.showLoading({ title: '加载中...' })

    api.getOrders(status).then(function (data) {
      wx.hideLoading()
      var orders = Array.isArray(data) ? data : (data.list || data.orders || data.rows || [])
      // 解析 JSON 字符串字段并补充 statusText
      orders = orders.map(function (o) {
        if (!o.statusText && o.status) {
          o.statusText = statusTextMap[o.status] || o.status
        }
        // 封面图片：优先使用上传的图片
        if (o.tour_cover_image) {
          o.coverImage = api.BASE_ROOT + o.tour_cover_image
        }
        // 渐变色兜底
        if (o.tour_cover_color) {
          o.coverGradient = 'linear-gradient(135deg, ' + o.tour_cover_color + ')'
        }
        return o
      })
      that.setData({
        orders: orders,
        filteredOrders: orders,
        emptyText: emptyTexts[that.data.activeTab] || '暂无订单',
        loading: false
      })
    }).catch(function (err) {
      wx.hideLoading()
      that.setData({ loading: false })
      wx.showToast({ title: '加载订单失败: ' + (err || '网络异常'), icon: 'none' })
      console.error('loadOrders error:', err)
    })
  },

  onTabChange: function (e) {
    var key = e.currentTarget.dataset.key;
    this.setData({ activeTab: key });
    this.loadOrders()
  },

  onCancelOrder: function (e) {
    var id = e.currentTarget.dataset.id;
    var that = this;
    wx.showModal({
      title: '取消订单',
      content: '确定取消该订单吗？取消后不可恢复。',
      confirmColor: '#DC2626',
      success: function (res) {
        if (res.confirm) {
          wx.showLoading({ title: '处理中...' })
          api.updateOrderStatus(id, 'cancelled').then(function () {
            wx.hideLoading()
            wx.showToast({ title: '订单已取消', icon: 'success' });
            that.loadOrders()
          }).catch(function (err) {
            wx.hideLoading()
            wx.showToast({ title: '取消失败: ' + (err || '网络异常'), icon: 'none' })
            console.error('cancelOrder error:', err)
          })
        }
      }
    });
  },

  onPayOrder: function (e) {
    var id = e.currentTarget.dataset.id;
    var that = this;
    wx.showModal({
      title: '确认支付',
      content: '确认完成支付？',
      confirmText: '确认支付',
      confirmColor: '#007AFF',
      success: function (res) {
        if (res.confirm) {
          wx.showLoading({ title: '支付中...' });
          // 调用真实支付流程（开发环境自动走模拟支付）
          api.requestPayment(id).then(function () {
            wx.hideLoading()
            wx.showToast({ title: '支付成功', icon: 'success' });
            that.loadOrders()
          }).catch(function (err) {
            wx.hideLoading()
            wx.showToast({ title: err || '支付失败', icon: 'none' })
            console.error('payOrder error:', err)
          })
        }
      }
    });
  },

  onViewDetail: function (e) {
    var id = e.currentTarget.dataset.id;
    var order = null;
    var orders = this.data.orders;
    for (var i = 0; i < orders.length; i++) {
      if (orders[i].id === id) { order = orders[i]; break; }
    }
    if (!order) return;
    var info = '订单号: ' + (order.order_no || '') + '\n'
      + '线路: ' + (order.tour_title || '-') + '\n'
      + '出行日期: ' + (order.travel_date || '-') + '\n'
      + '人数: ' + (order.adult_count || 1) + '大' + (order.child_count || 0) + '小\n'
      + '金额: ¥' + (order.total_price || 0);
    wx.showModal({ title: '订单详情', content: info, showCancel: false });
  },

  onContactService: function () {
    wx.openCustomerServiceChat({
      extInfo: { url: '' },
      corpId: 'wwac95061aa6ec2b2d',
      fail: function () {
        wx.showModal({
          title: '联系客服',
          content: '客服电话：400-888-6666\n服务时间：9:00-21:00',
          showCancel: false,
          confirmText: '知道了'
        });
      }
    });
  },

  onReview: function (e) {
    wx.showToast({ title: '评价功能开发中', icon: 'none' });
  },

  onRebook: function (e) {
    var tourId = e.currentTarget.dataset.tourId || e.currentTarget.dataset.id;
    if (tourId) {
      wx.navigateTo({ url: '/pages/booking/booking?id=' + tourId });
    } else {
      wx.switchTab({ url: '/pages/list/list' });
    }
  }
});
