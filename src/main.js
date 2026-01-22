import { createApp } from 'vue'
import App from './App.vue'
import components from '@/components/UI'
import router from "@/router/router.js";
import Vintersection from "@/directives/Vintersection.js";

console.log(components)
const app = createApp(App)

components.forEach((component) => {
    app.component(component.name, component)
})

app.use(router)

app.directive('intersection', Vintersection)
app.mount('#app')
