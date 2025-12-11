<template>
  <section id="reviews" class="section-padding">
    <div class="container-custom">
      <div class="max-w-5xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div 
            v-for="(testimonial, index) in testimonials" 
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
            <p class="text-gray-300 leading-relaxed">
              "{{ testimonial.text }}"
            </p>
            <div class="flex gap-1 mt-4">
              <span v-for="i in 5" :key="i" class="text-primary-green text-sm">★</span>
            </div>
          </div>
        </div>

        <!-- Navigation Dots -->
        <div class="flex justify-center gap-2 mt-8">
          <button 
            v-for="i in 2" 
            :key="i"
            :class="[
              'w-2 h-2 rounded-full transition-all duration-300',
              i === 1 ? 'bg-primary-green w-8' : 'bg-white/30 hover:bg-white/50'
            ]"
            aria-label="Testimonial navigation"
          ></button>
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

