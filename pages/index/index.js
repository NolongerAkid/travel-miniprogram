const app = getApp()

Page({
  data: {
    statusBarHeight: 0,
    currentCity: '北京',
    searchValue: '',
    bannerList: [],
    categories: [],
    hotTours: [],
    specialTours: [],
    currentBanner: 0
  },

  onLoad() {
    const { bannerList, categories, tourList, currentCity } = app.globalData
    // 热门推荐取前5条
    const hotTours = tourList.filter(t => t.salesCount > 1500)
    // 特价专区取有较大折扣的
    const specialTours = tourList.filter(t => (t.originalPrice - t.price) / t.originalPrice > 0.3)

    this.setData({
      statusBarHeight: app.globalData.statusBarHeight,
      currentCity,
      bannerList,
      categories,
      hotTours,
      specialTours
    })
  },

  onBannerChange(e) {
    this.setData({ currentBanner: e.detail.current })
  },

  onSearchFocus() {
    wx.navigateTo({ url: '/pages/list/list?focus=1' })
  },

  onCityTap() {
    // 未来接入城市选择
    wx.showToast({ title: '城市选择开发中', icon: 'none' })
  },

  onCategoryTap(e) {
    const { id, name } = e.currentTarget.dataset
    wx.switchTab({ url: '/pages/list/list' })
  },

  onTourTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` })
  },

  onBannerTap(e) {
    const { id } = e.currentTarget.dataset
    wx.switchTab({ url: '/pages/list/list' })
  },

  onViewMoreHot() {
    wx.switchTab({ url: '/pages/list/list' })
  },

  onViewMoreSpecial() {
    wx.switchTab({ url: '/pages/list/list' })
  },

  onShareAppMessage() {
    return {
      title: '畅游旅行 - 发现世界的美好',
      path: '/pages/index/index'
    }
  }
})
