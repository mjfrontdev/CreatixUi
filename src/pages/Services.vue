<template>
  <div>
    <!-- Hero Section -->
    <section class="section-padding pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-b from-primary-dark to-primary-dark-light">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6">
            {{ t.services.title }}
          </h1>
          <p class="text-xl text-gray-300 leading-relaxed">
            {{ t.services.description }}
          </p>
        </div>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="section-padding">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div 
            v-for="(service, index) in services" 
            :key="index"
            class="bg-primary-dark-light/50 rounded-2xl p-8 hover:bg-primary-dark-light transition-all duration-300 group animate-slide-up"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="flex items-start gap-6">
              <div class="w-20 h-20 bg-primary-green/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary-green/30 transition-colors">
                <IconlyIcon :name="service.icon" type="bold" class="w-10 h-10 text-primary-green" />
              </div>
              <div class="flex-1">
                <div class="flex items-center gap-3 mb-3">
                  <h3 class="text-2xl font-semibold group-hover:text-primary-green transition-colors">
                    {{ service.name }}
                  </h3>
                  <span class="text-primary-green text-sm font-bold">0{{ index + 1 }}</span>
                </div>
                <p class="text-gray-400 leading-relaxed mb-4">
                  {{ service.description }}
                </p>
                <ul class="space-y-2 mb-6">
                  <li 
                    v-for="(feature, fIndex) in service.features" 
                    :key="fIndex"
                    class="flex items-center gap-2 text-sm text-gray-300"
                  >
                    <IconlyIcon name="tick-circle" type="bold" class="w-4 h-4 text-primary-green flex-shrink-0" />
                    <span>{{ feature }}</span>
                  </li>
                </ul>
                <button class="text-primary-green font-medium flex items-center gap-2 group-hover:gap-4 transition-all">
                  Learn More
                  <IconlyIcon name="arrow-right-2" type="bold" class="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="section-padding bg-primary-dark-light/30">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-green mb-4">
            Our Process
          </h2>
          <p class="text-lg text-gray-300 max-w-2xl mx-auto">
            How we bring your vision to life
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div 
            v-for="(step, index) in process" 
            :key="index"
            class="text-center animate-slide-up"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="w-20 h-20 bg-primary-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="text-3xl font-bold text-primary-green">{{ index + 1 }}</span>
            </div>
            <h3 class="text-xl font-semibold mb-3">{{ step.title }}</h3>
            <p class="text-gray-400">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section-padding">
      <div class="container-custom">
        <div class="bg-gradient-to-r from-primary-green/20 to-primary-green/10 rounded-2xl p-12 text-center">
          <h2 class="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p class="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help bring your vision to life
          </p>
          <router-link to="/contact" class="btn-primary inline-flex items-center gap-2">
            Get Started
            <IconlyIcon name="arrow-right-2" type="bold" class="w-5 h-5" />
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import IconlyIcon from '../components/icons/IconlyIcon.vue'
import { useI18n } from '../i18n'

const { t } = useI18n()

const services = [
  {
    name: 'UI/UX Design',
    description: 'We create beautiful, intuitive user interfaces that provide exceptional user experiences. Our designs are not just visually appealing, but also functional and user-friendly.',
    icon: 'lightbulb',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Design Systems']
  },
  {
    name: 'Web Development',
    description: 'From simple websites to complex web applications, we build responsive, fast, and scalable solutions using the latest technologies and best practices.',
    icon: 'shop',
    features: ['Frontend Development', 'Backend Development', 'E-commerce', 'CMS Integration', 'API Development']
  },
  {
    name: '3D Designs',
    description: 'We create stunning 3D visualizations, models, and animations that bring your products and concepts to life in ways that 2D designs simply cannot.',
    icon: 'star',
    features: ['3D Modeling', 'Rendering', 'Animation', 'VR/AR', 'Product Visualization']
  },
  {
    name: 'Motion Graphics',
    description: 'Our motion graphics team creates engaging animations and videos that tell your story, explain complex concepts, and captivate your audience.',
    icon: 'chart',
    features: ['2D Animation', '3D Animation', 'Video Production', 'Motion Design', 'Brand Videos']
  }
]

const process = [
  {
    title: 'Discovery',
    description: 'We learn about your business, goals, and target audience'
  },
  {
    title: 'Strategy',
    description: 'We develop a comprehensive plan tailored to your needs'
  },
  {
    title: 'Design & Development',
    description: 'We bring your vision to life with creative and technical excellence'
  },
  {
    title: 'Launch & Support',
    description: 'We ensure smooth launch and provide ongoing support'
  }
]
</script>

