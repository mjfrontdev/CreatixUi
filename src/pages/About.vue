<template>
  <div>
    <!-- Hero Section -->
    <section class="section-padding pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-b from-primary-dark to-primary-dark-light">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6">
            {{ t.ideas.title }}
          </h1>
          <p class="text-xl text-gray-300 leading-relaxed">
            {{ t.ideas.description }}
          </p>
        </div>
      </div>
    </section>

    <!-- Story Section -->
    <section class="section-padding">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="animate-slide-in-left">
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Our Story
            </h2>
            <div class="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Founded in 2014, Creatix began as a small creative studio with a big vision: to transform how brands connect with their audiences through innovative design and technology.
              </p>
              <p>
                Over the past decade, we've grown from a team of three passionate designers to a full-service creative agency with over 50 talented professionals. Our journey has been marked by continuous learning, adaptation, and an unwavering commitment to excellence.
              </p>
              <p>
                Today, we're proud to have worked with over 2000 companies worldwide, helping them achieve their business goals through creative solutions that make a lasting impact.
              </p>
            </div>
          </div>
          <div class="relative animate-slide-in-right">
            <div class="w-full h-[500px] rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop" 
                alt="Our team"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="section-padding bg-primary-dark-light/30">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-green mb-4">
            Our Core Values
          </h2>
          <p class="text-lg text-gray-300 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div 
            v-for="(value, index) in values" 
            :key="index"
            class="bg-primary-dark-light/50 rounded-2xl p-8 hover:bg-primary-dark-light transition-all duration-300 animate-slide-up"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="w-16 h-16 bg-primary-green/20 rounded-lg flex items-center justify-center mb-6">
              <IconlyIcon :name="value.icon" type="bold" class="w-8 h-8 text-primary-green" />
            </div>
            <h3 class="text-2xl font-semibold mb-4">{{ value.title }}</h3>
            <p class="text-gray-400 leading-relaxed">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics -->
    <StatisticsSection />

    <!-- Mission Section -->
    <section class="section-padding">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Our Mission
          </h2>
          <p class="text-xl text-gray-300 leading-relaxed mb-8">
            To empower businesses of all sizes with creative solutions that drive growth, foster innovation, and create meaningful connections between brands and their audiences.
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div class="text-center">
              <div class="text-4xl font-bold text-primary-green mb-2">10+</div>
              <div class="text-gray-400">Years of Excellence</div>
            </div>
            <div class="text-center">
              <div class="text-4xl font-bold text-primary-green mb-2">2000+</div>
              <div class="text-gray-400">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import StatisticsSection from '../components/StatisticsSection.vue'
import IconlyIcon from '../components/icons/IconlyIcon.vue'
import { useI18n } from '../i18n'

const { t } = useI18n()

const values = [
  {
    title: 'Innovation',
    description: 'We constantly push boundaries and explore new creative possibilities to deliver cutting-edge solutions.',
    icon: 'lightbulb'
  },
  {
    title: 'Excellence',
    description: 'We strive for perfection in every project, ensuring the highest quality standards in all our work.',
    icon: 'star'
  },
  {
    title: 'Collaboration',
    description: 'We believe in working closely with our clients as partners, ensuring their vision becomes reality.',
    icon: 'profile'
  }
]
</script>

