<template>
  <div>
   <Header />
   <Hero />
   <Services />
   <About />
   <Specialists />
   <Contact />
   <Footer />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import Header from '../src/components/Header.vue';
import Hero from '../src/components/Hero.vue';
import Services from '../src/components/Services.vue';
import About from '../src/components/About.vue';
import Specialists from '../src/components/Specialists.vue';
import Contact from '../src/components/Contact.vue';
import Footer from '../src/components/Footer.vue';
import AOS from 'aos';
import 'aos/dist/aos.css';

onMounted(() => {
  AOS.init();
});
</script>

<style></style>