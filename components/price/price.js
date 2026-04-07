Component({
  properties: {
    price: {
      type: Number,
      value: 0
    },
    originalPrice: {
      type: Number,
      value: 0
    }
  },

  observers: {
    'price': function(val) {
      this.setData({
        intPart: Math.floor(val),
        decPart: (val % 1).toFixed(2).substring(2)
      });
    }
  },

  data: {
    intPart: 0,
    decPart: '00'
  }
});
