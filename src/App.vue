<script setup>
import AppHeader from './components/AppHeader.vue';
</script>

<template>
  <div>
    <AppHeader />

    <main class="container mt-4">
      <router-view />
    </main>
  </div>
</template>