<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-primary-dark/95 backdrop-blur-sm border-b border-white/10">
    <nav class="container-custom section-padding py-4">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center gap-2 animate-fade-in">
          <div class="w-8 h-8 bg-primary-green rounded-lg flex items-center justify-center">
            <span class="text-primary-dark font-bold text-xl">C</span>
          </div>
          <router-link to="/" class="text-xl font-bold text-white hover:text-primary-green transition-colors">Creatix</router-link>
        </div>

        <!-- Desktop Navigation -->
        <ul class="hidden md:flex items-center gap-8 animate-fade-in">
          <li><router-link to="/" class="hover:text-primary-green transition-colors duration-300">Home</router-link></li>
          <li><router-link to="/about" class="hover:text-primary-green transition-colors duration-300">{{ t.nav.about }}</router-link></li>
          <li><router-link to="/services" class="hover:text-primary-green transition-colors duration-300">{{ t.nav.services }}</router-link></li>
          <li><router-link to="/projects" class="hover:text-primary-green transition-colors duration-300">{{ t.nav.projects }}</router-link></li>
          <li><router-link to="/team" class="hover:text-primary-green transition-colors duration-300">Team</router-link></li>
          <li><router-link to="/reviews" class="hover:text-primary-green transition-colors duration-300">{{ t.nav.reviews }}</router-link></li>
        </ul>

        <!-- Language Switcher -->
        <div class="hidden md:block">
          <LanguageSwitcher />
        </div>

        <!-- Mobile Menu Button -->
        <button 
          @click="toggleMenu"
          class="md:hidden text-white hover:text-primary-green transition-colors"
          aria-label="Toggle menu"
        >
          <IconlyIcon v-if="!isMenuOpen" name="category" type="bold" class="w-6 h-6" />
          <IconlyIcon v-else name="close-square" type="bold" class="w-6 h-6" />
        </button>
      </div>

      <!-- Mobile Menu -->
      <div 
        v-if="isMenuOpen"
        class="md:hidden mt-4 pb-4 animate-slide-up border-t border-white/10 pt-4"
      >
        <ul class="flex flex-col gap-4">
          <li><router-link to="/" @click="closeMenu" class="hover:text-primary-green transition-colors">Home</router-link></li>
          <li><router-link to="/about" @click="closeMenu" class="hover:text-primary-green transition-colors">{{ t.nav.about }}</router-link></li>
          <li><router-link to="/services" @click="closeMenu" class="hover:text-primary-green transition-colors">{{ t.nav.services }}</router-link></li>
          <li><router-link to="/projects" @click="closeMenu" class="hover:text-primary-green transition-colors">{{ t.nav.projects }}</router-link></li>
          <li><router-link to="/team" @click="closeMenu" class="hover:text-primary-green transition-colors">Team</router-link></li>
          <li><router-link to="/reviews" @click="closeMenu" class="hover:text-primary-green transition-colors">{{ t.nav.reviews }}</router-link></li>
        </ul>
        <div class="mt-4">
          <LanguageSwitcher />
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import IconlyIcon from './icons/IconlyIcon.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import { useI18n } from '../i18n'

const { t } = useI18n()
const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

