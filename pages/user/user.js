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
    // 菜单分三组，匹配新 WXML 结构
    menuGroup1: [
      { id: 'favorite', title: '我的收藏', iconBg: 'rgba(255, 59, 48, 0.1)', iconClass: 'icon-heart', tap: 'comingSoon' },
      { id: 'coupon', title: '优惠券', iconBg: 'rgba(255, 107, 53, 0.1)', iconClass: 'icon-coupon', badge: '3张可用', tap: 'comingSoon' },
      { id: 'traveler', title: '出行人管理', iconBg: 'rgba(0, 122, 255, 0.1)', iconClass: 'icon-users', tap: 'comingSoon' },
      { id: 'footprint', title: '旅行足迹', iconBg: 'rgba(52, 199, 89, 0.1)', iconClass: 'icon-footprint', tap: 'comingSoon' }
    ],
    menuGroup2: [
      { id: 'service', title: '联系客服', iconBg: 'rgba(0, 122, 255, 0.1)', iconClass: 'icon-service', tap: 'openWxService' },
      { id: 'feedback', title: '意见反馈', iconBg: 'rgba(255, 149, 0, 0.1)', iconClass: 'icon-feedback', openType: 'feedback' }
    ],
    menuGroup3: [
      { id: 'about', title: '关于我们', iconBg: 'rgba(134, 134, 139, 0.1)', iconClass: 'icon-about', tap: 'comingSoon' },
      { id: 'settings', title: '设置', iconBg: 'rgba(134, 134, 139, 0.1)', iconClass: 'icon-settings', subtitle: 'v1.0.0', tap: 'comingSoon' }
    ],
    // 保留 menuList 供 stats-row bindtap 引用
    menuList: [
      { id: 'favorite', title: '我的收藏', tap: 'comingSoon' },
      { id: 'coupon', title: '优惠券', tap: 'comingSoon' },
      { id: 'traveler', title: '出行人管理', tap: 'comingSoon' },
      { id: 'footprint', title: '旅行足迹', tap: 'comingSoon' }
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
    var type = e.currentTarget.dataset.type;
    wx.navigateTo({ url: '/pages/orders/orders' });
  },

  onTapMenu(e) {
    var item = e.currentTarget.dataset.item;
    if (!item) return;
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
