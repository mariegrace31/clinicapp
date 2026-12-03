<template>
  <section class="py-20 overflow-hidden bg-linear-to-r from-pink-100 to-purple-100" id="contact">
  <div class="container mx-auto px-4">
    <header class="text-center mb-6">
      <span class="absolute -top-10 left-1/2 transform -translate-x-1/2 w-20 h-20 rounded-full bg-pink-100 opacity-30 z-0" aria-hidden="true"></span>
        <h2 id="specialists-heading" class="text-3xl md:text-4xl font-bold text-gray-800 mb-4 relative z-10">
        Contact <span class="text-pink-600">Our Clinic</span></h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto mb-8 relative z-10">Reach out to us for any inquiries or to schedule an appointment.</p>
        <span class="absolute -bottom-6 right-1/4 w-16 h-16 rounded-full bg-purple-100 opacity-20 z-0" aria-hidden="true"></span>
    </header>

    <!-- Main content -->
     <main class="flex flex-col lg:flex-row gap-12">
      <!-- Contact info -->
       <aside class="lg:w-2/5">
        <section class="bg-white rounded-2xl shadow-xl p-8 h-full">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Get In Touch</h2>
          <address class="space-y-6">
            <artcile v-for="(item,index) in contactItems" :key="index" class="flex items-start">
              <figure class="bg-pink-100 p-3 rounded-full mr-4 shrink-0">
                <Icon :icon="item.icon" class="text-pink-600 text-xl"/>
              </figure>
              <div>
                <h3 class="font-semibold text-gray-800 mb-1">{{ item.title }}</h3>
                <div v-html="item.content" class="text-gray-600"></div>
              </div>
            </artcile>
          </address>
          <figure class="mt-8 rounded-xl overflow-hidden shadow-md">
            <img src="../assets/contact.jpeg" alt="contact Image" class="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" width="400" height="200" loading="lazy"/>
          </figure>
        </section>
       </aside>

       <!-- Contact form -->
        <section class="lg:w-3/5">
          <div class="bg-white rounded-2xl shadow-xl p-8 h-full">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
            <form class="space-y-6" @submit.prevent="submitMessage">
              <fieldset class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label for="name" class="block text-gray-700 font-medium mb-2">Full Name</label>
                  <input type="text" id="name" name="name" class="border border-gray-300 rounded-lg py-3 px-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent w-full" placeholder="Your Name" required />
                </div>
                <div>
                  <label for="phone" class="block text-gray-700 font-medium mb-2">Phone Number</label>
                  <input type="tel" id="phone" name="phone" class="border border-gray-300 rounded-lg py-3 px-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent w-full" placeholder="+1892629801" required />
                </div>
              </fieldset>
              <div>
                 <label for="email" class="block text-gray-700 font-medium mb-2">Email Address</label>
                 <input type="email" id="email" name="email" class="border border-gray-300 rounded-lg py-3 px-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent w-full" placeholder="your@gmail.com" required />
              </div>
              <div>
                  <label for="name" class="block text-gray-700 font-medium mb-2">Service Interested In</label>
                  <select id="service" name="name" class="border border-gray-300 rounded-lg py-3 px-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent w-full" placeholder="Your Name" required>
                    <option value="">Select a service</option>
                    <option v-for="s in services" :key="s.value" :value="s.value">{{ s.label }}</option>
                  </select>
                </div>

                  <div>
                  <label for="name" class="block text-gray-700 font-medium mb-2">Your Message</label>
                  <textarea id="message" name="message" rows="5" placeholder="Tell us about your concerns or question" class="border border-gray-300 rounded-lg py-3 px-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent w-full" required></textarea>
                </div>
                <div>
                  <button type="submit" class="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full transition shadow-lg w-full md:w-auto" aria-label="Submit contact form">Send Message</button>
                </div>
            </form>
          </div>
        </section>

     </main>
  </div>
  <Transition name="modal">
    <div v-if="messageSent" class="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/50 p-4" @click.self="messageSent = false" @keydown.esc="messageSent = false">
      <section role="dialog" aria-modal="true" aria-labelledby="message-confirmation-title" class="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl sm:p-8">
        <Icon icon="mdi:check-circle" class="mx-auto mb-4 h-16 w-16 text-green-500" aria-hidden="true" />
        <h2 id="message-confirmation-title" class="mb-3 text-2xl font-bold text-gray-800">Message sent!</h2>
        <p class="mb-6 text-gray-600">Thank you for contacting us. This is a frontend demo, so your message was not sent to the clinic.</p>
        <button type="button" @click="messageSent = false" class="rounded-full bg-pink-600 px-8 py-3 font-semibold text-white transition hover:bg-pink-700">Close</button>
      </section>
    </div>
  </Transition>
  </section>
</template>
<script setup>
import { onBeforeUnmount, ref, watch } from 'vue';
import { Icon } from '@iconify/vue';
const messageSent = ref(false);
const submitMessage = () => { messageSent.value = true; };
let previousBodyOverflow = '';
watch(messageSent, (isOpen) => {
  if (isOpen) {
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = previousBodyOverflow;
  }
});
onBeforeUnmount(() => { document.body.style.overflow = previousBodyOverflow; });
const contactItems = ref([
  {icon:'fa-solid:map-marker-alt', title:'Our Location', content:`<p>123 Main Street <br /> Casablanca</p>`},
  {icon:'fa-solid:phone', title:'Phone Numbers', content:`
  <p>Appointments: <a href='tel:+15551234567' class="hover:text-pink-600">+1 (555) 123-4567</a> <br />
  Emergency: <a href='tel:+15551277567' class="hover:text-pink-600">+1 (555) 127-7567</a>
  </p>`},
  {icon:'fa-solid:envelope', title:'Email', content:`
  <p><a href='mailto:info@clinic.com' class="hover:text-pink-600">info@clinic.com</a> <br />
  <a href='mailto:info2@clinic.com' class="hover:text-pink-600">info2@clinic.com</a>
  </p>
  `},

 {icon:'fa-solid:clock', title:'WorkingHours', content:`
  <p>Monday -  Friday: 9:00 AM - 6:00 PM <br />
  Saturday: 10:00 AM - 4:00 PM <br />
  Sunday: Closed
  </p>
  `}
]);

const services = ref([
  {value:'botox' , label:'Botox Treatments'},
  {value:'fillers' , label:'Dermal Fillers'},
  {value:'skincare' , label:'Skincare Consultations'},
  {value:'laser' , label:'Laser Treatments'},
  {value:'consultation' , label:'General Consultations'},
]);
</script>
