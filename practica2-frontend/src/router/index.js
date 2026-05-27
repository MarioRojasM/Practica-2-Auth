import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/dashboard' },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue')
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/RegisterView.vue')
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
      meta: { requiresAuth: true } // Etiqueta que marca esta ruta como "Protegida"
    }
  ]
})

// GUARD DE NAVEGACIÓN (Paso 4.7)
// Esto se ejecuta siempre antes de cambiar de página
router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  
  // Si la ruta requiere autenticación y el usuario NO tiene token...
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'login' }) // ...lo pateamos al login
  } 
  // Si ya tiene token e intenta ir al login o registro...
  else if ((to.name === 'login' || to.name === 'register') && auth.isAuthenticated) {
    next({ name: 'dashboard' }) // ...lo mandamos de vuelta al dashboard
  } 
  // Si todo está en orden, lo dejamos pasar
  else {
    next()
  }
})

export default router