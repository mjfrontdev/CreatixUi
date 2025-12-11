<template>
  <div class="flex items-center gap-2">
    <button
      @click="setLanguage('en')"
      :class="[
        'px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300',
        locale === 'en' 
          ? 'bg-primary-green text-primary-dark' 
          : 'text-gray-400 hover:text-white'
      ]"
    >
      EN
    </button>
    <button
      @click="setLanguage('fa')"
      :class="[
        'px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300',
        locale === 'fa' 
          ? 'bg-primary-green text-primary-dark' 
          : 'text-gray-400 hover:text-white'
      ]"
    >
      FA
    </button>
  </div>
</template>

<script setup>
import { useI18n } from '../i18n'

const { locale, setLanguage } = useI18n()
</script>

