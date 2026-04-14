// pages/list/list.js
var api = require('../../utils/api')

Page({
  data: {
    keyword: '',
    filteredList: [],
    loading: false,
    noMore: false,
    page: 1,
    pageSize: 6,
    total: 0,

    showFilterPanel: false,
    activeFilter: '',
    selectedDestination: '',
    selectedDays: '',
    selectedDaysValue: '',
    selectedPrice: '',
    selectedPriceValue: '',

    sortType: 'default',
    sortAsc: true,

    destinations: ['云南', '海南', '四川', '广西', '湖南', '西藏', '新疆', '日本', '泰国', '越南', '马尔代夫'],
    daysOptions: [
      { label: '3天以内', value: '1-3' },
      { label: '4-5天', value: '4-5' },
      { label: '6-7天', value: '6-7' },
      { label: '8天以上', value: '8-99' }
    ],
    priceOptions: [
      { label: '2000以内', value: '0-2000' },
      { label: '2000-4000', value: '2000-4000' },
      { label: '4000-8000', value: '4000-8000' },
      { label: '8000以上', value: '8000-99999' }
    ]
  },

  onLoad: function () {
    this.loadTours(true)
  },

  // 构建查询参数
  buildParams: function () {
    var params = {
      page: this.data.page,
      pageSize: this.data.pageSize
    }
    if (this.data.keyword) {
      params.search = this.data.keyword
    }
    if (this.data.selectedDestination) {
      params.destination = this.data.selectedDestination
    }
    if (this.data.selectedDaysValue) {
      params.days = this.data.selectedDaysValue
    }
    if (this.data.selectedPriceValue) {
      params.price = this.data.selectedPriceValue
    }
    if (this.data.sortType && this.data.sortType !== 'default') {
      params.sort = this.data.sortType
      params.order = this.data.sortAsc ? 'asc' : 'desc'
    }
    return params
  },

  // 解析 JSON 字符串字段
  parseTour: function (tour) {
    if (!tour) return tour
    // snake_case → camelCase
    if (tour.original_price !== undefined) tour.originalPrice = tour.original_price
    if (tour.sales_count !== undefined) {
      tour.salesCount = tour.sales_count
      tour.sales = tour.sales_count
    }
    // duration → days/nights
    if (tour.duration && !tour.days) {
      tour.days = tour.duration
      tour.nights = tour.duration - 1
    }
    // subtitle → description (for list card)
    if (tour.subtitle && !tour.description) {
      tour.description = tour.subtitle
    }
    // 封面图片：优先使用上传的图片
    if (tour.cover_image) {
      tour.coverImage = api.BASE_ROOT + tour.cover_image
      tour.hasCoverImage = true
    } else if (tour.cover_color) {
      var gradient = 'linear-gradient(135deg, ' + tour.cover_color + ')'
      tour.coverImage = gradient
      tour.coverGradient = gradient
      tour.hasCoverImage = false
    }
    try { if (typeof tour.tags === 'string') tour.tags = JSON.parse(tour.tags) } catch (e) {}
    try { if (typeof tour.itinerary === 'string') tour.itinerary = JSON.parse(tour.itinerary) } catch (e) {}
    return tour
  },

  // 加载线路列表
  loadTours: function (reset) {
    if (this.data.loading) return
    var that = this
    this.setData({ loading: true })

    if (reset) {
      wx.showLoading({ title: '加载中...' })
    }

    var params = this.buildParams()
    api.getTours(params).then(function (data) {
      wx.hideLoading()
      // data 可能是 { list, total, page, pageSize } 或直接是数组
      var list = Array.isArray(data) ? data : (data.list || data.tours || data.rows || [])
      var total = Array.isArray(data) ? list.length : (data.total || 0)
      list = list.map(that.parseTour)

      var currentList = reset ? list : that.data.filteredList.concat(list)
      var noMore = currentList.length >= total || list.length < that.data.pageSize

      that.setData({
        filteredList: currentList,
        total: total,
        noMore: noMore,
        loading: false
      })
    }).catch(function (err) {
      wx.hideLoading()
      that.setData({ loading: false })
      wx.showToast({ title: '加载失败: ' + (err || '网络异常'), icon: 'none' })
      console.error('loadTours error:', err)
    })
  },

  onSearchInput: function (e) {
    this.setData({ keyword: e.detail.value })
  },

  onSearch: function () {
    this.setData({ page: 1 })
    this.loadTours(true)
  },

  onClearSearch: function () {
    this.setData({ keyword: '', page: 1 })
    this.loadTours(true)
  },

  toggleFilter: function (e) {
    var type = e.currentTarget.dataset.type
    if (this.data.activeFilter === type && this.data.showFilterPanel) {
      this.closeFilter()
    } else {
      this.setData({ activeFilter: type, showFilterPanel: true })
    }
  },

  closeFilter: function () {
    this.setData({ showFilterPanel: false, activeFilter: '' })
  },

  selectFilter: function (e) {
    var dataset = e.currentTarget.dataset
    var type = dataset.type
    var value = dataset.value
    var label = dataset.label
    var updates = { page: 1 }

    switch (type) {
      case 'destination':
        updates.selectedDestination = value
        break
      case 'days':
        updates.selectedDays = label || ''
        updates.selectedDaysValue = value
        break
      case 'price':
        updates.selectedPrice = label || ''
        updates.selectedPriceValue = value
        break
    }

    this.setData(updates)
    this.closeFilter()
    this.loadTours(true)
  },

  onSort: function (e) {
    var type = e.currentTarget.dataset.type
    var sortAsc = true
    if (type === 'price' && this.data.sortType === 'price') {
      sortAsc = !this.data.sortAsc
    }
    this.setData({ sortType: type, sortAsc: sortAsc, page: 1 })
    this.loadTours(true)
  },

  onReset: function () {
    this.setData({
      keyword: '',
      selectedDestination: '',
      selectedDays: '',
      selectedDaysValue: '',
      selectedPrice: '',
      selectedPriceValue: '',
      sortType: 'default',
      sortAsc: true,
      page: 1
    })
    this.loadTours(true)
  },

  goDetail: function (e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id })
  },

  onPullDownRefresh: function () {
    this.setData({ page: 1 })
    var that = this
    this.loadTours(true)
    setTimeout(function () {
      wx.stopPullDownRefresh()
    }, 600)
  },

  onReachBottom: function () {
    if (this.data.noMore || this.data.loading) return
    this.setData({ page: this.data.page + 1 })
    this.loadTours(false)
  }
})
