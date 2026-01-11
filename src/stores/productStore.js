import { defineStore } from 'pinia';

export const useProductStore = defineStore('productStore', {
  state: () => ({
    products: [{"id": 1,"name": "Vue.js Póló","price": 4500,"image": "https://www.google.com/search?q=https://via.placeholder.com/150","stock": 5},
        {"id": 2,"name": "Bootstrap Bögre","price": 2500,"image": "https://www.google.com/search?q=https://via.placeholder.com/150","stock": 2},
        {"id": 3,"name": "Programozó Zokni","price": 1500,"image": "https://www.google.com/search?q=https://via.placeholder.com/150","stock": 10},
        {"id": 4,"name": "React Matrica Csomag","price": 1200,"image": "https://www.google.com/search?q=https://via.placeholder.com/150","stock": 20},
        {"id": 5,"name": "TypeScript Sapka","price": 3500,"image": "https://www.google.com/search?q=https://via.placeholder.com/150","stock": 8},
        {"id": 6,"name": "Mechanikus Billentyűzet","price": 25000,"image": "https://www.google.com/search?q=https://via.placeholder.com/150","stock": 3},
        {"id": 7,"name": "Laptop Állvány","price": 8000,"image": "https://www.google.com/search?q=https://via.placeholder.com/150","stock": 6},
        {"id": 8,"name": "USB-C Hub","price": 12000,"image": "https://www.google.com/search?q=https://via.placeholder.com/150","stock": 4},
        {"id": 9,"name": "Clean Code Könyv","price": 9000,"image": "https://www.google.com/search?q=https://via.placeholder.com/150","stock": 7},
        {"id": 10,"name": "Egérpad XL","price": 4000,"image": "https://www.google.com/search?q=https://via.placeholder.com/150","stock": 15}
    ],
    cart: []
  }),
  getters: {
    cartTotal: (state) => state.cart.reduce((total, item) => {
      const product = state.products.find(p => p.id === item.productId);
      return total + (product ? Number(product.price) * item.quantity : 0);
    }, 0),
    cartItemCount: (state) => state.cart.reduce((total, item) => total + item.quantity, 0)
  },
  actions: {
    addToCart(product) {
      if (product.stock > 0) {
        const cartItem = this.cart.find(item => item.productId === product.id);
        if (cartItem) {
          cartItem.quantity++;
        } else {
          this.cart.push({ productId: product.id, quantity: 1 });
        }
        product.stock--;
      }
    },
    removeFromCart(productId) {
      const index = this.cart.findIndex(item => item.productId === productId);
      if (index !== -1) {
        const product = this.products.find(p => p.id === productId);
        product.stock += this.cart[index].quantity;
        this.cart.splice(index, 1);
      }
    },
    updateQuantity(productId, change) {
      const cartItem = this.cart.find(item => item.productId === productId);
      const product = this.products.find(p => p.id === productId);

      if (change > 0 && product.stock > 0) {
        cartItem.quantity++;
        product.stock--;
      } else if (change < 0 && cartItem.quantity > 0) {
        cartItem.quantity--;
        product.stock++;
        if (cartItem.quantity === 0) this.removeFromCart(productId);
      }
    }
  }
});