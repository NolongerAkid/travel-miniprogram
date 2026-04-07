// pages/list/list.js

var mockRoutes = [
  {
    id: 1,
    title: '云南大理丽江5天4晚深度游',
    description: '打卡洱海环游、丽江古城、玉龙雪山，感受彩云之南的浪漫与壮美',
    price: 2980,
    originalPrice: 4580,
    days: 5,
    nights: 4,
    departure: '北京',
    destination: '云南',
    sales: 3256,
    rating: 4.9,
    tags: ['热门', '纯玩无购物'],
    coverGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: 2,
    title: '三亚亚龙湾4天3晚亲子度假',
    description: '入住海景酒店，畅玩蜈支洲岛、亚特兰蒂斯水世界',
    price: 3580,
    originalPrice: 5200,
    days: 4,
    nights: 3,
    departure: '上海',
    destination: '海南',
    sales: 2180,
    rating: 4.8,
    tags: ['亲子', '海滨度假'],
    coverGradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    id: 3,
    title: '日本东京大阪7天6晚自由行',
    description: '东京银座、浅草寺、大阪道顿堀、京都岚山竹林，一次玩遍经典',
    price: 6999,
    originalPrice: 9800,
    days: 7,
    nights: 6,
    departure: '上海',
    destination: '日本',
    sales: 1890,
    rating: 4.9,
    tags: ['自由行', '含签证'],
    coverGradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)'
  },
  {
    id: 4,
    title: '成都九寨沟黄龙6天5晚跟团游',
    description: '九寨沟五花海、黄龙五彩池，成都宽窄巷子美食之旅',
    price: 3280,
    originalPrice: 4880,
    days: 6,
    nights: 5,
    departure: '成都',
    destination: '四川',
    sales: 2560,
    rating: 4.7,
    tags: ['跟团', '自然风光'],
    coverGradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    id: 5,
    title: '泰国曼谷芭提雅6天5晚品质游',
    description: '大皇宫、四面佛、芭提雅海滩，体验泰式风情与美食',
    price: 3999,
    originalPrice: 5999,
    days: 6,
    nights: 5,
    departure: '广州',
    destination: '泰国',
    sales: 4120,
    rating: 4.6,
    tags: ['出境热销', '含接送机'],
    coverGradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  },
  {
    id: 6,
    title: '西藏拉萨林芝8天7晚朝圣之旅',
    description: '布达拉宫、纳木错、雅鲁藏布大峡谷、林芝桃花沟',
    price: 4580,
    originalPrice: 6880,
    days: 8,
    nights: 7,
    departure: '成都',
    destination: '西藏',
    sales: 980,
    rating: 4.9,
    tags: ['人气推荐', '含氧气瓶'],
    coverGradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  },
  {
    id: 7,
    title: '桂林阳朔3天2晚山水精华游',
    description: '漓江竹筏漂流、遇龙河、银子岩、西街夜景',
    price: 1580,
    originalPrice: 2380,
    days: 3,
    nights: 2,
    departure: '广州',
    destination: '广西',
    sales: 5600,
    rating: 4.8,
    tags: ['周末游', '性价比'],
    coverGradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)'
  },
  {
    id: 8,
    title: '新疆伊犁独库公路10天9晚自驾',
    description: '独库公路全线、那拉提草原、赛里木湖、薰衣草花海',
    price: 7980,
    originalPrice: 11800,
    days: 10,
    nights: 9,
    departure: '乌鲁木齐',
    destination: '新疆',
    sales: 680,
    rating: 4.9,
    tags: ['自驾', '深度探索'],
    coverGradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)'
  },
  {
    id: 9,
    title: '马尔代夫5天4晚蜜月套餐',
    description: '水上别墅、浮潜体验、落日巡航，给最爱的人一段海岛时光',
    price: 12999,
    originalPrice: 18800,
    days: 5,
    nights: 4,
    departure: '北京',
    destination: '马尔代夫',
    sales: 520,
    rating: 5.0,
    tags: ['蜜月', '一价全包'],
    coverGradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)'
  },
  {
    id: 10,
    title: '北海道札幌小樽5天4晚冬季限定',
    description: '滑雪温泉、小樽运河、白色恋人工厂，北国冬日浪漫之旅',
    price: 8599,
    originalPrice: 12000,
    days: 5,
    nights: 4,
    departure: '上海',
    destination: '日本',
    sales: 1340,
    rating: 4.8,
    tags: ['冬季限定', '温泉滑雪'],
    coverGradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)'
  },
  {
    id: 11,
    title: '张家界天门山玻璃栈道4天3晚',
    description: '天门山索道、玻璃栈道、凤凰古城夜景，湘西秘境探险',
    price: 2280,
    originalPrice: 3280,
    days: 4,
    nights: 3,
    departure: '长沙',
    destination: '湖南',
    sales: 3890,
    rating: 4.7,
    tags: ['网红打卡', '惊险刺激'],
    coverGradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
  },
  {
    id: 12,
    title: '越南岘港会安5天4晚休闲游',
    description: '巴拿山乐园、美溪沙滩、会安古城灯笼街，东南亚小清新',
    price: 2999,
    originalPrice: 4500,
    days: 5,
    nights: 4,
    departure: '广州',
    destination: '越南',
    sales: 1560,
    rating: 4.6,
    tags: ['东南亚', '小众'],
    coverGradient: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)'
  }
]

