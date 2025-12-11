<template>
  <section class="section-padding bg-primary-dark-light/30">
    <div class="container-custom">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div class="space-y-6 animate-slide-in-left">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold">
            {{ t.contact.title }}
          </h2>
          <p class="text-lg text-gray-300 leading-relaxed">
            {{ t.contact.description }}
          </p>
          <router-link to="/contact" class="btn-primary inline-flex items-center gap-2">
            Get in Touch
            <IconlyIcon name="arrow-right-2" type="bold" class="w-5 h-5" />
          </router-link>
        </div>

        <div class="relative animate-slide-in-right">
          <div class="w-full h-[400px] sm:h-[500px] rounded-2xl overflow-hidden relative group">
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop" 
              alt="Contact us"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-primary-green/80 via-primary-green/40 to-transparent"></div>
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="w-32 h-32 sm:w-40 sm:h-40 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                <IconlyIcon name="message" type="bold" class="w-20 h-20 sm:w-24 sm:h-24 text-white" />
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
</script>

