<template>
  <section id="projects" class="section-padding bg-primary-dark-light/30">
    <div class="container-custom">
      <div class="flex flex-wrap justify-center gap-4 lg:gap-6 animate-fade-in">
        <span 
          v-for="(tag, index) in projectTags" 
          :key="index"
          class="px-6 py-3 bg-primary-dark-light border border-white/10 rounded-full text-white hover:border-primary-green hover:text-primary-green transition-all duration-300 cursor-pointer transform hover:scale-105"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </section>
</template>

<script setup>
const projectTags = [
  'UX Design',
  'App Design',
  'Dashboard',
  'Wireframe',
  'User Research'
]
</script>

