<template>
  <div>
   <Header />
   <Hero />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import Header from '../src/components/Header.vue';
import Hero from '../src/components/Hero.vue';
import AOS from 'aos';
import 'aos/dist/aos.css';

onMounted(() => {
  AOS.init();
});
</script>

<style></style>