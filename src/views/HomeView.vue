<script setup>
import { useProductStore } from '../stores/productStore';
import ProductCard from '../components/ProductCard.vue';

const store = useProductStore();
const products = store.products;
</script>

<template>
  <div class="home">
    <header class="py-3 mb-4 border-bottom">
      <h1 class="display-5 fw-bold">Kínálatunk</h1>
    </header>

    <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
      <div class="col" v-for="product in products" :key="product.id">
        <ProductCard :product="product" />
      </div>
    </div>
  </div>
</template>