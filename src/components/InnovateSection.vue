<template>
  <section class="section-padding py-20 lg:py-32">
    <div class="container-custom">
      <div class="text-center animate-fade-in">
        <h2 class="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold">
          {{ t.innovate.text }}
        </h2>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '../i18n'

const { t } = useI18n()
</script>

