function shopPage() {
  return {
    cart: 0,
    menuOpen: false,
    subscribed: false,

    addToCart: function () {
      this.cart = this.cart + 1;
    }
  };
}
