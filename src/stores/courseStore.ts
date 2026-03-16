import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type {
  Course,
  Tutorial,
  CourseQA,
  CourseCreate,
  TutorialCreate,
  CourseQACreate,
} from '@/models/Course'

const COURSES_KEY = 'document-verification-courses'
const TUTORIALS_KEY = 'document-verification-tutorials'
const QA_KEY = 'document-verification-course-qa'

const SEED_TIMESTAMP = 1700000000000

function getSeedCourses(): Course[] {
  return [
    {
      id: 'seed-course-1',
      title: 'Introduction to Document Verification',
      description: 'Learn how the system verifies PDF and image documents using AI. Understand authenticity checks, verification hashes, and how to interpret results. Ideal for new clients and staff.',
      photoUrl: 'https://placehold.co/400x200/ec4899/ffffff?text=Document+Verification',
      createdAt: SEED_TIMESTAMP,
    },
    {
      id: 'seed-course-2',
      title: 'Health & Wellness Basics',
      description: 'A short course on using the AI symptom checker responsibly. Covers when to seek professional care and how to describe symptoms for better AI insights. Informational only—not medical advice.',
      photoUrl: 'https://placehold.co/400x200/14b8a6/ffffff?text=Health+Basics',
      createdAt: SEED_TIMESTAMP + 1,
    },
    {
      id: 'seed-course-3',
      title: 'Photo & Tutorial Best Practices',
      description: 'Best practices for creating course photos and tutorials in the system. Add clear titles, structured content, and useful AI Q&A so learners get the most from courses.',
      photoUrl: 'https://placehold.co/400x200/8b5cf6/ffffff?text=Courses+%26+Tutorials',
      createdAt: SEED_TIMESTAMP + 2,
    },
  ]
}

function getSeedTutorials(): Tutorial[] {
  return [
    { id: 'seed-tutorial-1-1', courseId: 'seed-course-1', title: 'What gets verified', content: 'The system analyzes document text and images to determine if content suggests the document is authentic or not. Keywords like "FOR DEMO PURPOSES ONLY" or "sample" lead to a not-authentic result. Real certificates and reports without disclaimers are marked authentic.', order: 0, createdAt: SEED_TIMESTAMP },
    { id: 'seed-tutorial-1-2', courseId: 'seed-course-1', title: 'Verification hash', content: 'Each verification gets a SHA-256 hash of the canonical payload. Use it to prove integrity of the record later. You can copy the hash from the result or history view.', order: 1, createdAt: SEED_TIMESTAMP },
    { id: 'seed-tutorial-2-1', courseId: 'seed-course-2', title: 'Using the symptom checker', content: 'Describe your symptoms clearly and add any relevant notes (e.g. medications). The AI gives possible causes and when to see a doctor. Always consult a healthcare professional for diagnosis and treatment.', order: 0, createdAt: SEED_TIMESTAMP },
    { id: 'seed-tutorial-3-1', courseId: 'seed-course-3', title: 'Writing good tutorials', content: 'Use a clear title and break content into short paragraphs. This helps the AI Q&A answer questions accurately. You can attach Q&A to a course or to a specific tutorial.', order: 0, createdAt: SEED_TIMESTAMP },
  ]
}

function getSeedQA(): CourseQA[] {
  return [
    { id: 'seed-qa-1-1', courseId: 'seed-course-1', question: 'What file types can I verify?', answer: 'You can verify PDF files and images (e.g. JPEG, PNG). The system extracts text from PDFs and uses vision AI for images.', source: 'manual', createdAt: SEED_TIMESTAMP },
    { id: 'seed-qa-1-2', courseId: 'seed-course-1', question: 'What does "Not authentic" mean?', answer: 'It means the document content or context suggests it is not a real document—for example it contains disclaimers like "FOR DEMO PURPOSES ONLY" or "sample only".', source: 'manual', createdAt: SEED_TIMESTAMP },
    { id: 'seed-qa-2-1', courseId: 'seed-course-2', question: 'Is the symptom checker a substitute for a doctor?', answer: 'No. The AI symptom checker is for informational purposes only. Always consult a qualified healthcare professional for medical advice, diagnosis, or treatment.', source: 'manual', createdAt: SEED_TIMESTAMP },
    { id: 'seed-qa-3-1', courseId: 'seed-course-3', question: 'Who can create courses?', answer: 'Only admins can create and edit courses, tutorials, and Q&A. Clients and staff can browse courses and use the AI Q&A feature to ask questions about course content.', source: 'manual', createdAt: SEED_TIMESTAMP },
  ]
}

