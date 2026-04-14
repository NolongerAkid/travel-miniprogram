// pages/detail/detail.js
var api = require('../../utils/api')

Page({
  data: {
    detail: {},
    currentTab: 0,
    isFav: false,
    routeId: 0,
    loading: true
  },

  onLoad: function (options) {
    var id = parseInt(options.id) || 1
    this.setData({ routeId: id })
    this.loadDetail(id)
  },

  loadDetail: function (id) {
    var that = this
    wx.showLoading({ title: '加载中...' })
    this.setData({ loading: true })

    api.getTourDetail(id).then(function (data) {
      wx.hideLoading()
      var detail = that.parseDetail(data)
      that.setData({ detail: detail, loading: false })
      wx.setNavigationBarTitle({ title: detail.title || '线路详情' })
    }).catch(function (err) {
      wx.hideLoading()
      that.setData({ loading: false })
      wx.showToast({ title: '加载失败: ' + (err || '网络异常'), icon: 'none' })
      console.error('getTourDetail error:', err)
    })
  },

  // 解析后端返回的 JSON 字符串字段
  parseDetail: function (detail) {
    if (!detail) return detail
    var jsonFields = ['tags', 'banners', 'highlights', 'itinerary', 'costInclude', 'costExclude', 'cancelPolicy', 'notes', 'cost_include', 'cost_exclude', 'cancel_policy']
    jsonFields.forEach(function (field) {
      try {
        if (typeof detail[field] === 'string') {
          detail[field] = JSON.parse(detail[field])
        }
      } catch (e) {}
    })
    // 兼容下划线字段名映射为驼峰
    if (detail.cost_include && !detail.costInclude) detail.costInclude = detail.cost_include
    if (detail.cost_exclude && !detail.costExclude) detail.costExclude = detail.cost_exclude
    if (detail.cancel_policy && !detail.cancelPolicy) detail.cancelPolicy = detail.cancel_policy
    if (detail.original_price && !detail.originalPrice) detail.originalPrice = detail.original_price
    if (detail.sales_count !== undefined && !detail.sales) detail.sales = detail.sales_count
    if (detail.notices && !detail.notes) detail.notes = detail.notices

    // duration → days/nights
    if (detail.duration && !detail.days) {
      detail.days = detail.duration
      detail.nights = detail.duration - 1
    }

    // cancelPolicy/notes: 如果是字符串则拆分为数组（wxml 用 wx:for 遍历）
    if (typeof detail.cancelPolicy === 'string') {
      detail.cancelPolicy = detail.cancelPolicy.split(/[；\n]/).filter(function (s) { return s.trim() })
    }
    if (typeof detail.notes === 'string') {
      detail.notes = detail.notes.split(/[。\n]/).filter(function (s) { return s.trim() }).map(function (s) { return s + '。' })
    }

    // itinerary: desc → description 兼容
    if (Array.isArray(detail.itinerary)) {
      detail.itinerary = detail.itinerary.map(function (item) {
        if (item.desc && !item.description) item.description = item.desc
        return item
      })
    }

    // 封面图片处理
    if (detail.cover_image) {
      detail.coverImageUrl = api.BASE_ROOT + detail.cover_image
    }
    // 确保 banners 有默认值
    if (!detail.banners || !detail.banners.length) {
      if (detail.coverImageUrl) {
        detail.banners = [detail.coverImageUrl]
        detail.hasBannerImages = true
      } else {
        detail.banners = [
          'linear-gradient(135deg, #1D1D1F 0%, #3A3A3C 100%)',
          'linear-gradient(135deg, #2C2C2E 0%, #48484A 100%)',
          'linear-gradient(135deg, #3A3A3C 0%, #1D1D1F 100%)'
        ]
        detail.hasBannerImages = false
      }
    } else {
      detail.hasBannerImages = true
    }
    // 确保 highlights 有默认值
    if (!detail.highlights || !detail.highlights.length) {
      detail.highlights = [
        { title: '精选景点', desc: '当地必游景点', color: 'linear-gradient(135deg, #007AFF 0%, #5856D6 100%)' },
        { title: '品质住宿', desc: '精选星级酒店', color: 'linear-gradient(135deg, #34C759 0%, #30D158 100%)' },
        { title: '舒适交通', desc: '全程空调旅游车', color: 'linear-gradient(135deg, #FF6B35 0%, #FF9500 100%)' },
        { title: '地道美食', desc: '当地特色餐食', color: 'linear-gradient(135deg, #5AC8FA 0%, #007AFF 100%)' }
      ]
    }
    return detail
  },

  onBack: function () {
    wx.navigateBack()
  },

  switchTab: function (e) {
    this.setData({ currentTab: parseInt(e.currentTarget.dataset.index) })
  },

  toggleFav: function () {
    var isFav = !this.data.isFav
    this.setData({ isFav: isFav })
    wx.showToast({
      title: isFav ? '已收藏' : '已取消收藏',
      icon: 'none',
      duration: 1500
    })
  },

  onContact: function () {
    wx.openCustomerServiceChat({
      extInfo: { url: '' },
      corpId: 'wwac95061aa6ec2b2d',
      showMessageCard: true,
      sendMessageTitle: this.data.detail.title || '旅游线路咨询',
      sendMessagePath: '/pages/detail/detail?id=' + this.data.routeId,
      sendMessageImg: '',
      fail: function () {
        wx.showModal({
          title: '联系客服',
          content: '客服电话：400-888-6666\n服务时间：9:00-21:00',
          showCancel: false,
          confirmText: '知道了'
        })
      }
    })
  },

  onBook: function () {
    wx.navigateTo({
      url: '/pages/booking/booking?id=' + this.data.routeId
    })
  },

  onShareAppMessage: function () {
    return {
      title: this.data.detail.title,
      path: '/pages/detail/detail?id=' + this.data.routeId
    }
  }
})
