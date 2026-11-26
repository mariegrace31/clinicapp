<template>
  <div>
   <Header />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import Header from '../src/components/Header.vue';
import AOS from 'aos';
import 'aos/dist/aos.css';

onMounted(() => {
  AOS.init();
});
</script>

<style></style>