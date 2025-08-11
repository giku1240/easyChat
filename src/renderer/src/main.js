import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from '@/router'
import '@/assets/cust-elementplus.scss'
import '@/assets/base.scss'
import '@/assets/icon/iconfont.css'
import Utils from '@/utils/Utils'

const app = createApp(App)

app.use(ElementPlus) // 使用ElementPlus
app.use(router) // 使用路由
app.config.globalProperties.$utils = Utils // 全局挂载
app.mount('#app')
