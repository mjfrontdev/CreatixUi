<template>
  <section id="services" class="section-padding bg-primary-dark-light/30">
    <div class="container-custom">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <!-- Left Content -->
        <div class="space-y-8 animate-slide-in-left">
          <div>
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-green mb-4">
              {{ t.services.title }}
            </h2>
            <p class="text-lg text-gray-300 leading-relaxed">
              {{ t.services.description }}
            </p>
          </div>

          <!-- Services List -->
          <div class="space-y-4">
            <div 
              v-for="(service, index) in services" 
              :key="index"
              class="flex items-center gap-4 group cursor-pointer hover:translate-x-2 transition-transform duration-300"
            >
              <div class="text-primary-green text-2xl font-bold w-12">
                {{ String(index + 1).padStart(2, '0') }}
              </div>
              <div class="flex-1 text-xl font-semibold group-hover:text-primary-green transition-colors">
                {{ service }}
              </div>
              <IconlyIcon name="arrow-right-2" type="bold" class="w-6 h-6 text-primary-green opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>

          <!-- Callout Boxes -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <div class="border-2 border-primary-green/30 rounded-lg p-6 hover:border-primary-green transition-colors group">
              <p class="text-white mb-4">{{ t.services.question1 }}</p>
              <button class="flex items-center gap-2 text-primary-green group-hover:gap-4 transition-all">
                {{ t.services.seeHow }}
                <IconlyIcon name="arrow-right-2" type="bold" class="w-5 h-5" />
              </button>
            </div>
            <div class="border-2 border-primary-green/30 rounded-lg p-6 hover:border-primary-green transition-colors group">
              <p class="text-white mb-4">{{ t.services.question2 }}</p>
              <button class="flex items-center gap-2 text-primary-green group-hover:gap-4 transition-all">
                {{ t.services.meetExpert }}
                <IconlyIcon name="arrow-right-2" type="bold" class="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <!-- Right Image -->
        <div class="relative animate-slide-in-right">
          <div class="w-full h-[400px] sm:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden relative group">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop" 
              alt="Creative services"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-primary-green/80 via-primary-green/40 to-transparent"></div>
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="text-center">
                <div class="w-32 h-32 sm:w-40 sm:h-40 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconlyIcon name="profile" type="bold" class="w-20 h-20 sm:w-24 sm:h-24 text-white" />
                </div>
                <p class="text-white/90 text-2xl font-bold">Creatix</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import IconlyIcon from './icons/IconlyIcon.vue'
import { useI18n } from '../i18n'

const { t } = useI18n()

const services = [
  'UI/UX Design',
  'Web Development',
  '3D Designs',
  'Motion Graphics'
]
</script>

<style scoped>
@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin-slow {
  animation: spin-slow 20s linear infinite;
}
</style>

