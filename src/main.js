import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { useI18n } from './i18n'

const app = createApp(App)

// Initialize language
const { setLanguage } = useI18n()
// Set default language based on browser or localStorage
const savedLang = localStorage.getItem('language') || 'en'
setLanguage(savedLang)

app.use(router)
app.mount('#app')