Page({
  data: {
    keyword: '',
    allRoutes: [],
    filteredList: [],
    loading: false,
    noMore: false,
    page: 1,
    pageSize: 6,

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
    this.setData({ allRoutes: mockRoutes })
    this.loadData()
  },

  loadData: function () {
    this.setData({ loading: true })
    var that = this
    setTimeout(function () {
      that.applyFilters()
      that.setData({ loading: false })
    }, 500)
  },

  applyFilters: function () {
    var list = this.data.allRoutes.slice()
    var keyword = this.data.keyword
    var selectedDestination = this.data.selectedDestination
    var selectedDaysValue = this.data.selectedDaysValue
    var selectedPriceValue = this.data.selectedPriceValue
    var sortType = this.data.sortType
    var sortAsc = this.data.sortAsc

    if (keyword) {
      var kw = keyword.toLowerCase()
      list = list.filter(function (item) {
        return item.title.toLowerCase().indexOf(kw) >= 0 ||
          item.destination.toLowerCase().indexOf(kw) >= 0 ||
          item.description.toLowerCase().indexOf(kw) >= 0
      })
    }

    if (selectedDestination) {
      list = list.filter(function (item) { return item.destination === selectedDestination })
    }

    if (selectedDaysValue) {
      var parts = selectedDaysValue.split('-')
      var min = parseInt(parts[0])
      var max = parseInt(parts[1])
      list = list.filter(function (item) { return item.days >= min && item.days <= max })
    }

    if (selectedPriceValue) {
      var pParts = selectedPriceValue.split('-')
      var pMin = parseInt(pParts[0])
      var pMax = parseInt(pParts[1])
      list = list.filter(function (item) { return item.price >= pMin && item.price <= pMax })
    }

    switch (sortType) {
      case 'price':
        list.sort(function (a, b) { return sortAsc ? a.price - b.price : b.price - a.price })
        break
      case 'sales':
        list.sort(function (a, b) { return b.sales - a.sales })
        break
      case 'rating':
        list.sort(function (a, b) { return b.rating - a.rating })
        break
      default:
        break
    }

    var page = this.data.page
    var pageSize = this.data.pageSize
    var pagedList = list.slice(0, page * pageSize)
    var noMore = pagedList.length >= list.length

    this._fullFilteredList = list
    this.setData({
      filteredList: pagedList,
      noMore: noMore
    })
  },

  onSearchInput: function (e) {
    this.setData({ keyword: e.detail.value })
  },

  onSearch: function () {
    this.setData({ page: 1 })
    this.applyFilters()
  },

  onClearSearch: function () {
    this.setData({ keyword: '', page: 1 })
    this.applyFilters()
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
    this.applyFilters()
  },

  onSort: function (e) {
    var type = e.currentTarget.dataset.type
    var sortAsc = true
    if (type === 'price' && this.data.sortType === 'price') {
      sortAsc = !this.data.sortAsc
    }
    this.setData({ sortType: type, sortAsc: sortAsc, page: 1 })
    this.applyFilters()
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
    this.applyFilters()
  },

  goDetail: function (e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id })
  },

  onPullDownRefresh: function () {
    this.setData({ page: 1 })
    this.applyFilters()
    setTimeout(function () {
      wx.stopPullDownRefresh()
    }, 600)
  },

  onReachBottom: function () {
    if (this.data.noMore || this.data.loading) return
    var that = this
    this.setData({
      loading: true,
      page: this.data.page + 1
    })
    setTimeout(function () {
      that.applyFilters()
      that.setData({ loading: false })
    }, 500)
  }
})
