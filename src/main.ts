import { createApp } from 'vue'
import App from './App.vue'
import { profile } from './profile'

document.title = `${profile.greeting} ${profile.name}.`
createApp(App).mount('#app')
