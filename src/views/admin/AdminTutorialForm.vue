<template>
  <div>
    <router-link :to="{ name: 'admin-course-tutorials', params: { id: courseId } }" class="link-back mb-6 inline-block">← Tutorials</router-link>
    <h1 class="page-title mb-6">{{ isEdit ? 'Edit tutorial' : 'New tutorial' }}</h1>
    <form @submit.prevent="onSubmit" class="card-lg space-y-5">
      <div>
        <label class="auth-label" for="title">Title *</label>
        <input id="title" v-model="title" type="text" class="input-field" required />
      </div>
      <div>
        <label class="auth-label" for="content">Content *</label>
        <textarea id="content" v-model="content" class="input-field min-h-[160px]" required />
      </div>
      <div>
        <label class="auth-label" for="order">Order (number)</label>
        <input id="order" v-model.number="order" type="number" min="0" class="input-field" />
      </div>
      <p v-if="error" class="auth-error">{{ error }}</p>
      <div class="flex gap-3">
        <button type="submit" class="btn-primary">{{ isEdit ? 'Update' : 'Create' }}</button>
        <router-link :to="{ name: 'admin-course-tutorials', params: { id: courseId } }" class="btn-secondary">Cancel</router-link>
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

const isEdit = computed(() => route.name === 'admin-tutorial-edit')
const courseId = computed(() => ((route.params.courseId ?? route.params.id) as string))
const tutorialId = computed(() => (route.name === 'admin-tutorial-edit' ? (route.params.id as string) : ''))

const title = ref('')
const content = ref('')
const order = ref(0)
const error = ref('')

onMounted(() => {
  if (isEdit.value) {
    const t = courseStore.getTutorialById(tutorialId.value)
    if (t) {
      title.value = t.title
      content.value = t.content
      order.value = t.order
    }
  } else {
    const tutorials = courseStore.getTutorialsByCourseId(courseId.value)
    order.value = tutorials.length
  }
})

function onSubmit() {
  error.value = ''
  const payload = { title: title.value.trim(), content: content.value.trim(), order: order.value }
  if (isEdit.value) {
    courseStore.updateTutorial(tutorialId.value, payload)
  } else {
    courseStore.addTutorial({ courseId: courseId.value, ...payload })
  }
  router.replace({ name: 'admin-course-tutorials', params: { id: courseId.value } })
}
</script>
