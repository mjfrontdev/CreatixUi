<template>
  <div>
    <!-- Hero Section -->
    <section class="section-padding pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-b from-primary-dark to-primary-dark-light">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6">
            Client Reviews
          </h1>
          <p class="text-xl text-gray-300 leading-relaxed">
            See what our clients have to say about working with Creatix
          </p>
        </div>
      </div>
    </section>

    <!-- Reviews Grid -->
    <section class="section-padding">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(review, index) in reviews" 
            :key="index"
            class="bg-primary-dark-light/50 rounded-2xl p-6 lg:p-8 border border-white/10 hover:border-primary-green/50 transition-all duration-300 animate-slide-up"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="flex items-center gap-4 mb-4">
              <div class="w-16 h-16 rounded-full bg-gradient-to-br from-primary-green/30 to-primary-green/10 flex items-center justify-center flex-shrink-0">
                <IconlyIcon name="profile" type="bold" class="w-8 h-8 text-primary-green" />
              </div>
              <div>
                <h3 class="font-semibold text-lg">{{ review.name }}</h3>
                <p class="text-sm text-gray-400">{{ review.company }}</p>
                <p class="text-xs text-gray-500">{{ review.role }}</p>
              </div>
            </div>
            <div class="flex gap-1 mb-4">
              <span v-for="i in 5" :key="i" class="text-primary-green text-sm">★</span>
            </div>
            <p class="text-gray-300 leading-relaxed mb-4">
              "{{ review.text }}"
            </p>
            <p class="text-xs text-gray-500">{{ review.date }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="section-padding bg-primary-dark-light/30">
      <div class="container-custom">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div class="text-4xl font-bold text-primary-green mb-2">4.9/5</div>
            <div class="text-gray-400">Average Rating</div>
          </div>
          <div>
            <div class="text-4xl font-bold text-primary-green mb-2">500+</div>
            <div class="text-gray-400">Reviews</div>
          </div>
          <div>
            <div class="text-4xl font-bold text-primary-green mb-2">98%</div>
            <div class="text-gray-400">Would Recommend</div>
          </div>
          <div>
            <div class="text-4xl font-bold text-primary-green mb-2">100%</div>
            <div class="text-gray-400">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section-padding">
      <div class="container-custom">
        <div class="bg-gradient-to-r from-primary-green/20 to-primary-green/10 rounded-2xl p-12 text-center">
          <h2 class="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Join Our Happy Clients?
          </h2>
          <p class="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's work together to create something amazing
          </p>
          <router-link to="/contact" class="btn-primary inline-flex items-center gap-2">
            Start Your Project
            <IconlyIcon name="arrow-right-2" type="bold" class="w-5 h-5" />
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import IconlyIcon from '../components/icons/IconlyIcon.vue'
import { useI18n } from '../i18n'

const { t } = useI18n()

const reviews = computed(() => [
  t.value.testimonials.testimonial1,
  t.value.testimonials.testimonial2,
  {
    name: 'Robert Chen',
    company: 'StartupXYZ',
    role: 'Founder',
    text: 'Creatix exceeded all our expectations. Their team is professional, creative, and delivers on time. Highly recommended!',
    date: 'January 2024'
  },
  {
    name: 'Sophie Laurent',
    company: 'Fashion Brand Co',
    role: 'Marketing Director',
    text: 'The rebranding project was a huge success. Our brand identity is now stronger than ever, and we\'ve seen significant growth.',
    date: 'December 2023'
  },
  {
    name: 'Michael Thompson',
    company: 'Tech Solutions Inc',
    role: 'CTO',
    text: 'Outstanding web development work. The application is fast, responsive, and user-friendly. Great collaboration throughout.',
    date: 'November 2023'
  },
  {
    name: 'Emma Wilson',
    company: 'Creative Agency',
    role: 'Creative Director',
    text: 'Working with Creatix has been a game-changer. Their 3D design work is absolutely stunning and has elevated our projects.',
    date: 'October 2023'
  }
].map(review => ({
  ...review,
  company: review.company || 'Various Companies',
  role: review.role || 'Client',
  date: review.date || '2024'
})))
</script>

