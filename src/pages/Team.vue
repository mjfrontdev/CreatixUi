<template>
  <div>
    <!-- Hero Section -->
    <section class="section-padding pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-b from-primary-dark to-primary-dark-light">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6">
            {{ t.team.title }}
          </h1>
          <p class="text-xl text-gray-300 leading-relaxed">
            Meet the talented individuals who make Creatix what it is today
          </p>
        </div>
      </div>
    </section>

    <!-- Team Grid -->
    <section class="section-padding">
      <div class="container-custom">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(member, index) in teamMembers" 
            :key="index"
            class="bg-primary-dark-light/50 rounded-2xl p-6 hover:bg-primary-dark-light transition-all duration-300 group animate-slide-up"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="text-center mb-6">
              <div class="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <img 
                  :src="`https://i.pravatar.cc/150?img=${index + 1}`"
                  :alt="member.name"
                  class="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 class="text-2xl font-semibold mb-2 group-hover:text-primary-green transition-colors">
                {{ member.name }}
              </h3>
              <p class="text-primary-green font-medium mb-4">{{ member.role }}</p>
              <p class="text-gray-400 text-sm leading-relaxed">
                {{ member.bio }}
              </p>
            </div>
            <div class="flex justify-center gap-4">
              <a href="#" class="w-10 h-10 bg-primary-dark-light rounded-lg flex items-center justify-center hover:bg-primary-green transition-colors">
                <IconlyIcon name="profile" type="bold" class="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
              <a href="#" class="w-10 h-10 bg-primary-dark-light rounded-lg flex items-center justify-center hover:bg-primary-green transition-colors">
                <IconlyIcon name="message" type="bold" class="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Join Us Section -->
    <section class="section-padding bg-primary-dark-light/30">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Join Our Team
          </h2>
          <p class="text-lg text-gray-300 mb-8 leading-relaxed">
            We're always looking for talented individuals who share our passion for creativity and innovation. If you think you'd be a great fit, we'd love to hear from you.
          </p>
          <router-link to="/contact" class="btn-primary inline-flex items-center gap-2">
            View Open Positions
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

const teamMembers = [
  {
    name: 'John Doe',
    role: 'CEO and Founder',
    bio: 'With over 15 years of experience in the creative industry, John leads Creatix with vision and passion.'
  },
  {
    name: 'Jane Smith',
    role: 'Creative Director',
    bio: 'Jane brings innovative design thinking and creative excellence to every project we undertake.'
  },
  {
    name: 'Mike Johnson',
    role: 'Lead Developer',
    bio: 'Mike ensures our technical solutions are cutting-edge, scalable, and performant.'
  },
  {
    name: 'Sarah Williams',
    role: 'UI/UX Designer',
    bio: 'Sarah creates beautiful and intuitive user experiences that users love to interact with.'
  },
  {
    name: 'David Brown',
    role: 'Marketing Head',
    bio: 'David drives our marketing strategy and helps our clients reach their target audiences effectively.'
  },
  {
    name: 'Emily Davis',
    role: 'Project Manager',
    bio: 'Emily ensures all projects are delivered on time, within budget, and exceed expectations.'
  },
  {
    name: 'Alex Wilson',
    role: '3D Artist',
    bio: 'Alex creates stunning 3D visualizations that bring concepts to life in incredible detail.'
  },
  {
    name: 'Lisa Anderson',
    role: 'Motion Designer',
    bio: 'Lisa produces engaging animations and videos that tell compelling visual stories.'
  },
  {
    name: 'Chris Martinez',
    role: 'Brand Strategist',
    bio: 'Chris helps brands define their identity and communicate their unique value proposition.'
  }
]
</script>

