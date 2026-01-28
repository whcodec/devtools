import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import JsonFormatter from '../tools/JsonFormatter.vue'
import TimestampConverter from '../tools/TimestampConverter.vue'
import SqlFormatter from '../tools/SqlFormatter.vue'
import Base64Tool from '../tools/Base64Tool.vue'

const routes = [
    { path: '/', component: Home, meta: { title: 'Dev Tools Online' } },
    { path: '/json-formatter', component: JsonFormatter, meta: { title: 'JSON Formatter & Validator – Free Online Tool' } },
    { path: '/timestamp-converter', component: TimestampConverter, meta: { title: 'Unix Timestamp Converter – Free Online Tool' } },
    { path: '/sql-formatter', component: SqlFormatter, meta: { title: 'SQL Formatter – Free Online Tool' } },
    { path: '/base64-tool', component: Base64Tool, meta: { title: 'Base64 Encode / Decode – Free Online Tool' } },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.afterEach((to) => {
    document.title = to.meta.title || 'Dev Tools Online'
})

export default router
