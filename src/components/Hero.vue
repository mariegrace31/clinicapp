<template>
  <header class="relative overflow-hidden bg-linear-to-r from-pink-100 to-purple-100" id="home">
    <article class="max-w-7xl mx-auto px-4 sm:px-8 py-16 md:py-20 flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-20">

      <!-- Hero content -->
      <section class="w-full lg:w-1/2 text-center lg:text-left">
        <hgroup data-aos="fade-up" data-aos-delay="500">
          <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
            Enhance Your Natural
            <mark class="text-pink-600 bg-transparent">Beauty</mark>
          </h1>
          <p class="text-base sm:text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </hgroup>

        <!-- CTA Button -->
        <nav data-aos="fade-up" data-aos-delay="600" class="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-12">
          <a href="#appointment"
          class="bg-pink-600 hover:bg-pink-700 text-white px-8 text-center py-3 rounded-full transition shadow-lg">
            Book a Consultation
          </a>
          <a href="#services"
          class="border border-pink-600 hover:bg-pink-50 text-pink-600 px-8 py-3 text-center rounded-full transition"
          aria-label="Explore our services">
            Our Services
          </a>
        </nav>

        <!-- Stats -->
        <aside data-aos="fade-up" data-aos-delay="800" class="py-4">
          <ul class="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-4 text-center">
            <li v-for="(stat, index) in stats" :key="index" class="w-1/2 sm:w-auto">
              <strong class="text-2xl font-bold text-pink-600">{{ stat.value }}</strong>
              <small class="text-gray-600 text-sm block">{{ stat.label }}</small>
            </li>
          </ul>
        </aside>
      </section>

      <!-- Hero image -->
      <figure class="w-full lg:w-1/2 flex justify-center relative" data-aos="fade-up" data-aos-delay="700">
        <div class="relative w-full max-w-xs sm:max-w-sm md:max-w-md">
          <span class="bg-pink-500 rounded-full w-64 h-64 sm:w-80 sm:h-80 absolute -top-10 -left-10 opacity-20" aria-hidden="true"></span>
          <span class="bg-purple-400 rounded-full w-48 h-48 sm:w-64 sm:h-64 absolute -bottom-10 -right-10 opacity-20"></span>
          <img src="../assets/herosection.jpeg" alt="woman smiling after cosmetic treatment"
          class="relative z-10 aspect-square w-full rounded-full object-cover shadow-2xl" width="400" height="400" loading="eager">
        </div>
      </figure>

    </article>
  </header>
</template>

<script setup>
import { ref } from 'vue';

const stats = ref([
  { label: 'Happy Clients', value: '4000+' },
  { label: 'Specialists', value: '15+' },
  { label: 'Treatments', value: '50+' },
  { label: 'Years of Experience', value: '15+' },
]);
</script>
