import { createRouter, createWebHistory } from 'vue-router'

import UserAuthView from '@/views/UserAuthView.vue'
import HomeView from '@/views/HomeView.vue'
import AboutProjectView from '@/views/AboutProjectView.vue'
import AboutAuthorView from '@/views/AboutAuthorView.vue'
import CRMView from '@/views/CRMView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/about', component: AboutProjectView },
    { path: '/aboutauthor', component: AboutAuthorView },

    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/crmfin',
      name: 'crmfin',
      component: CRMView,
    },
    {
      path: '/auth',
      name: 'userauth',
      component: UserAuthView
    }
  ],


})

function canUserAccess(to){
  /*
    Функция определяет авторизованость пользователя или нахождение на определенной странице глобально

    Вход:
      - to - целевая страницу куда пользователь собирается попасть
    Выход:
      - false
      - true
  */
  return localStorage.getItem('accessToken') !== null || 
  to.path === '/auth' || 
  to.path === '/about' ||
  to.path === '/aboutauthor' ||
  to.path === '/'
}


router.beforeEach(async (to, from) =>{
  const canAccess = await canUserAccess(to)
  if(!canAccess) return '/auth'
})

export default router
