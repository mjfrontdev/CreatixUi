<template>
  <section class="section-padding pt-32 pb-16 lg:pt-40 lg:pb-24">
    <div class="container-custom">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <!-- Left Content -->
        <div class="space-y-6 animate-slide-in-left">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
            {{ t.hero.title }}
          </h1>
          <p class="text-lg sm:text-xl text-gray-300 leading-relaxed">
            {{ t.hero.description }}
          </p>
          <button class="btn-primary text-lg px-8 py-4 flex items-center gap-2">
            {{ t.hero.cta }}
            <IconlyIcon name="star" type="bold" class="w-5 h-5" />
          </button>
        </div>

        <!-- Right Content -->
        <div class="relative animate-slide-in-right">
          <!-- Hero Image Placeholder -->
          <div class="relative">
            <div class="w-full h-[400px] sm:h-[500px] lg:h-[600px] bg-gradient-to-br from-primary-green/20 to-primary-green/5 rounded-2xl flex items-center justify-center overflow-hidden relative group">
              <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=800&fit=crop&crop=face" 
                alt="Creative professional"
                class="w-full h-full object-cover rounded-2xl opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent rounded-2xl"></div>
              <div class="absolute top-4 right-4 bg-primary-green/20 backdrop-blur-sm border border-primary-green/30 rounded-lg p-4 animate-pulse-slow z-10">
                <div class="flex items-center gap-2">
                  <span class="text-2xl font-bold text-primary-green">10</span>
                  <span class="text-white">{{ t.hero.experience }}</span>
                </div>
                <div class="flex gap-1 mt-2">
                  <span v-for="i in 5" :key="i" class="text-primary-green text-sm">★</span>
                </div>
              </div>
            </div>
            
            <!-- Experience Badge -->
            <div class="absolute top-4 right-4 bg-primary-green/20 backdrop-blur-sm border border-primary-green/30 rounded-lg p-4 animate-pulse-slow">
              <div class="flex items-center gap-2">
                <span class="text-2xl font-bold text-primary-green">10</span>
                <span class="text-white">{{ t.hero.experience }}</span>
              </div>
              <div class="flex gap-1 mt-2">
                <span v-for="i in 5" :key="i" class="text-primary-green text-sm">★</span>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 mt-6">
            <button class="btn-primary flex-1 flex items-center justify-center gap-2">
              {{ t.hero.startProject }}
              <IconlyIcon name="arrow-right-2" type="bold" class="w-5 h-5" />
            </button>
            <button class="btn-secondary flex-1 flex items-center justify-center gap-2">
              {{ t.hero.collaborate }}
              <IconlyIcon name="profile" type="bold" class="w-5 h-5" />
            </button>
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

