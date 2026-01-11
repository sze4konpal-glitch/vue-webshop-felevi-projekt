<script setup>
import { useProductStore } from '../stores/productStore';
import { ref } from 'vue';

const props = defineProps(['product']);
const store = useProductStore();

const showBadge = ref(false);

const handleAddToCart = () => {
  store.addToCart(props.product);
  
  showBadge.value = true;
  setTimeout(() => showBadge.value = false, 2000);
};
</script>

<template>
  <div class="card h-100 shadow-sm border-0">
    <div class="position-relative">
      <img :src="product.image" class="card-img-top p-3" :alt="product.name" style="height: 200px; object-fit: contain;">
      <span v-if="showBadge" class="badge bg-success position-absolute top-0 end-0 m-2 animate-fade">
        ✓ Kosárba került
      </span>
    </div>
    
    <div class="card-body d-flex flex-column">
      <h5 class="card-title">{{ product.name }}</h5>
      <p class="card-text text-muted small">Raktáron: {{ product.stock }} db</p>
      
      <div class="mt-auto">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <span class="fs-4 fw-bold text-primary">{{ Number(product.price).toLocaleString('hu-HU') }} Ft</span>
        </div>
        
        <button 
          @click="handleAddToCart" 
          class="btn w-100 transition-all"
          :class="product.stock > 0 ? 'btn-outline-primary' : 'btn-secondary disabled'"
        >
          <span v-if="product.stock > 0">Kosárba teszem</span>
          <span v-else>Nincs készleten</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card { transition: transform 0.2s; }
.card:hover { transform: translateY(-5px); }
.animate-fade {
  animation: fadeInOut 2s forwards;
}
@keyframes fadeInOut {
  0% { opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { opacity: 0; }
}
</style>