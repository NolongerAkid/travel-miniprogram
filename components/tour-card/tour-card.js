Component({
  properties: {
    tour: {
      type: Object,
      value: {}
    }
  },

  methods: {
    onTap() {
      const id = this.data.tour.id;
      if (id) {
        wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
      }
    }
  }
});
