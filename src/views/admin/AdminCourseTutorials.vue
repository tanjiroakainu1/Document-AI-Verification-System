<template>
  <div>
    <router-link to="/admin/courses" class="link-back mb-6 inline-block">← Courses</router-link>
    <template v-if="course">
      <h1 class="page-title mb-2">{{ course.title }} · Tutorials</h1>
      <p class="text-candy-inkMuted mb-6">{{ course.description }}</p>
      <router-link :to="{ name: 'admin-tutorial-new', params: { id: course.id } }" class="btn-primary mb-6 inline-block">
        New tutorial
      </router-link>
      <div v-if="tutorials.length === 0" class="card-lg text-center text-candy-inkMuted py-12">
        No tutorials yet.
      </div>
      <ul v-else class="space-y-4">
        <li
          v-for="t in tutorials"
          :key="t.id"
          class="card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div class="min-w-0 flex-1">
            <p class="font-medium text-candy-ink">{{ t.title }}</p>
            <p class="text-sm text-candy-inkMuted line-clamp-2 mt-1">{{ t.content }}</p>
          </div>
          <div class="flex gap-2 flex-shrink-0">
            <router-link :to="{ name: 'admin-tutorial-edit', params: { courseId: course.id, id: t.id } }" class="btn-primary">
              Edit
            </router-link>
            <button type="button" class="btn-ghost py-2.5 text-candy-peachDark" @click="confirmDelete(t)">
              Delete
            </button>
          </div>
        </li>
      </ul>
    </template>
    <div v-else class="card-lg text-center text-candy-inkMuted py-12">
      Course not found.
      <router-link to="/admin/courses" class="auth-link ml-1">Back to courses</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCourseStore } from '@/stores/courseStore'

const route = useRoute()
const courseStore = useCourseStore()

const course = computed(() => courseStore.getCourseById(route.params.id as string))
const tutorials = computed(() => (course.value ? courseStore.getTutorialsByCourseId(course.value.id) : []))

function confirmDelete(t: { id: string; title: string }) {
  if (!confirm(`Delete tutorial "${t.title}"?`)) return
  courseStore.removeTutorial(t.id)
}
</script>
