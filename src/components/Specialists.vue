<template>
  <section class="px-4 py-20 overflow-hidden bg-linear-to-r from-pink-100 to-purple-100" id="specialists">
    <header class="text-center mb-16 relative" data-aos="fade-up" data-aos-delay="400">
      <span class="absolute -top-10 left-1/2 transform -translate-x-1/2 w-20 h-20 rounded-full bg-pink-100 opacity-30 z-0" aria-hidden="true"></span>
      <h2 id="specialists-heading" class="text-3xl md:text-4xl font-bold text-gray-800 mb-4 relative z-10">
        Meet Our <span class="text-pink-600">Expert Team</span></h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto relative z-10">Our team of dedicated professionals is here to provide you with the best care and support.</p>
        <span class="absolute -bottom-6 right-1/4 w-16 h-16 rounded-full bg-purple-100 opacity-20 z-0" aria-hidden="true"></span>
    </header>

    <!-- Specialists grid -->
     <ul data-aos="fade-up" data-aos-delay="500" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
      <li v-for="doctor in specialists" :key="doctor.id" class="group relative">
        <article class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 h-full">
          <figure class="relative h-80 lg:h-96 overflow-hidden">
            <img :src="doctor.image" :alt="doctor.name" class="w-full h-full object-cover object-[center_25%] transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            <span class="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" aria-hidden="true"></span>
            <aside class="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full flex items-center shadow-sm" :aria-label="`Rating: ${doctor.rating} stars`"></aside>
            <Icon v-for="i in 5" :key="i" :icon="i <= doctor.rating ? 'mdi:star' : 'mdi:star-outline'" class="text-yellow-400 inline" />
            <span class="ml-1 text-sm font-medium">{{ doctor.rating }}.0</span>
          </figure>

          <div class="p-6 relative -mt-10">
            <div class="bg-pink-50 rounded-lg shadow-md p-6">
              <header>
                <h3 class="text-xl font-bold text-gray-800 mb-1">{{ doctor.name }}</h3>
                <p class="text-pink-500 font-medium mb-3">{{ doctor.role }}</p>
                
              </header>
              <p class="text-gray-600 mb-4">{{ doctor.bio }}</p>
              <ul class="m-0 mb-4 flex flex-wrap lg:flex-nowrap gap-4 p-0 list-none">
                <li v-for="(spec,i) in doctor.specialities" :key="i" class="shrink-0">
                  <span class="bg-pink-50 text-pink-600 text-xs font-medium px-0 py-1 rounded-full whitespace-nowrap">{{ spec }}</span>
                </li>
              </ul>

              <figure class="absolute -top-6 left-6 bg-pink-600 text-white p-3 rounded-full shadow-lg" aria-hidden="true">
                <Icon icon="mdi:format-quote-open" class="text-lg" />
              </figure>
            </div>
          </div>
        </article>
      </li>
     </ul>

     <!-- CTA section -->
      <aside class="bg-linear-to-r from-pink-100 to-purple-100 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden" data-aos="fade-up" data-aos-delay="500">
        <span class=" absolute -top-20 -left-20 w-40 h-40 rounded-full bg-pink-200 opacity-20" aria-hidden="true"></span>
        <span class=" absolute -bottom-20 -right-20 w-60 h-60 rounded-full bg-purple-200 opacity-20" aria-hidden="true"></span>
        <div class="relative z-10">
          <h3 class="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Ready to Meet Our Specialists?</h3>
          <p class="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">Book a consultation with our expert team and take the first step towards your transformation.</p>
          <nav class="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#appointment" class="inline-block bg-pink-600 text-white text-center py-3 px-6 rounded-full hover:bg-pink-700 transition focus:outline-none focus:ring-2 focus:ring-pink-800 focus:ring-offset-2"
          aria-label="Book an appointment">
            Book a Consultation Now
          </a>
          <a href="#contact" class="inline-block border border-pink-600 text-pink-600 hover:bg-pink-50 py-3 px-8 rounded-full transition focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
          aria-label="Contact us">
            Contact Us
          </a>
          </nav>
        </div>
      </aside>
  </section>
</template>
<script setup>
import { ref } from 'vue';
import Image1 from '../assets/man1.jpeg';
import Image2 from '../assets/man2.jpeg';
import Image3 from '../assets/woman.jpeg';
import { Icon } from '@iconify/vue';
const specialists = ref([
  { id: 1, name: 'Dr. Emile Carter', role: 'Plastic Surgeon', image: Image1, bio: 'Dr. Emile Carter is a board-certified plastic surgeon with over 15 years of experience in cosmetic and reconstructive surgery. He is known for his meticulous attention to detail and commitment to patient satisfaction.', rating: 4.9,specialities: ['Facial Rejuvenation', 'Breast Augmentation', 'Liposuction'] },
  { id: 2, name: 'Dr. Michael Lee', role: 'Dermatologist', image: Image2, bio: 'Dr. Michael Lee is a board-certified dermatologist with a passion for providing personalized skincare solutions. With over 10 years of experience, he is dedicated to helping his patients achieve healthy, radiant skin.', rating: 5,specialities: ['Acne Treatment', 'Skin Rejuvenation', 'Hair Restoration'] },
  { id: 3, name: 'Dr. Sophia Patel', role: 'Aesthetician', image: Image3, bio: 'Dr. Sophia Patel is a licensed aesthetician with a focus on non-invasive cosmetic treatments. She is committed to staying up-to-date with the latest industry trends and techniques to provide her clients with the best possible results.', rating: 4.8,specialities: ['Facial Treatments', 'Body Contouring', 'Makeup Artistry'] },
]);
</script>
