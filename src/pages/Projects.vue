<template>
  <div>
    <!-- Hero Section -->
    <section class="section-padding pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-b from-primary-dark to-primary-dark-light">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6">
            Our Portfolio
          </h1>
          <p class="text-xl text-gray-300 leading-relaxed">
            Explore our recent work and see how we've helped brands achieve their goals
          </p>
        </div>
      </div>
    </section>

    <!-- Filter Tabs -->
    <section class="section-padding pt-0">
      <div class="container-custom">
        <div class="flex flex-wrap justify-center gap-4 mb-12">
          <button
            v-for="category in categories"
            :key="category"
            @click="selectedCategory = category"
            :class="[
              'px-6 py-3 rounded-full transition-all duration-300',
              selectedCategory === category
                ? 'bg-primary-green text-primary-dark font-semibold'
                : 'bg-primary-dark-light text-gray-400 hover:text-white hover:bg-primary-dark-light/80'
            ]"
          >
            {{ category }}
          </button>
        </div>
      </div>
    </section>

    <!-- Projects Grid -->
    <section class="section-padding pt-0">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(project, index) in filteredProjects" 
            :key="index"
            class="group cursor-pointer animate-slide-up"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="relative overflow-hidden rounded-2xl mb-4">
              <div class="aspect-[4/3] overflow-hidden">
                <img 
                  :src="project.image"
                  :alt="project.title"
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div class="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div class="text-white">
                  <p class="text-sm text-primary-green mb-1">{{ project.category }}</p>
                  <h3 class="text-xl font-semibold">{{ project.title }}</h3>
                </div>
              </div>
            </div>
            <div>
              <h3 class="text-xl font-semibold mb-2 group-hover:text-primary-green transition-colors">
                {{ project.title }}
              </h3>
              <p class="text-gray-400 text-sm">{{ project.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="section-padding bg-primary-dark-light/30">
      <div class="container-custom">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div class="text-4xl font-bold text-primary-green mb-2">500+</div>
            <div class="text-gray-400">Projects Completed</div>
          </div>
          <div>
            <div class="text-4xl font-bold text-primary-green mb-2">98%</div>
            <div class="text-gray-400">Client Satisfaction</div>
          </div>
          <div>
            <div class="text-4xl font-bold text-primary-green mb-2">50+</div>
            <div class="text-gray-400">Awards Won</div>
          </div>
          <div>
            <div class="text-4xl font-bold text-primary-green mb-2">15+</div>
            <div class="text-gray-400">Countries Served</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const selectedCategory = ref('All')

const categories = ['All', 'Web Design', 'Mobile App', 'Branding', '3D Design', 'Motion Graphics']

const projects = [
  {
    title: 'E-commerce Platform Redesign',
    category: 'Web Design',
    description: 'Complete redesign of a major e-commerce platform',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'
  },
  {
    title: 'Mobile Banking App',
    category: 'Mobile App',
    description: 'Modern and secure banking application',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop'
  },
  {
    title: 'Tech Startup Branding',
    category: 'Branding',
    description: 'Complete brand identity for a tech startup',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop'
  },
  {
    title: '3D Product Visualization',
    category: '3D Design',
    description: 'Stunning 3D renders for product catalog',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop'
  },
  {
    title: 'Corporate Website',
    category: 'Web Design',
    description: 'Professional corporate website design',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop'
  },
  {
    title: 'Brand Animation',
    category: 'Motion Graphics',
    description: 'Animated brand introduction video',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop'
  },
  {
    title: 'Fitness App UI',
    category: 'Mobile App',
    description: 'User-friendly fitness tracking application',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop'
  },
  {
    title: 'Luxury Brand Identity',
    category: 'Branding',
    description: 'Premium brand identity design',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop'
  },
  {
    title: 'Architectural Visualization',
    category: '3D Design',
    description: 'Realistic 3D architectural renders',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop'
  }
]

const filteredProjects = computed(() => {
  if (selectedCategory.value === 'All') {
    return projects
  }
  return projects.filter(p => p.category === selectedCategory.value)
})
</script>

