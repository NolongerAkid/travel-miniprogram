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
    currentBanner: 0,
    enableAmbient: false
  },

  onLoad() {
    this.setData({
      statusBarHeight: app.globalData.statusBarHeight,
      currentCity: app.globalData.currentCity,
      bannerList: app.globalData.bannerList,
      categories: app.globalData.categories,
      enableAmbient: app.globalData.enableAmbient
    })
    this.loadHomeData()
  },

  loadHomeData() {
    wx.showLoading({ title: '加载中...' })
    api.getHomeData().then(data => {
      wx.hideLoading()
      var hotTours = (data.hotRecommend || data.hotTours || []).map(this.parseTour)
      var specialTours = (data.specialOffers || data.specialTours || []).map(this.parseTour)
      var updates = { hotTours: hotTours, specialTours: specialTours }

      // 将 API banners 数据转换为模板所需的格式
      if (data.banners && data.banners.length) {
        updates.bannerList = data.banners.map(b => {
          var item = { id: b.id, title: b.title, subtitle: b.subtitle }
          // cover_image → image（完整 URL）
          if (b.cover_image) {
            item.image = api.BASE_ROOT + b.cover_image
          }
          // cover_color "c1,c2" → color1 / color2
          if (b.cover_color) {
            var colors = b.cover_color.split(',')
            item.color1 = colors[0] || '#1D1D1F'
            item.color2 = colors[1] || '#3A3A3C'
          } else {
            item.color1 = '#1D1D1F'
            item.color2 = '#3A3A3C'
          }
          if (b.price) item.price = b.price
          if (b.original_price) item.originalPrice = b.original_price
          return item
        })
      }
      // 不覆盖 globalData 的 categories（API 返回的是纯字符串数组，缺少 iconType）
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
    } else if (tour.cover_color) {
      tour.coverImage = 'linear-gradient(135deg, ' + tour.cover_color + ')'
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
