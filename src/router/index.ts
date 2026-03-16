import { createRouter, createWebHistory } from 'vue-router'
import type { UserRole } from '@/models/User'
import { useAuthStore } from '@/stores/authStore'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
    allowedRoles?: UserRole[]
    public?: boolean
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/auth/Home.vue'),
      meta: { public: true },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/auth/Login.vue'),
      meta: { public: true },
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/auth/Register.vue'),
      meta: { public: true },
    },
    {
      path: '/client',
      name: 'client',
      component: () => import('@/views/client/ClientLayout.vue'),
      meta: { requiresAuth: true, allowedRoles: ['client'] },
      children: [
        { path: '', name: 'client-dashboard', component: () => import('@/views/client/ClientDashboard.vue'), meta: { requiresAuth: true, allowedRoles: ['client'] } },
        { path: 'verify', name: 'client-verify', component: () => import('@/views/client/ClientVerify.vue'), meta: { requiresAuth: true, allowedRoles: ['client'] } },
        { path: 'result/:id', name: 'client-result', component: () => import('@/views/client/ClientResult.vue'), meta: { requiresAuth: true, allowedRoles: ['client'] } },
        { path: 'chat/:id', name: 'client-chat', component: () => import('@/views/client/ClientChat.vue'), meta: { requiresAuth: true, allowedRoles: ['client'] } },
        { path: 'history', name: 'client-history', component: () => import('@/views/client/ClientHistory.vue'), meta: { requiresAuth: true, allowedRoles: ['client'] } },
        { path: 'symptom-checker', name: 'client-symptom-list', component: () => import('@/views/client/ClientSymptomList.vue'), meta: { requiresAuth: true, allowedRoles: ['client'] } },
        { path: 'symptom-checker/new', name: 'client-symptom-new', component: () => import('@/views/client/ClientSymptomNew.vue'), meta: { requiresAuth: true, allowedRoles: ['client'] } },
        { path: 'symptom-checker/:id', name: 'client-symptom-detail', component: () => import('@/views/client/ClientSymptomDetail.vue'), meta: { requiresAuth: true, allowedRoles: ['client'] } },
        { path: 'courses', name: 'client-courses', component: () => import('@/views/client/ClientCourses.vue'), meta: { requiresAuth: true, allowedRoles: ['client'] } },
        { path: 'courses/:id', name: 'client-course-detail', component: () => import('@/views/client/ClientCourseDetail.vue'), meta: { requiresAuth: true, allowedRoles: ['client'] } },
      ],
    },
    {
      path: '/staff',
      name: 'staff',
      component: () => import('@/views/staff/StaffLayout.vue'),
      meta: { requiresAuth: true, allowedRoles: ['staff', 'admin'] },
      children: [
        { path: '', name: 'staff-dashboard', component: () => import('@/views/staff/StaffDashboard.vue'), meta: { requiresAuth: true, allowedRoles: ['staff', 'admin'] } },
        { path: 'verifications', name: 'staff-verifications', component: () => import('@/views/staff/StaffVerifications.vue'), meta: { requiresAuth: true, allowedRoles: ['staff', 'admin'] } },
        { path: 'chat/:id', name: 'staff-chat', component: () => import('@/views/staff/StaffChat.vue'), meta: { requiresAuth: true, allowedRoles: ['staff', 'admin'] } },
        { path: 'history', name: 'staff-history', component: () => import('@/views/staff/StaffHistory.vue'), meta: { requiresAuth: true, allowedRoles: ['staff', 'admin'] } },
        { path: 'courses', name: 'staff-courses', component: () => import('@/views/client/ClientCourses.vue'), meta: { requiresAuth: true, allowedRoles: ['staff', 'admin'] } },
        { path: 'courses/:id', name: 'staff-course-detail', component: () => import('@/views/client/ClientCourseDetail.vue'), meta: { requiresAuth: true, allowedRoles: ['staff', 'admin'] } },
      ],
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('@/views/admin/AdminLayout.vue'),
      meta: { requiresAuth: true, allowedRoles: ['admin'] },
      children: [
        { path: '', name: 'admin-dashboard', component: () => import('@/views/admin/AdminDashboard.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
        { path: 'verifications', name: 'admin-verifications', component: () => import('@/views/admin/AdminVerifications.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
        { path: 'chat/:id', name: 'admin-chat', component: () => import('@/views/admin/AdminChat.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
        { path: 'history', name: 'admin-history', component: () => import('@/views/admin/AdminHistory.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
        { path: 'symptom-checks', name: 'admin-symptom-list', component: () => import('@/views/admin/AdminSymptomList.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
        { path: 'symptom-checks/:id', name: 'admin-symptom-detail', component: () => import('@/views/admin/AdminSymptomDetail.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
        { path: 'courses', name: 'admin-courses', component: () => import('@/views/admin/AdminCourses.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
        { path: 'courses/new', name: 'admin-course-new', component: () => import('@/views/admin/AdminCourseForm.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
        { path: 'courses/:id/edit', name: 'admin-course-edit', component: () => import('@/views/admin/AdminCourseForm.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
        { path: 'courses/:id/tutorials', name: 'admin-course-tutorials', component: () => import('@/views/admin/AdminCourseTutorials.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
        { path: 'courses/:id/tutorials/new', name: 'admin-tutorial-new', component: () => import('@/views/admin/AdminTutorialForm.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
        { path: 'courses/:courseId/tutorials/:id/edit', name: 'admin-tutorial-edit', component: () => import('@/views/admin/AdminTutorialForm.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
        { path: 'courses/:id/qa', name: 'admin-course-qa', component: () => import('@/views/admin/AdminCourseQA.vue'), meta: { requiresAuth: true, allowedRoles: ['admin'] } },
      ],
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()
  const isPublic = to.meta.public === true
  const requiresAuth = to.meta.requiresAuth !== false && to.matched.some((r) => r.meta.requiresAuth)
  const allowedRoles = (to.meta.allowedRoles as UserRole[] | undefined) ?? (to.matched.find((r) => r.meta.allowedRoles)?.meta.allowedRoles as UserRole[] | undefined)

  if (isPublic && auth.isAuthenticated) {
    if (to.name === 'home' || to.name === 'login' || to.name === 'register') {
      const role = auth.userRole
      if (role === 'admin') return next({ name: 'admin-dashboard' })
      if (role === 'staff') return next({ name: 'staff-dashboard' })
      return next({ name: 'client-dashboard' })
    }
  }
  if (requiresAuth && !auth.isAuthenticated) {
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }

  if (requiresAuth && allowedRoles?.length && auth.currentUser && !allowedRoles.includes(auth.currentUser.role)) {
    if (auth.userRole === 'admin') return next({ name: 'admin-dashboard' })
    if (auth.userRole === 'staff') return next({ name: 'staff-dashboard' })
    return next({ name: 'client-dashboard' })
  }

  next()
})

export default router
