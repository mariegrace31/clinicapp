<template>
  <Transition name="modal">
    <div v-if="open" class="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-gray-950/50 p-4 sm:p-6" @click.self="close" @keydown.esc="close">
      <section role="dialog" aria-modal="true" aria-labelledby="appointment-title" class="my-auto max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-8">
        <button type="button" @click="close" class="float-right rounded-full p-2 text-gray-500 hover:bg-pink-50 hover:text-pink-700" aria-label="Close appointment form">
          <Icon icon="mdi:close" class="h-6 w-6" />
        </button>

        <template v-if="!submitted">
          <p class="mb-2 text-sm font-semibold uppercase tracking-wider text-pink-600">Glamour Clinic</p>
          <h2 id="appointment-title" class="mb-2 text-2xl font-bold text-gray-800 sm:text-3xl">Book an Appointment</h2>
          <p class="mb-6 text-gray-600">Complete the form and we’ll be in touch to confirm your appointment.</p>

          <form class="space-y-4" @submit.prevent="submit">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label for="appointment-name" class="mb-1 block font-medium text-gray-700">Full name</label>
                <input id="appointment-name" v-model="form.name" name="name" autocomplete="name" required class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200">
              </div>
              <div>
                <label for="appointment-phone" class="mb-1 block font-medium text-gray-700">Phone number</label>
                <input id="appointment-phone" v-model="form.phone" name="phone" type="tel" autocomplete="tel" required class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200">
              </div>
            </div>
            <div>
              <label for="appointment-email" class="mb-1 block font-medium text-gray-700">Email address</label>
              <input id="appointment-email" v-model="form.email" name="email" type="email" autocomplete="email" required class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200">
            </div>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label for="appointment-service" class="mb-1 block font-medium text-gray-700">Service</label>
                <select id="appointment-service" v-model="form.service" name="service" required class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200">
                  <option disabled value="">Select a service</option>
                  <option>Facial Treatments</option><option>Body Contouring</option><option>Laser Hair Removal</option><option>Skin Rejuvenation</option><option>General Consultation</option>
                </select>
              </div>
              <div>
                <label for="appointment-date" class="mb-1 block font-medium text-gray-700">Preferred date</label>
                <input id="appointment-date" v-model="form.date" name="date" type="date" required class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200">
              </div>
            </div>
            <div>
              <label for="appointment-notes" class="mb-1 block font-medium text-gray-700">Additional details <span class="font-normal text-gray-500">(optional)</span></label>
              <textarea id="appointment-notes" v-model="form.notes" name="notes" rows="3" class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200"></textarea>
            </div>
            <button type="submit" class="w-full rounded-full bg-pink-600 px-6 py-3 font-semibold text-white shadow transition hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-800 focus:ring-offset-2">Submit appointment request</button>
          </form>
        </template>

        <div v-else class="py-8 text-center">
          <Icon icon="mdi:check-circle" class="mx-auto mb-4 h-16 w-16 text-green-500" aria-hidden="true" />
          <h2 id="appointment-title" class="mb-3 text-2xl font-bold text-gray-800 sm:text-3xl">Request sent!</h2>
          <p class="mb-7 text-gray-600">Thanks for your request. This is a frontend demo; no appointment has been sent to the clinic.</p>
          <button type="button" @click="close" class="rounded-full bg-pink-600 px-8 py-3 font-semibold text-white transition hover:bg-pink-700">Close</button>
        </div>
      </section>
    </div>
  </Transition>
</template>

<script setup>
import { Icon } from '@iconify/vue';
import { onBeforeUnmount, reactive, ref, watch } from 'vue';

const props = defineProps({ open: { type: Boolean, default: false } });
const emit = defineEmits(['close']);
const form = reactive({ name: '', phone: '', email: '', service: '', date: '', notes: '' });
let previousOverflow = '';
const submitted = ref(false);

function close() {
  emit('close');
}

function submit() {
  submitted.value = true;
}

watch(() => props.open, (isOpen) => {
  if (isOpen) {
    submitted.value = false;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = previousOverflow;
  }
});

onBeforeUnmount(() => { document.body.style.overflow = previousOverflow; });
</script>
