<template>
  <div>
    <router-link to="/admin/courses" class="link-back mb-6 inline-block">← Courses</router-link>
    <h1 class="page-title mb-6">{{ isEdit ? 'Edit course' : 'New course' }}</h1>
    <form @submit.prevent="onSubmit" class="card-lg space-y-5">
      <div>
        <label class="auth-label" for="title">Title *</label>
        <input id="title" v-model="title" type="text" class="input-field" required />
      </div>
      <div>
        <label class="auth-label" for="description">Description *</label>
        <textarea id="description" v-model="description" class="input-field min-h-[100px]" required />
      </div>
      <div>
        <label class="auth-label" for="photoUrl">Photo URL (optional)</label>
        <input id="photoUrl" v-model="photoUrl" type="url" class="input-field" placeholder="https://..." />
      </div>
      <p v-if="error" class="auth-error">{{ error }}</p>
      <div class="flex gap-3">
        <button type="submit" class="btn-primary">{{ isEdit ? 'Update' : 'Create' }}</button>
        <router-link to="/admin/courses" class="btn-secondary">Cancel</router-link>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCourseStore } from '@/stores/courseStore'

const route = useRoute()
const router = useRouter()
const courseStore = useCourseStore()

const title = ref('')
const description = ref('')
const photoUrl = ref('')
const error = ref('')

const id = computed(() => route.params.id as string)
const isEdit = computed(() => !!id.value && id.value !== 'new')

onMounted(() => {
  if (isEdit.value) {
    const c = courseStore.getCourseById(id.value)
    if (c) {
      title.value = c.title
      description.value = c.description
      photoUrl.value = c.photoUrl ?? ''
    }
  }
})

function onSubmit() {
  error.value = ''
  const payload = { title: title.value.trim(), description: description.value.trim(), photoUrl: photoUrl.value.trim() || undefined }
  if (isEdit.value) {
    courseStore.updateCourse(id.value, payload)
    router.replace({ name: 'admin-courses' })
  } else {
    courseStore.addCourse(payload)
    router.replace({ name: 'admin-courses' })
  }
}
</script>
