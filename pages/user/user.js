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
      { id: 'favorite', icon: '', title: '我的收藏', tap: 'comingSoon' },
      { id: 'coupon', icon: '', title: '优惠券', badge: '3张可用', tap: 'comingSoon' },
      { id: 'traveler', icon: '', title: '出行人管理', tap: 'comingSoon' },
      { id: 'footprint', icon: '', title: '旅行足迹', tap: 'comingSoon' },
      { id: 'service', icon: '', title: '联系客服', tap: 'openWxService' },
      { id: 'feedback', icon: '', title: '意见反馈', openType: 'feedback' },
      { id: 'about', icon: '', title: '关于我们', tap: 'comingSoon' },
      { id: 'settings', icon: '', title: '设置', tap: 'comingSoon' }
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
    wx.showToast({ title: '功能开发中', icon: 'none' });
  },

  onTapOrder(e) {
    const type = e.currentTarget.dataset.type;
    wx.switchTab({ url: '/pages/orders/orders' });
  },

  onTapMenu(e) {
    const item = e.currentTarget.dataset.item;
    if (item.tap === 'comingSoon') {
      wx.showToast({ title: '功能开发中', icon: 'none' });
      return;
    }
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
      corpId: 'wwac95061aa6ec2b2d',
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
