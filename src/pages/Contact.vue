<template>
  <div>
    <!-- Hero Section -->
    <section class="section-padding pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-b from-primary-dark to-primary-dark-light">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6">
            {{ t.contact.title }}
          </h1>
          <p class="text-xl text-gray-300 leading-relaxed">
            {{ t.contact.description }}
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="section-padding">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Contact Form -->
          <div class="animate-slide-in-left">
            <h2 class="text-3xl font-bold mb-6">Send us a Message</h2>
            <form @submit.prevent="handleSubmit" class="space-y-6">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">First Name</label>
                  <input
                    v-model="form.firstName"
                    type="text"
                    required
                    class="w-full px-6 py-4 bg-primary-dark-light border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-green transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
                  <input
                    v-model="form.lastName"
                    type="text"
                    required
                    class="w-full px-6 py-4 bg-primary-dark-light border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-green transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  v-model="form.email"
                  type="email"
                  required
                  class="w-full px-6 py-4 bg-primary-dark-light border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-green transition-colors"
                  :placeholder="t.contact.emailPlaceholder"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                <input
                  v-model="form.subject"
                  type="text"
                  required
                  class="w-full px-6 py-4 bg-primary-dark-light border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-green transition-colors"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea
                  v-model="form.message"
                  required
                  rows="6"
                  class="w-full px-6 py-4 bg-primary-dark-light border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-green transition-colors resize-none"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              <button type="submit" class="btn-primary w-full flex items-center justify-center gap-2">
                {{ t.contact.send }}
                <IconlyIcon name="send" type="bold" class="w-5 h-5" />
              </button>
            </form>
          </div>

          <!-- Contact Info -->
          <div class="space-y-8 animate-slide-in-right">
            <div>
              <h2 class="text-3xl font-bold mb-6">Get in Touch</h2>
              <p class="text-gray-300 leading-relaxed mb-8">
                We're here to help! Reach out to us through any of the following channels.
              </p>
            </div>

            <div class="space-y-6">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary-green/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <IconlyIcon name="message" type="bold" class="w-6 h-6 text-primary-green" />
                </div>
                <div>
                  <h3 class="font-semibold mb-1">Email</h3>
                  <p class="text-gray-400">hello@creatix.com</p>
                  <p class="text-gray-400">info@creatix.com</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary-green/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <IconlyIcon name="time-circle" type="bold" class="w-6 h-6 text-primary-green" />
                </div>
                <div>
                  <h3 class="font-semibold mb-1">Office Hours</h3>
                  <p class="text-gray-400">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p class="text-gray-400">Saturday: 10:00 AM - 4:00 PM</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary-green/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <IconlyIcon name="shop" type="bold" class="w-6 h-6 text-primary-green" />
                </div>
                <div>
                  <h3 class="font-semibold mb-1">Address</h3>
                  <p class="text-gray-400">123 Creative Street</p>
                  <p class="text-gray-400">Design District, NY 10001</p>
                  <p class="text-gray-400">United States</p>
                </div>
              </div>
            </div>

            <!-- Map Placeholder -->
            <div class="w-full h-64 rounded-2xl overflow-hidden bg-primary-dark-light/50 flex items-center justify-center">
              <div class="text-center">
                <IconlyIcon name="shop" type="bold" class="w-16 h-16 text-primary-green/50 mx-auto mb-4" />
                <p class="text-gray-400">Interactive Map</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import IconlyIcon from '../components/icons/IconlyIcon.vue'
import { useI18n } from '../i18n'

const { t } = useI18n()

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  subject: '',
  message: ''
})

const handleSubmit = () => {
  alert(`${t.value.contact.success} ${form.value.email}`)
  form.value = {
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  }
}
</script>

