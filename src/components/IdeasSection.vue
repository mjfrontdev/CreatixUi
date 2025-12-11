<template>
  <section id="about" class="section-padding">
    <div class="container-custom">
      <div class="space-y-12">
        <!-- Title and Description -->
        <div class="text-center max-w-3xl mx-auto animate-fade-in">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            {{ t.ideas.title }}
          </h2>
          <p class="text-lg text-gray-300 leading-relaxed">
            {{ t.ideas.description }}
          </p>
        </div>

        <!-- Images Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <!-- Left Image -->
          <div class="relative group animate-slide-in-left overflow-hidden rounded-2xl">
            <div class="w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop" 
                alt="Creative team working"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-primary-green/80 via-primary-green/40 to-transparent flex items-center justify-center">
                <div class="text-center space-y-4">
                  <IconlyIcon name="lightbulb" type="bold" class="w-24 h-24 mx-auto text-white" />
                  <p class="text-white font-semibold text-lg">{{ t.ideas.creativeAgency }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Image -->
          <div class="relative group animate-slide-in-right overflow-hidden rounded-2xl">
            <div class="w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop" 
                alt="Innovative ideas"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-red-500/80 via-red-500/40 to-transparent flex items-center justify-center">
                <div class="text-center space-y-4">
                  <div class="relative">
                    <IconlyIcon name="tick-circle" type="bold" class="w-32 h-32 mx-auto text-white animate-pulse" />
                    <div class="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <IconlyIcon name="lightbulb" type="bold" class="w-12 h-12 text-white animate-bounce" />
                    </div>
                  </div>
                  <p class="text-white font-semibold text-lg">{{ t.ideas.innovativeIdeas }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import IconlyIcon from './icons/IconlyIcon.vue'
import { useI18n } from '../i18n'

const { t } = useI18n()
</script>

