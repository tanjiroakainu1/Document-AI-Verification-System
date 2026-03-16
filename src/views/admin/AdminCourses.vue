<template>
  <div>
    <h1 class="page-title mb-6">Courses & tutorials</h1>
    <p class="text-candy-inkMuted mb-6">
      Manage photo courses, tutorials, and AI Q&A. Create courses, add tutorials, and maintain question/answer content.
    </p>
    <router-link to="/admin/courses/new" class="btn-primary mb-6 inline-block">New course</router-link>
    <div v-if="courseStore.allCourses.length === 0" class="card-lg text-center text-candy-inkMuted py-12">
      No courses yet. Create one to get started.
    </div>
    <ul v-else class="space-y-4">
      <li
        v-for="c in courseStore.allCourses"
        :key="c.id"
        class="card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div class="min-w-0 flex-1 flex gap-4">
          <img
            v-if="c.photoUrl"
            :src="c.photoUrl"
            :alt="c.title"
            class="w-20 h-20 rounded-xl object-cover border-2 border-candy-border flex-shrink-0"
          />
          <div class="min-w-0">
            <p class="font-medium text-candy-ink">{{ c.title }}</p>
            <p class="text-sm text-candy-inkMuted line-clamp-2 mt-0.5">{{ c.description }}</p>
          </div>
        </div>
        <div class="flex flex-wrap gap-2 flex-shrink-0">
          <router-link :to="{ name: 'admin-course-tutorials', params: { id: c.id } }" class="btn-secondary">
            Tutorials
          </router-link>
          <router-link :to="{ name: 'admin-course-qa', params: { id: c.id } }" class="btn-secondary">
            Q&A
          </router-link>
          <router-link :to="{ name: 'admin-course-edit', params: { id: c.id } }" class="btn-ghost py-2.5">
            Edit
          </router-link>
          <button type="button" class="btn-ghost py-2.5 text-candy-peachDark" @click="confirmDelete(c)">
            Delete
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { useCourseStore } from '@/stores/courseStore'

const courseStore = useCourseStore()

function confirmDelete(c: { id: string; title: string }) {
  if (!confirm(`Delete course "${c.title}"? This will remove all tutorials and Q&A.`)) return
  courseStore.removeCourse(c.id)
}
</script>
