<template>
  <section class="py-14 overflow-hidden bg-linear-to-br from-pink-100 to-purple-100" id="about">
    <div class="container mx-auto px-4">
      <article data-aos="fade-up" data-aos-delay="400" class="flex flex-col lg:flex-row items-center gap-12">

        <!-- Image column -->
         <figure class="lg:w-5/12 relative">
          <div class="relative z-10 rounded-2xl overflow-hidden shadow-2xl w-full max-w-md mx-auto">
            <img src="../assets/aboutus.jpeg" alt="About Us" loading="lazy" class="w-full h-auto object-cover aspect-4/5" />
            <div class="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" aria-hidden="true"></div>
          </div>

          <!-- Decorative Elements -->
           <span class="hidden lg:block absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-pink-500 opacity-20 z-0" aria-hidden="true"></span>
            <span class="hidden lg:block absolute -top-8 -right-8 w-40 h-40 rounded-full bg-pink-600 opacity-20 z-0" aria-hidden="true"></span>
         </figure>

         <!-- Content column -->
          <div data-aos="fade-up" data-aos-delay="600" class="lg:w-7/12">
            <header>
              <h2 id="about-heading" class="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                About <span class="text-pink-600">Glamour Clinic</span>
              </h2>
              <p class="text-lg text-gray-600 mb-6">At Glamour Clinic, we are dedicated to helping you look and feel your best. Our team of experienced
                 professionals offers a wide range of cosmetic treatments tailored
                  to your unique needs and desires.</p>
            </header>
            <section class="mb-8">
              <h3 class="text-xl font-semibold text-gray-800 mb-4">Our Approach</h3>
              <ul class="space-y-3">
                <li v-for="(item,index) in approchItems" :key="index" class="flex items-start ">
                  <figure class="bg-pink-100 p-1 rounded-full mr-3">
                    <Icon :icon="item.icon" class="text-pink-600" aria-hidden="true" />
                    <p class="text-gray-700">{{ item.text }}</p>
                  </figure>
                </li>
              </ul>
            </section>

            <!-- Stats -->
             <section>
              <artcile></artcile>
             </section>
          </div>
      </article>
    </div>
  </section>
</template>
<script setup>
import { Icon } from '@iconify/vue';
import { ref } from 'vue';
const approchItems = ref([
  {
    icon: 'mdi:hand-heart',
    text: 'Personalized Care: We take the time to understand your goals and create a treatment plan that is tailored to your individual needs.'
  },
  {
    icon: 'mdi:star-face',
    text: 'Expert Team: Our team consists of highly trained and experienced professionals who are passionate about helping you achieve your desired results.'
  },
  {
    icon: 'mdi:leaf',
    text: 'Natural Results: We focus on enhancing your natural beauty, ensuring that the results of our treatments look subtle and natural.'
  }
])
</script>
