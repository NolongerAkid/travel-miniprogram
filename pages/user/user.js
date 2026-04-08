Page({
  data: {
    userInfo: {
      avatarUrl: '',
      nickName: '旅行者小明',
      memberLevel: '银卡会员',
      memberId: 'VIP20260001'
    },
    orderCounts: {
      pendingPay: 2,
      pendingTravel: 1,
      completed: 5,
      all: 8
    },
    menuList: [
      { id: 'favorite', icon: '', title: '我的收藏', url: '/pages/favorite/favorite' },
      { id: 'coupon', icon: '', title: '优惠券', badge: '3张可用', url: '/pages/coupon/coupon' },
      { id: 'traveler', icon: '', title: '出行人管理', url: '/pages/traveler/traveler' },
      { id: 'footprint', icon: '', title: '旅行足迹', subtitle: '已去过12个城市', url: '/pages/footprint/footprint' },
      { id: 'service', icon: '', title: '联系客服', tap: 'openWxService' },
      { id: 'feedback', icon: '', title: '意见反馈', openType: 'feedback' },
      { id: 'about', icon: '', title: '关于我们', url: '/pages/about/about' },
      { id: 'settings', icon: '', title: '设置', url: '/pages/settings/settings' }
    ],
    version: 'v1.0.0'
  },

  onLoad() {
    this.loadUserInfo();
  },

  onShow() {
    this.loadOrderCounts();
  },

  loadUserInfo() {
    // Mock: in real app, fetch from server
  },

  loadOrderCounts() {
    // Mock: in real app, fetch from server
  },

  onTapAvatar() {
    wx.navigateTo({ url: '/pages/profile/profile' });
  },

  onTapOrder(e) {
    const type = e.currentTarget.dataset.type;
    wx.navigateTo({ url: `/pages/orders/orders?type=${type}` });
  },

  onTapMenu(e) {
    const item = e.currentTarget.dataset.item;
    if (item.tap === 'openWxService') {
      this.openWxService();
      return;
    }
    if (item.openType) {
      return;
    }
    if (item.url) {
      wx.navigateTo({ url: item.url });
    }
  },

  openWxService() {
    wx.openCustomerServiceChat({
      extInfo: { url: '' },
      corpId: '',
      fail: function () {
        wx.showModal({
          title: '联系客服',
          content: '客服电话：400-888-6666\n服务时间：9:00-21:00',
          showCancel: false,
          confirmText: '知道了'
        })
      }
    })
  }
});
