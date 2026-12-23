import './assets/main.scss'
import 'light-icons/dist/light-icon.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import VueConfetti from 'vue-confetti'

const app = createApp(App)

app.use(VueConfetti)
app.use(createPinia())

app.mount('#app')

/*
 * Vienna Underground Quiz
 * Copyright (C) 2026 Mathias Fontain
 *
 * Licensed under the GNU GPL-3.0-only.
 * See LICENSE for details.
 */
