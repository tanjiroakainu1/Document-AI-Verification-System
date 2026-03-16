<template>
  <div class="floating-candies" aria-hidden="true">
    <div
      v-for="(c, i) in particles"
      :key="i"
      class="particle"
      :class="c.shape"
      :style="{
        left: c.x + '%',
        top: c.y + '%',
        width: c.size + 'px',
        height: c.size + 'px',
        animationDelay: c.delay + 's',
        animationDuration: c.duration + 's',
        opacity: c.opacity,
      }"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Particle {
  x: number
  y: number
  shape: string
  size: number
  delay: number
  duration: number
  opacity: number
}

const particles = computed(() => {
  const list: Particle[] = []
  const shapes = ['particle-dot', 'particle-ring', 'particle-dot', 'particle-square', 'particle-ring', 'particle-dot']
  for (let i = 0; i < 36; i++) {
    list.push({
      x: Math.random() * 100,
      y: Math.random() * 100,
      shape: shapes[i % shapes.length],
      size: 6 + Math.random() * 10,
      delay: Math.random() * 6,
      duration: 12 + Math.random() * 10,
      opacity: 0.35 + Math.random() * 0.25,
    })
  }
  return list
})
</script>

<style scoped>
.floating-candies {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 20;
  overflow: hidden;
}

.particle {
  position: absolute;
  animation: particle-float ease-in-out infinite;
  will-change: transform;
}

.particle-dot {
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #fce7f3, #ec4899);
  box-shadow: 0 0 10px rgba(236, 72, 153, 0.25);
}

.particle-ring {
  border-radius: 50%;
  border: 2px solid rgba(233, 213, 255, 0.8);
  background: transparent;
  box-shadow: 0 0 8px rgba(233, 213, 255, 0.3);
}

.particle-square {
  border-radius: 4px;
  background: linear-gradient(135deg, rgba(251, 207, 232, 0.9), rgba(236, 72, 153, 0.4));
  box-shadow: 0 0 8px rgba(236, 72, 153, 0.2);
}

@keyframes particle-float {
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg) scale(1);
  }
  20% {
    transform: translate(4px, -6px) rotate(3deg) scale(1.02);
  }
  40% {
    transform: translate(-5px, -10px) rotate(-2deg) scale(0.98);
  }
  60% {
    transform: translate(6px, -6px) rotate(4deg) scale(1.01);
  }
  80% {
    transform: translate(-3px, -3px) rotate(-1deg) scale(1);
  }
}
</style>
