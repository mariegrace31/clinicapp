<template>
  <footer class="bg-gray-900 text-white pt-16 pb-8">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <!-- Clinic Information -->
         <section class="lg:col-span-2">
          <header class="flex items-center mb-6">
            <Icon icon="fa-solid:clinic-medical" class="text-pink-500 text-3xl mr-3"/>
            <h2 class="text-2xl font-bold">Glamour Clinic</h2>
          </header>
          <p class="text-gray-400 mb-6">Providing top-notch medical services with a focus on patient care and satisfaction.</p>
          <nav aria-label="Social media links">
            <ul class="flex space-x-4">
              <li v-for="(item,index) in socialLinks" :key="index">
                <a href="#" class="bg-gray-800 hover:bg-pink-600 w-10 h-10 rounded-full flex items-center justify-center transition" :aria-label="item.label">
                  <Icon :icon="item.icon" class="text-lg"/>
                </a>
              </li>
            </ul>
          </nav>
         </section>

        <!-- Quick Links -->
         <section>
          <h3 class="text-xl font-bold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-1 after:bg-pink-500">Quick Links</h3>
           <nav aria-label="Quicklinks">
            <ul class="space-y-3">
              <li v-for="(item,index) in quickLinks" :key="index">
                <a :href="item.href" class="text-gray-400 hover:text-pink-500 transition">
                  {{ item.text }}
                </a>
              </li>
            </ul>
          </nav>
         </section>

         <!-- Contact Information -->
          <address>
            <h3 class="text-xl font-bold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-1 after:bg-pink-500">Contact Us</h3>
              <ul class="space-y-4">
              <li v-for="(item,index) in contactInfo" :key="index" class="flex items-start">
                <Icon :icon="item.icon" class="text-pink-500 text-xl mt-1 mr-4 shrink-0"/>
                <component :is="item.content.type" v-bind="item.content.props" class="text-gray-400 hover:text-pink-500 transition">
                  {{ item.content.text }}
                </component>  
              </li>
            </ul>
          </address>
      </div>
      <footer class="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
        <p class="text-gray-500 text-sm mb-4 md:mb-0">
          &copy;{{ currentYear }} Glamour Clinic. All rights reserved.
        </p>
        <nav aria-label="Legal links">
          <ul class="flex space-x-6">
            <li v-for="(item,index) in legalLinks" :key="index">
              <a :href="item.href" class="text-gray-500 hover:text-pink-500 text-sm  transition">
                {{ item.text }}
              </a>
            </li>
          </ul>
        </nav>
      </footer>
    </div>
  </footer>
</template>
<script setup>
import { ref, computed } from 'vue';
const currentYear = computed(() => new Date().getFullYear());
const socialLinks = ref([
  { icon: 'fa-brands:facebook-f', label: 'Facebook' },
  { icon: 'fa-brands:twitter', label: 'Twitter' },
  { icon: 'fa-brands:instagram', label: 'Instagram' },
  { icon: 'fa-brands:linkedin-in', label: 'LinkedIn' },
]);

const quickLinks = ref([
  { text: 'Home', href: '#' },
  { text: 'About Us', href: '#about' },
  { text: 'Our Services', href: '#services' },
  { text: 'Our Specialists', href: '#specialists' },
  { text: 'Contact Us', href: '#contact' },
  { text: 'Book Appointment', href: '#appointment' },
]);

const contactInfo = ref([
  { icon:'material-symbols:location-on',
    content:{
      type: 'a',
      props: {
        href: '#',
        target: '_blank',
        rel: 'noopener noreferrer',
      },
      text: '123 Main Street, City, Country',
    }
  },
  { icon:'fa-solid:phone-alt',
    content:{
      type: 'a',
      props: {
        href: '#',
      },
      text: '+1 (234) 567-890',
    }
  },
  { icon:'material-symbols:mail',
    content:{
      type: 'a',
      props: {
        href: 'mailto:info@yourclinic.com',
      },
      text: 'info@yourclinic.com',
    }
  },
   { icon:'fa-solid:clock',
    content:{
      type: 'span',
      props: {},
      text: 'Mon-Fri: 9AM - 5PM, Sat: 10AM - 2PM, Sun: Closed',
    }
  }
]);

const legalLinks = ref([
  { text: 'Privacy Policy', href: '#' },
  { text: 'Terms of Service', href: '#' },
]);
</script>
