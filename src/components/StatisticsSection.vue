<template>
  <section class="section-padding bg-primary-dark-light/50">
    <div class="container-custom">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        <div 
          v-for="(stat, index) in statistics" 
          :key="index"
          class="text-center animate-slide-up group"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="flex justify-center mb-3">
            <IconlyIcon :name="stat.icon" type="bold" class="w-10 h-10 text-primary-green group-hover:scale-110 transition-transform duration-300" />
          </div>
          <div class="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-green mb-2">
            {{ stat.value }}
          </div>
          <div class="text-sm sm:text-base text-gray-300">
            {{ stat.label }}
          </div>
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

const statistics = computed(() => [
  { value: '2000+', label: t.value.stats.company, icon: 'shop' },
  { value: '10+', label: t.value.stats.yearsExp, icon: 'calendar' },
  { value: '800+', label: t.value.stats.hours, icon: 'time-circle' },
  { value: '150M+', label: t.value.stats.revenue, icon: 'chart' },
])
</script>

