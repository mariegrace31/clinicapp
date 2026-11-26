<template>
  <section id="services" class="py-20 overflow-hidden bg-linear-to-r from-pink-100 to-purple-100" aria-labelledby="services-heading">
    <div class="container mx-auto px-4">

      <!-- section header -->
       <header data-aos="fade-up" data-aos-delay="500" class="text-center mb-16">
        <h2 id="services-heading" class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Our <span class="text-pink-600">Premium Services</span>
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">We offer a wide range of specialized cosmetic treatments designed to enhance your natural beauty.</p>
       </header>

       <!-- services grid -->
        <ul dat-aos="fade-up" data-aos-delay="500" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <li v-for="(service, index) in services" :key="index">
          <article class="bg-white rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1.25 h-full flex flex-col">
            <figure class="mb-6">
              <Icon :icon="service.icon" class="text-pink-600 text-4xl" aria-hidden="true" />
            </figure>
            <h3 class="text-xl font-bold text-gray-800 mb-3">{{ service.title }}</h3>
            <p class="text-gray-600 mb-6 grow">{{ service.description }}</p>
            <button type="button" @click="openService(service)" class="group inline-flex items-center gap-2 text-pink-600 font-semibold hover:text-pink-700 transition-colors mt-auto text-left"
            :aria-label="`Learn more about ${service.title}`">
            <span class="relative"> Learn more
          <span class="absolute left-0 -bottom-0.5 bg-pink-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span></span>
          <Icon icon="weui:arrow-outlined" 
          class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          </article>
        </li>
        </ul>

        <!-- CTA section -->
         <footer data-aos="fade-up" data-aos-delay="600" class="mt-20 text-center">
          <h3 class="text-2xl font-bold text-gray-800 mb-6">Ready to Transform Your Look?</h3>
          <a href="#contact" class="inline-block bg-pink-600 text-white text-center py-3 px-8 rounded-full hover:bg-pink-700 transition shadow-lg focus:outline-none focus:ring-2 focus:ring-pink-800 focus:ring-offset-2"
          aria-label="Book an appointment">
            Book a Consultation Now
          </a>

         </footer>
    </div>

    <Transition name="drawer">
      <div v-if="selectedService" class="fixed inset-0 z-50" @keydown.esc="closeService">
        <button type="button" class="absolute inset-0 h-full w-full bg-gray-950/40" aria-label="Close service details" @click="closeService"></button>
        <aside role="dialog" aria-modal="true" :aria-labelledby="'service-drawer-title'" class="absolute right-0 top-0 flex h-full w-full flex-col overflow-y-auto bg-white p-5 shadow-2xl sm:w-[85vw] sm:max-w-md sm:p-8 md:w-[70vw] md:max-w-lg lg:w-[40vw] lg:max-w-xl lg:p-10">
          <button type="button" @click="closeService" class="mb-6 ml-auto rounded-full p-2 text-gray-500 transition hover:bg-pink-50 hover:text-pink-700 sm:mb-8" aria-label="Close">
            <Icon icon="mdi:close" class="h-6 w-6" />
          </button>
          <Icon :icon="selectedService.icon" class="mb-5 h-12 w-12 text-pink-600" aria-hidden="true" />
          <p class="mb-2 text-sm font-semibold uppercase tracking-wider text-pink-600">Our services</p>
          <h2 id="service-drawer-title" class="mb-5 text-3xl font-bold text-gray-800">{{ selectedService.title }}</h2>
          <p class="text-base leading-7 text-gray-600">{{ selectedService.details }}</p>

          <div v-if="selectedService.images?.length" class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <img v-for="(image, index) in selectedService.images" :key="index" :src="image" :alt="`${selectedService.title} photo ${index + 1}`" class="aspect-square w-full rounded-xl object-cover">
          </div>

        </aside>
      </div>
    </Transition>
  </section>
</template>
<script setup>
import { Icon } from '@iconify/vue';
import { onBeforeUnmount, ref, watch } from 'vue';
const selectedService = ref(null);
const openService = (service) => { selectedService.value = service; };
const closeService = () => { selectedService.value = null; };
watch(selectedService, (service) => {
  document.body.style.overflow = service ? 'hidden' : '';
});
onBeforeUnmount(() => { document.body.style.overflow = ''; });
const services = ref([
  {
    title: 'Facial Treatments',
    description: 'Rejuvenate your skin with our advanced facial treatments.',
    details: 'Every facial begins with a conversation about your skin, your routine, and the results you would like to achieve. Our specialist then assesses your skin and builds a treatment around its needs, which may include a gentle cleanse, exfoliation, nourishing mask, and finishing care. The experience is designed to leave your complexion feeling comfortable, hydrated, and refreshed. We will also share simple aftercare guidance and suggest a schedule that suits you. Your treatment is adapted to your skin on the day, and any sensitivities or concerns can be discussed before we begin.',
    images: ['https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80'],
    icon: 'mdi-face',
    link: '#face'
  },
  {
    title: 'Body Contouring',
    description: 'Achieve your desired body shape with our non-invasive contouring procedures.',
    details: 'Body contouring is a personalized, non-surgical approach for people looking to refine the appearance of specific areas. At your first visit, a specialist will learn about your goals, review your health and suitability, and explain the options available at the clinic. If treatment is appropriate, we will agree on a plan and explain what each session involves, the expected timeline, and any aftercare. Results and the number of sessions vary from person to person, so we focus on realistic expectations and regular progress reviews. Healthy habits remain an important part of maintaining your overall wellbeing.',
    images: ['https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80'],
    icon: 'mdi-human-male-female',
    link: '#body'
  },
  {
    title: 'Laser Hair Removal',
    description: 'Enjoy smooth, hair-free skin with our safe and effective laser treatments.',
    details: 'Our laser hair removal service starts with a consultation to discuss the areas you would like treated, your skin and hair, and your goals. A specialist will explain how the laser works, check whether it is suitable for you, and give you preparation instructions before your first appointment. Because hair grows in cycles, a series of sessions is usually needed, with the timing adjusted for each area. During treatment, protective eyewear is used and the settings are selected for your comfort and suitability. We will explain aftercare, including how to care for the treated skin and when to contact the clinic. Results vary, and a consultation is the best way to understand what may be achievable for you.',
    images: ['https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80'],
    icon: 'mdi:laser-pointer',
    link: '#hair'
  },
  {
    title: 'Skin Rejuvenation',
    description: 'Restore your skin’s youthful glow with our specialized rejuvenation therapies.',
    details: 'Our skin rejuvenation services are planned around your skin concerns, whether you want to address dullness, uneven texture, or simply support a brighter-looking complexion. We begin with a consultation and skin assessment, then explain suitable options, what the process involves, and the care your skin may need afterwards. Treatment intensity and recovery can differ depending on the approach, so your specialist will help you choose a plan that fits your needs and schedule. We take a gradual, considered approach and review your progress with you. Consistent home care and sun protection can help support your skin between appointments.',
    images: ['https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=80'],
    icon: 'mdi-sparkles',
    link: '#skin'
  },
]);
</script>
