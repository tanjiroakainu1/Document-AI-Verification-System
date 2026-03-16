<template>
  <div>
    <h1 class="page-title mb-6">Courses & tutorials</h1>
    <p class="text-candy-inkMuted mb-6">
      Browse photo courses and tutorials. Use AI Q&A to get answers about course content.
    </p>
    <div v-if="courseStore.allCourses.length === 0" class="card-lg text-center text-candy-inkMuted py-12">
      No courses available yet.
    </div>
    <ul v-else class="space-y-4">
      <li
        v-for="c in courseStore.allCourses"
        :key="c.id"
        class="card p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-cardHover transition"
      >
        <img
          v-if="c.photoUrl"
          :src="c.photoUrl"
          :alt="c.title"
          class="w-24 h-24 rounded-xl object-cover border-2 border-candy-border flex-shrink-0"
        />
        <div class="min-w-0 flex-1">
          <p class="font-medium text-candy-ink">{{ c.title }}</p>
          <p class="text-sm text-candy-inkMuted line-clamp-2 mt-0.5">{{ c.description }}</p>
        </div>
        <router-link :to="courseLink(c.id)" class="btn-primary flex-shrink-0">
          Open
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useCourseStore } from '@/stores/courseStore'

const route = useRoute()
const courseStore = useCourseStore()

function courseLink(id: string) {
  const base = route.path.startsWith('/staff') ? '/staff' : '/client'
  return { path: `${base}/courses/${id}` }
}
</script>