function loadCourses(): Course[] {
  try {
    const raw = localStorage.getItem(COURSES_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    if (parsed.length === 0) {
      const seed = getSeedCourses()
      localStorage.setItem(COURSES_KEY, JSON.stringify(seed))
      return seed
    }
    return parsed
  } catch {
    return []
  }
}

function loadTutorials(): Tutorial[] {
  try {
    const raw = localStorage.getItem(TUTORIALS_KEY)
    let parsed: Tutorial[] = raw ? JSON.parse(raw) : []
    if (parsed.length === 0) {
      const seed = getSeedTutorials()
      localStorage.setItem(TUTORIALS_KEY, JSON.stringify(seed))
      return seed
    }
    return parsed
  } catch {
    return []
  }
}

function loadQA(): CourseQA[] {
  try {
    const raw = localStorage.getItem(QA_KEY)
    let parsed: CourseQA[] = raw ? JSON.parse(raw) : []
    if (parsed.length === 0) {
      const seed = getSeedQA()
      localStorage.setItem(QA_KEY, JSON.stringify(seed))
      return seed
    }
    return parsed
  } catch {
    return []
  }
}

function saveCourses(items: Course[]) {
  localStorage.setItem(COURSES_KEY, JSON.stringify(items))
}
function saveTutorials(items: Tutorial[]) {
  localStorage.setItem(TUTORIALS_KEY, JSON.stringify(items))
}
function saveQA(items: CourseQA[]) {
  localStorage.setItem(QA_KEY, JSON.stringify(items))
}

export const useCourseStore = defineStore('course', () => {
  const courses = ref<Course[]>(loadCourses())
  const tutorials = ref<Tutorial[]>(loadTutorials())
  const qaList = ref<CourseQA[]>(loadQA())

  const allCourses = computed(() => courses.value)
  function getTutorialsByCourseId(courseId: string): Tutorial[] {
    return tutorials.value
      .filter((t) => t.courseId === courseId)
      .sort((a, b) => a.order - b.order)
  }
  function getQAByCourseId(courseId: string): CourseQA[] {
    return qaList.value.filter((q) => q.courseId === courseId)
  }
  function getQAByTutorialId(tutorialId: string): CourseQA[] {
    return qaList.value.filter((q) => q.tutorialId === tutorialId)
  }

  function getCourseById(id: string): Course | undefined {
    return courses.value.find((c) => c.id === id)
  }
  function getTutorialById(id: string): Tutorial | undefined {
    return tutorials.value.find((t) => t.id === id)
  }
  function getQAById(id: string): CourseQA | undefined {
    return qaList.value.find((q) => q.id === id)
  }

  function addCourse(create: CourseCreate): Course {
    const id = crypto.randomUUID()
    const course: Course = {
      id,
      title: create.title,
      description: create.description,
      photoUrl: create.photoUrl,
      createdAt: Date.now(),
    }
    courses.value = [course, ...courses.value]
    saveCourses(courses.value)
    return course
  }
  function updateCourse(id: string, patch: Partial<CourseCreate>) {
    const idx = courses.value.findIndex((c) => c.id === id)
    if (idx === -1) return
    courses.value[idx] = { ...courses.value[idx], ...patch }
    saveCourses(courses.value)
  }
  function removeCourse(id: string) {
    courses.value = courses.value.filter((c) => c.id !== id)
    tutorials.value = tutorials.value.filter((t) => t.courseId !== id)
    qaList.value = qaList.value.filter((q) => q.courseId !== id)
    saveCourses(courses.value)
    saveTutorials(tutorials.value)
    saveQA(qaList.value)
  }

  function addTutorial(create: TutorialCreate): Tutorial {
    const id = crypto.randomUUID()
    const tutorial: Tutorial = {
      id,
      courseId: create.courseId,
      title: create.title,
      content: create.content,
      order: create.order,
      createdAt: Date.now(),
    }
    tutorials.value = [...tutorials.value, tutorial]
    saveTutorials(tutorials.value)
    return tutorial
  }
  function updateTutorial(id: string, patch: Partial<TutorialCreate>) {
    const idx = tutorials.value.findIndex((t) => t.id === id)
    if (idx === -1) return
    tutorials.value[idx] = { ...tutorials.value[idx], ...patch }
    saveTutorials(tutorials.value)
  }
  function removeTutorial(id: string) {
    tutorials.value = tutorials.value.filter((t) => t.id !== id)
    qaList.value = qaList.value.filter((q) => q.tutorialId !== id)
    saveTutorials(tutorials.value)
    saveQA(qaList.value)
  }

  function addQA(create: CourseQACreate): CourseQA {
    const id = crypto.randomUUID()
    const qa: CourseQA = {
      id,
      courseId: create.courseId,
      tutorialId: create.tutorialId,
      question: create.question,
      answer: create.answer,
      source: create.source,
      createdAt: Date.now(),
    }
    qaList.value = [qa, ...qaList.value]
    saveQA(qaList.value)
    return qa
  }
  function updateQA(id: string, patch: Partial<Pick<CourseQA, 'question' | 'answer'>>) {
    const idx = qaList.value.findIndex((q) => q.id === id)
    if (idx === -1) return
    qaList.value[idx] = { ...qaList.value[idx], ...patch }
    saveQA(qaList.value)
  }
  function removeQA(id: string) {
    qaList.value = qaList.value.filter((q) => q.id !== id)
    saveQA(qaList.value)
  }

  return {
    courses,
    tutorials,
    qaList,
    allCourses,
    getTutorialsByCourseId,
    getQAByCourseId,
    getQAByTutorialId,
    getCourseById,
    getTutorialById,
    getQAById,
    addCourse,
    updateCourse,
    removeCourse,
    addTutorial,
    updateTutorial,
    removeTutorial,
    addQA,
    updateQA,
    removeQA,
  }
})
