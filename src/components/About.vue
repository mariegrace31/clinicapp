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
             <section class="grid grid-cols-2 gap-4 mb-8">
              <artcile v-for="(item, index) in stats" :key="index" class="bg-white p-4 rounded-lg shadow-sm flex items-center">
                <figure class="mr-3"> 
                  <Icon :icon="item.icon" class="text-pink-500" aria-hidden="true" />
                </figure>
               
                <div>
                  <strong class="text-xl font-bold text-gray-800">{{ item.value }}</strong>
                  <p class="text-sm text-gray-600">{{ item.label }}</p>
                </div>
              </artcile>
             </section>
             <nav>
              <a href="#specialists" class="inline-block bg-pink-600 text-white text-center py-3 px-6 rounded-full hover:bg-pink-700
               transition shadow-md focus:outline-none focus:ring-2 focus:ring-pink-800 focus:ring-offset-2"
              aria-label="Meet our specialists">
                Meet Our Specialists
              </a>
             </nav>
          </div>
      </article>

      <!-- Mission Statement -->
       <aside class="mt-20 bg-white rounded-2xl p-8 md:p-12 shadow-lg relative overflow-hidden">
        <span class="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-pink-500 opacity-40 " aria-hidden="true"></span>
        <div class="relative z-10 ">
          <h3 class="text-2xl font-bold text-gray-800 mb-6">Our Mission</h3>
          <blockquote class="text-lg text-gray-700 mb-6">
            At our clinic, we are committed to providing exceptional care and achieving outstanding results for our patients. Our mission is to enhance your natural beauty and well-being through personalized treatments and a compassionate approach.
          </blockquote>
          <figure class="flex items-center">
            <div class="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center mr-4">
              <Icon icon="fa-solid:user-md" class="text-pink-600" aria-hidden="true" />
            </div>
            <figcaption >
              <cite class="font-semibold text-gray-800 not-italic">Dr. Elisa Perez</cite>
              <p class="text-sm text-gray-600">Founder & Lead Specialist</p>
            </figcaption>
          </figure>
        </div>
       </aside>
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

const stats = ref([
  { icon: 'fa-solid:award', value: '10+', label: 'Years of Experience'},
  { icon: 'fa-solid:heart', value: '1.5k+', label: 'Happy Clients'},
  { icon: 'fa-solid:star', value: '4.9/5', label: 'Average Rating' },
  { icon: 'fa-solid:certificate', value: '20+', label: 'Certified Specialists'}
])

</script>
