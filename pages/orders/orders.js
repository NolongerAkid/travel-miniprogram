// pages/orders/orders.js

var mockOrders = [
  {
    id: 'ORD20260401001',
    routeTitle: '丽江大理双城5日深度游',
    coverColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    date: '2026-04-15',
    adultCount: 2,
    childCount: 1,
    totalPrice: 7440,
    status: 'pending_pay',
    statusText: '待付款',
    createTime: '2026-04-01 10:30'
  },
  {
    id: 'ORD20260402002',
    routeTitle: '张家界凤凰古城4日精华游',
    coverColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    date: '2026-04-20',
    adultCount: 2,
    childCount: 0,
    totalPrice: 5160,
    status: 'pending_travel',
    statusText: '待出行',
    createTime: '2026-04-02 14:20'
  },
  {
    id: 'ORD20260320003',
    routeTitle: '三亚亚龙湾6日度假之旅',
    coverColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    date: '2026-03-25',
    adultCount: 1,
    childCount: 0,
    totalPrice: 3680,
    status: 'completed',
    statusText: '已完成',
    createTime: '2026-03-20 09:15'
  },
  {
    id: 'ORD20260315004',
    routeTitle: '成都九寨沟黄龙7日游',
    coverColor: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    date: '2026-03-22',
    adultCount: 3,
    childCount: 2,
    totalPrice: 13120,
    status: 'cancelled',
    statusText: '已取消',
    createTime: '2026-03-15 16:40'
  },
  {
    id: 'ORD20260405005',
    routeTitle: '西安兵马俑华山3日游',
    coverColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    date: '2026-04-25',
    adultCount: 1,
    childCount: 1,
    totalPrice: 2820,
    status: 'pending_pay',
    statusText: '待付款',
    createTime: '2026-04-05 20:10'
  },
  {
    id: 'ORD20260310006',
    routeTitle: '桂林阳朔漓江4日游',
    coverColor: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    date: '2026-03-15',
    adultCount: 2,
    childCount: 0,
    totalPrice: 4360,
    status: 'completed',
    statusText: '已完成',
    createTime: '2026-03-10 11:25'
  }
];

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

Page({
  data: {
    tabs: tabs,
    activeTab: 'all',
    orders: [],
    filteredOrders: [],
    emptyText: ''
  },

  onLoad: function () {
    this.setData({ orders: mockOrders });
    this.filterOrders('all');
  },

  onShow: function () {
    this.filterOrders(this.data.activeTab);
  },

  onTabChange: function (e) {
    var key = e.currentTarget.dataset.key;
    this.setData({ activeTab: key });
    this.filterOrders(key);
  },

  filterOrders: function (tabKey) {
    var filtered;
    if (tabKey === 'all') {
      filtered = this.data.orders;
    } else {
      filtered = this.data.orders.filter(function (o) {
        return o.status === tabKey;
      });
    }
    this.setData({
      filteredOrders: filtered,
      emptyText: emptyTexts[tabKey] || '暂无订单'
    });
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
          var orders = that.data.orders.map(function (o) {
            if (o.id === id) {
              return Object.assign({}, o, { status: 'cancelled', statusText: '已取消' });
            }
            return o;
          });
          that.setData({ orders: orders });
          that.filterOrders(that.data.activeTab);
          wx.showToast({ title: '订单已取消', icon: 'success' });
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
      confirmColor: '#0EA5E9',
      success: function (res) {
        if (res.confirm) {
          wx.showLoading({ title: '支付中...' });
          setTimeout(function () {
            wx.hideLoading();
            var orders = that.data.orders.map(function (o) {
              if (o.id === id) {
                return Object.assign({}, o, { status: 'pending_travel', statusText: '待出行' });
              }
              return o;
            });
            that.setData({ orders: orders });
            that.filterOrders(that.data.activeTab);
            wx.showToast({ title: '支付成功', icon: 'success' });
          }, 1000);
        }
      }
    });
  },

  onViewDetail: function (e) {
    wx.showToast({ title: '查看详情', icon: 'none' });
  },

  onContactService: function () {
    wx.showModal({
      title: '联系客服',
      content: '客服电话：400-888-6666\n服务时间：9:00-21:00',
      showCancel: false,
      confirmText: '知道了'
    });
  },

  onReview: function (e) {
    wx.showToast({ title: '评价功能开发中', icon: 'none' });
  },

  onRebook: function (e) {
    wx.navigateTo({ url: '/pages/booking/booking?id=1' });
  }
});
