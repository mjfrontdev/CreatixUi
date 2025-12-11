<template>
  <svg 
    :width="size" 
    :height="size" 
    :class="iconClass"
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- Category Icon -->
    <g v-if="name === 'category'">
      <path d="M3 7C3 5.89543 3.89543 5 5 5H9C10.1046 5 11 5.89543 11 7V11C11 12.1046 10.1046 13 9 13H5C3.89543 13 3 12.1046 3 11V7Z" stroke="currentColor" :stroke-width="strokeWidth" fill="none"/>
      <path d="M13 7C13 5.89543 13.8954 5 15 5H19C20.1046 5 21 5.89543 21 7V11C21 12.1046 20.1046 13 19 13H15C13.8954 13 13 12.1046 13 11V7Z" stroke="currentColor" :stroke-width="strokeWidth" fill="none"/>
      <path d="M3 17C3 15.8954 3.89543 15 5 15H9C10.1046 15 11 15.8954 11 17V21C11 22.1046 10.1046 23 9 23H5C3.89543 23 3 22.1046 3 21V17Z" stroke="currentColor" :stroke-width="strokeWidth" fill="none"/>
      <path d="M13 17C13 15.8954 13.8954 15 15 15H19C20.1046 15 21 15.8954 21 17V21C21 22.1046 20.1046 23 19 23H15C13.8954 23 13 22.1046 13 21V17Z" stroke="currentColor" :stroke-width="strokeWidth" fill="none"/>
    </g>

    <!-- Close Square Icon -->
    <g v-else-if="name === 'close-square'">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" :stroke-width="strokeWidth" fill="none"/>
      <path d="M9 9L15 15M15 9L9 15" stroke="currentColor" :stroke-width="strokeWidth" stroke-linecap="round"/>
    </g>

    <!-- Arrow Right 2 Icon -->
    <path v-else-if="name === 'arrow-right-2'" d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

    <!-- Star Icon -->
    <path v-else-if="name === 'star'" d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" :stroke-width="strokeWidth" :fill="type === 'bold' ? 'currentColor' : 'none'"/>

    <!-- Profile Icon -->
    <g v-else-if="name === 'profile'">
      <circle cx="12" cy="8" r="4" stroke="currentColor" :stroke-width="strokeWidth" :fill="type === 'bold' ? 'currentColor' : 'none'"/>
      <path d="M6 21C6 17.134 9.13401 14 13 14C16.866 14 20 17.134 20 21" stroke="currentColor" :stroke-width="strokeWidth" :fill="type === 'bold' ? 'currentColor' : 'none'"/>
    </g>

    <!-- Shop Icon -->
    <path v-else-if="name === 'shop'" d="M3 9L5 21H19L21 9M3 9L12 3L21 9M3 9H21" stroke="currentColor" :stroke-width="strokeWidth" :fill="type === 'bold' ? 'currentColor' : 'none'"/>

    <!-- Calendar Icon -->
    <g v-else-if="name === 'calendar'">
      <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" :stroke-width="strokeWidth" :fill="type === 'bold' ? 'currentColor' : 'none'"/>
      <path d="M8 2V6M16 2V6M3 10H21" stroke="currentColor" :stroke-width="strokeWidth" fill="none"/>
    </g>

    <!-- Time Circle Icon -->
    <g v-else-if="name === 'time-circle'">
      <circle cx="12" cy="12" r="10" stroke="currentColor" :stroke-width="strokeWidth" :fill="type === 'bold' ? 'currentColor' : 'none'"/>
      <path d="M12 6V12L16 14" :stroke="type === 'bold' ? 'white' : 'currentColor'" :stroke-width="strokeWidth" stroke-linecap="round"/>
    </g>

    <!-- Chart Icon -->
    <g v-else-if="name === 'chart'">
      <path d="M3 3V21H21" stroke="currentColor" :stroke-width="strokeWidth" stroke-linecap="round"/>
      <path d="M7 16L12 11L16 15L21 10" stroke="currentColor" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" :fill="type === 'bold' ? 'currentColor' : 'none'"/>
    </g>

    <!-- Lightbulb Icon -->
    <g v-else-if="name === 'lightbulb'">
      <path d="M9 21H15M12 3C8.13401 3 5 6.13401 5 10C5 13.866 8.13401 17 12 17C15.866 17 19 13.866 19 10C19 6.13401 15.866 3 12 3Z" stroke="currentColor" :stroke-width="strokeWidth" :fill="type === 'bold' ? 'currentColor' : 'none'"/>
    </g>

    <!-- Tick Circle Icon -->
    <g v-else-if="name === 'tick-circle'">
      <circle cx="12" cy="12" r="10" stroke="currentColor" :stroke-width="strokeWidth" :fill="type === 'bold' ? 'currentColor' : 'none'"/>
      <path d="M8 12L11 15L16 9" :stroke="type === 'bold' ? 'white' : 'currentColor'" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Message Icon -->
    <path v-else-if="name === 'message'" d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" :stroke-width="strokeWidth" :fill="type === 'bold' ? 'currentColor' : 'none'"/>

    <!-- Send Icon -->
    <path v-else-if="name === 'send'" d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" :fill="type === 'bold' ? 'currentColor' : 'none'"/>

    <!-- Notification Icon -->
    <g v-else-if="name === 'notification'">
      <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke="currentColor" :stroke-width="strokeWidth" :fill="type === 'bold' ? 'currentColor' : 'none'"/>
      <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke="currentColor" :stroke-width="strokeWidth" :fill="type === 'bold' ? 'currentColor' : 'none'"/>
    </g>
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'outline'
  },
  size: {
    type: [String, Number],
    default: 24
  }
})

const iconClass = computed(() => {
  return props.type === 'bold' ? 'stroke-2' : 'stroke-1.5'
})

const strokeWidth = computed(() => {
  return props.type === 'bold' ? '2' : '1.5'
})
</script>
