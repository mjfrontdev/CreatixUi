<template>
  <section id="reviews" class="section-padding">
    <div class="container-custom">
      <div class="text-center mb-12 animate-fade-in">
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-green mb-4">
          What Our Clients Say
        </h2>
        <p class="text-lg text-gray-300 max-w-2xl mx-auto">
          Don't just take our word for it - hear from our satisfied clients
        </p>
      </div>

      <div class="max-w-5xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div 
            v-for="(testimonial, index) in testimonials.slice(0, 2)" 
            :key="index"
            class="bg-primary-dark-light/50 rounded-2xl p-6 lg:p-8 border border-white/10 hover:border-primary-green/50 transition-all duration-300 animate-slide-up"
            :style="{ animationDelay: `${index * 0.2}s` }"
          >
            <div class="flex items-center gap-4 mb-4">
              <div class="w-16 h-16 rounded-full bg-gradient-to-br from-primary-green/30 to-primary-green/10 flex items-center justify-center flex-shrink-0">
                <IconlyIcon name="profile" type="bold" class="w-8 h-8 text-primary-green" />
              </div>
              <div>
                <h3 class="font-semibold text-lg">{{ testimonial.name }}</h3>
                <p class="text-sm text-gray-400">{{ testimonial.company }}</p>
              </div>
            </div>
            <p class="text-gray-300 leading-relaxed mb-4">
              "{{ testimonial.text }}"
            </p>
            <div class="flex gap-1">
              <span v-for="i in 5" :key="i" class="text-primary-green text-sm">★</span>
            </div>
          </div>
        </div>

        <div class="text-center">
          <router-link to="/reviews" class="btn-secondary inline-flex items-center gap-2">
            Read All Reviews
            <IconlyIcon name="arrow-right-2" type="bold" class="w-5 h-5" />
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import IconlyIcon from './icons/IconlyIcon.vue'
import { useI18n } from '../i18n'

const { t } = useI18n()

const testimonials = computed(() => [
  t.value.testimonials.testimonial1,
  t.value.testimonials.testimonial2
])
</script>

