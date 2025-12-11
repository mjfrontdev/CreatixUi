<template>
  <footer class="section-padding bg-primary-dark-light border-t border-white/10">
    <div class="container-custom">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
        <!-- Logo and Description -->
        <div class="lg:col-span-2 space-y-4">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 bg-primary-green rounded-lg flex items-center justify-center">
              <span class="text-primary-dark font-bold text-xl">C</span>
            </div>
            <span class="text-2xl font-bold text-white">Creatix</span>
          </div>
          <p class="text-gray-400 leading-relaxed">
            {{ t.footer.description }}
          </p>
        </div>

        <!-- Company Links -->
        <div>
          <h3 class="text-white font-semibold mb-4">{{ t.footer.company }}</h3>
          <ul class="space-y-2">
            <li v-for="link in companyLinks" :key="link">
              <a href="#" class="text-gray-400 hover:text-primary-green transition-colors">
                {{ link }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Support Links -->
        <div>
          <h3 class="text-white font-semibold mb-4">{{ t.footer.support }}</h3>
          <ul class="space-y-2">
            <li v-for="link in supportLinks" :key="link">
              <a href="#" class="text-gray-400 hover:text-primary-green transition-colors">
                {{ link }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Products Links -->
        <div>
          <h3 class="text-white font-semibold mb-4">{{ t.footer.products }}</h3>
          <ul class="space-y-2">
            <li v-for="link in productLinks" :key="link">
              <a href="#" class="text-gray-400 hover:text-primary-green transition-colors">
                {{ link }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Newsletter Section -->
      <div class="border-t border-white/10 pt-8 mb-8">
        <div class="max-w-md">
          <h3 class="text-white font-semibold mb-4">{{ t.footer.newsletter }}</h3>
          <form @submit.prevent="handleNewsletterSubmit" class="flex flex-col sm:flex-row gap-4">
            <input
              v-model="newsletterEmail"
              type="email"
              :placeholder="t.contact.emailPlaceholder"
              required
              class="flex-1 px-6 py-3 bg-primary-dark-light border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-green transition-colors"
            />
            <button type="submit" class="btn-primary px-8 whitespace-nowrap flex items-center gap-2">
              {{ t.footer.subscribe }}
              <IconlyIcon name="notification" type="bold" class="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>

      <!-- Copyright -->
      <div class="border-t border-white/10 pt-8 text-center text-gray-400">
        <p>&copy; {{ new Date().getFullYear() }} {{ t.footer.copyright }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import IconlyIcon from './icons/IconlyIcon.vue'
import { useI18n } from '../i18n'

const { t } = useI18n()

const companyLinks = ['About Us', 'Careers', 'Blog', 'Contact']
const supportLinks = ['Help Center', 'Privacy Policy', 'Terms of Service']
const productLinks = ['Features', 'Pricing', 'Documentation']

const newsletterEmail = ref('')

const handleNewsletterSubmit = () => {
  alert(`${t.value.footer.newsletterSuccess} ${newsletterEmail.value}`)
  newsletterEmail.value = ''
}
</script>

