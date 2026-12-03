<template>
  <div>
   <Header />
   <Hero />
   <Services />
   <About />
   <Specialists />
   <Contact />
   <Footer />
   <AppointmentModal :open="isAppointmentOpen" @close="isAppointmentOpen = false" />
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue';
import Header from '../src/components/Header.vue';
import Hero from '../src/components/Hero.vue';
import Services from '../src/components/Services.vue';
import About from '../src/components/About.vue';
import Specialists from '../src/components/Specialists.vue';
import Contact from '../src/components/Contact.vue';
import Footer from '../src/components/Footer.vue';
import AppointmentModal from '../src/components/AppointmentModal.vue';
import AOS from 'aos';
import 'aos/dist/aos.css';

onMounted(() => {
  AOS.init();
  document.addEventListener('click', handleAppointmentClick);
});

const isAppointmentOpen = ref(false);
const handleAppointmentClick = (event) => {
  const link = event.target.closest('a[href="#appointment"]');
  if (!link) return;
  event.preventDefault();
  isAppointmentOpen.value = true;
};
onBeforeUnmount(() => document.removeEventListener('click', handleAppointmentClick));
</script>

<style></style>
