<template>
  <section class="section-padding bg-primary-dark-light/30">
    <div class="container-custom">
      <div class="text-center mb-12 animate-fade-in">
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-green mb-4">
          {{ t.team.title }}
        </h2>
        <p class="text-lg text-gray-300 max-w-2xl mx-auto">
          Meet the talented individuals behind Creatix
        </p>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8 mb-12">
        <div 
          v-for="(member, index) in teamMembers.slice(0, 6)" 
          :key="index"
          class="text-center group animate-slide-up cursor-pointer"
          :style="{ animationDelay: `${index * 0.1}s` }"
          @click="$router.push('/team')"
        >
          <div class="relative mb-4">
            <div class="w-full aspect-square rounded-full overflow-hidden group-hover:scale-110 transition-transform duration-300">
              <img 
                :src="`https://i.pravatar.cc/150?img=${index + 1}`"
                :alt="member.name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div class="absolute inset-0 rounded-full border-2 border-primary-green/0 group-hover:border-primary-green transition-all duration-300"></div>
          </div>
          <h3 class="font-semibold text-lg mb-1 group-hover:text-primary-green transition-colors">
            {{ member.name }}
          </h3>
          <p class="text-sm text-gray-400">
            {{ member.role }}
          </p>
        </div>
      </div>

      <div class="text-center">
        <router-link to="/team" class="btn-secondary inline-flex items-center gap-2">
          View Full Team
          <IconlyIcon name="arrow-right-2" type="bold" class="w-5 h-5" />
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '../i18n'
import IconlyIcon from './icons/IconlyIcon.vue'

const { t } = useI18n()

const teamMembers = [
  { name: 'John Doe', role: 'CEO and Founder' },
  { name: 'Jane Smith', role: 'Creative Director' },
  { name: 'Mike Johnson', role: 'Lead Developer' },
  { name: 'Sarah Williams', role: 'UI/UX Designer' },
  { name: 'David Brown', role: 'Marketing Head' },
  { name: 'Emily Davis', role: 'Project Manager' },
]
</script>

