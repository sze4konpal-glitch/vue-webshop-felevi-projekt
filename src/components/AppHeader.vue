<script setup>
import { useProductStore } from '../stores/productStore';

const store = useProductStore();
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4 sticky-top shadow">
    <div class="container">
      <router-link class="navbar-brand fw-bold" to="/">WebShop</router-link>
      
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <router-link class="nav-link" to="/">Termékek</router-link>
          </li>
        </ul>
        
        <div class="navbar-nav">
          <router-link class="nav-link btn btn-outline-primary position-relative px-3" to="/cart">
            <i class="bi bi-cart"></i> Kosár
            <span v-if="store.cartItemCount > 0" 
                  class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {{ store.cartItemCount }}
            </span>
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.router-link-active {
  color: #fff !important;
  font-weight: bold;
}
</style>