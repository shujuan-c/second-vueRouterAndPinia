import { createRouter, createWebHistory } from 'vue-router'
// 路由规则：网址 -》 对应哪个页面
const routes = [
  {
    path:'/login',
    name:'login',
    component:()=>import('@/views/Login.vue')
  },
  {
    path:'/',
    name:'home',
    component:()=>import('@/views/Home.vue')
  },
  {
    path:'/:pathMatch(.*)*',
    name:'notFound',
    component:()=>import('@/views/NotFound.vue')
  }
]

// 创建路由
const router = createRouter({
  history: createWebHistory(),
  routes
})

// 导出路由
export default router

/*
path: '/login'
浏览器输入 http://xxx/login
→ 显示 Login.vue 页面
path: '/'
首页 → 显示 Home.vue
path: '/:pathMatch(.*)*'
输错网址 → 显示 404 页面
*/