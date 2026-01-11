<script setup>
import { useProductStore } from '../stores/productStore';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';

const store = useProductStore();
const { cart, products, cartTotal } = storeToRefs(store);
const router = useRouter();

const getProductDetails = (productId) => {
  return products.value.find(p => p.id === productId);
};

const updateQty = (productId, change) => {
  store.updateQuantity(productId, change);
};

const removeItem = (productId) => {
  if (confirm('Biztosan törlöd a tételt a kosárból?')) {
    store.removeFromCart(productId);
  }
};
</script>

<template>
  <div class="cart-view">
    <h2 class="mb-4">Kosár tartalma</h2>

    <div v-if="cart.length === 0" class="alert alert-warning shadow-sm p-4 text-center">
      <p class="fs-5">A kosarad jelenleg üres.</p>
      <button @click="router.push('/')" class="btn btn-primary">
        Vissza a termékekhez
      </button>
    </div>

    <div v-else>
      <div class="table-responsive">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>Termék</th>
              <th>Egységár</th>
              <th class="text-center">Mennyiség</th>
              <th>Részösszeg</th>
              <th class="text-end">Műveletek</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in cart" :key="item.productId">
              <td>
                <div class="d-flex align-items-center">
                  <img :src="getProductDetails(item.productId).image" alt="" style="width: 50px; margin-right: 15px;">
                  <span class="fw-bold">{{ getProductDetails(item.productId).name }}</span>
                </div>
              </td>
              <td>{{ getProductDetails(item.productId).price.toLocaleString() }} Ft</td>
              <td>
                <div class="d-flex justify-content-center align-items-center gap-2">
                  <button @click="updateQty(item.productId, -1)" class="btn btn-sm btn-outline-secondary">-</button>
                  <span class="fw-bold px-2">{{ item.quantity }}</span>
                  <button @click="updateQty(item.productId, 1)" class="btn btn-sm btn-outline-secondary">+</button>
                </div>
              </td>
              <td>{{ (getProductDetails(item.productId).price * item.quantity).toLocaleString() }} Ft</td>
              <td class="text-end">
                <button @click="removeItem(item.productId)" class="btn btn-danger btn-sm">
                  Törlés
                </button>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colspan="3" class="text-end fw-bold fs-5">Végösszeg:</td>
              <td colspan="2" class="fw-bold fs-5 text-primary">
                {{ cartTotal.toLocaleString() }} Ft
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div class="d-flex justify-content-between mt-4">
        <button @click="router.push('/')" class="btn btn-outline-secondary">
          Folytatom a vásárlást
        </button>
        <button class="btn btn-success px-5 shadow">
          Fizetés (Szimuláció)
        </button>
      </div>
    </div>
  </div>
</template>