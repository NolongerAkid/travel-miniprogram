const app = getApp()
const api = require('../../utils/api')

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
    this.setData({
      statusBarHeight: app.globalData.statusBarHeight,
      currentCity: app.globalData.currentCity,
      bannerList: app.globalData.bannerList,
      categories: app.globalData.categories
    })
    this.loadHomeData()
  },

  loadHomeData() {
    wx.showLoading({ title: '加载中...' })
    api.getHomeData().then(data => {
      wx.hideLoading()
      var hotTours = (data.hotRecommend || data.hotTours || []).map(this.parseTour)
      var specialTours = (data.specialOffers || data.specialTours || []).map(this.parseTour)
      // 如果 API 返回了 banners / categories 则覆盖
      var updates = { hotTours: hotTours, specialTours: specialTours }
      if (data.banners && data.banners.length) {
        updates.bannerList = data.banners
      }
      if (data.categories && data.categories.length) {
        updates.categories = data.categories
      }
      this.setData(updates)
    }).catch(err => {
      wx.hideLoading()
      wx.showToast({ title: '加载失败: ' + (err || '网络异常'), icon: 'none' })
      console.error('getHomeData error:', err)
    })
  },

  // 解析后端返回的 JSON 字符串字段
  parseTour(tour) {
    if (!tour) return tour
    if (tour.original_price !== undefined) tour.originalPrice = tour.original_price
    if (tour.sales_count !== undefined) tour.salesCount = tour.sales_count
    // 封面图片：优先使用上传的图片，否则用渐变色
    if (tour.cover_image) {
      tour.coverImage = api.BASE_ROOT + tour.cover_image
      tour.hasCoverImage = true
    } else if (tour.cover_color !== undefined) {
      tour.coverImage = tour.cover_color
      tour.hasCoverImage = false
    }
    try {
      if (typeof tour.tags === 'string') tour.tags = JSON.parse(tour.tags)
    } catch (e) {}
    try {
      if (typeof tour.itinerary === 'string') tour.itinerary = JSON.parse(tour.itinerary)
    } catch (e) {}
    return tour
  },

  onBannerChange(e) {
    this.setData({ currentBanner: e.detail.current })
  },

  onSearchFocus() {
    wx.switchTab({ url: '/pages/list/list' })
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
