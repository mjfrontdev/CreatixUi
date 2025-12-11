<template>
  <section id="services" class="section-padding bg-primary-dark-light/30">
    <div class="container-custom">
      <div class="text-center mb-12 animate-fade-in">
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-green mb-4">
          {{ t.services.title }}
        </h2>
        <p class="text-lg text-gray-300 max-w-2xl mx-auto">
          {{ t.services.description }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div 
          v-for="(service, index) in services" 
          :key="index"
          class="bg-primary-dark-light/50 rounded-2xl p-6 hover:bg-primary-dark-light transition-all duration-300 group cursor-pointer animate-slide-up"
          :style="{ animationDelay: `${index * 0.1}s` }"
          @click="$router.push('/services')"
        >
          <div class="w-16 h-16 bg-primary-green/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-green/30 transition-colors">
            <IconlyIcon :name="service.icon" type="bold" class="w-8 h-8 text-primary-green" />
          </div>
          <h3 class="text-xl font-semibold mb-2 group-hover:text-primary-green transition-colors">
            {{ service.name }}
          </h3>
          <p class="text-gray-400 text-sm mb-4">
            {{ service.description }}
          </p>
          <div class="flex items-center gap-2 text-primary-green opacity-0 group-hover:opacity-100 transition-opacity">
            <span class="text-sm font-medium">Learn more</span>
            <IconlyIcon name="arrow-right-2" type="bold" class="w-4 h-4" />
          </div>
        </div>
      </div>

      <div class="text-center mt-12">
        <router-link to="/services" class="btn-primary inline-flex items-center gap-2">
          View All Services
          <IconlyIcon name="arrow-right-2" type="bold" class="w-5 h-5" />
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '../i18n'
import IconlyIcon from './icons/IconlyIcon.vue'

const { t } = useI18n()

const services = [
  { name: 'UI/UX Design', description: 'Beautiful and intuitive user interfaces', icon: 'lightbulb' },
  { name: 'Web Development', description: 'Modern and responsive web applications', icon: 'shop' },
  { name: '3D Designs', description: 'Stunning 3D visualizations and models', icon: 'star' },
  { name: 'Motion Graphics', description: 'Engaging animations and videos', icon: 'chart' }
]
</script>

