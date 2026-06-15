<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const glow = ref(null)
let mouseX = 0
let mouseY = 0
let animationId = null

// 跟随鼠标移动
function handleMouseMove(e) {
  mouseX = e.clientX
  mouseY = e.clientY
}

// 动画循环
function animate() {
  if (!glow.value) return

  // 使用 requestAnimationFrame 实现平滑跟随
  const currentX = parseFloat(glow.value.style.left) || 0
  const currentY = parseFloat(glow.value.style.top) || 0

  const speed = 0.15 // 平滑移动速度
  const newX = currentX + (mouseX - currentX) * speed
  const newY = currentY + (mouseY - currentY) * speed

  glow.value.style.left = `${newX}px`
  glow.value.style.top = `${newY}px`

  animationId = requestAnimationFrame(animate)
}

onMounted(() => {
  document.addEventListener('mousemove', handleMouseMove)
  animate()
})

onUnmounted(() => {
  document.removeEventListener('mousemove', handleMouseMove)
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
})
</script>

<template>
  <div
    ref="glow"
    class="mouse-glow"
    :style="{
      position: 'fixed',
      width: '300px',
      height: '300px',
      pointerEvents: 'none',
      zIndex: 2,
      transform: 'translate(-50%, -50%)',
      transition: 'none'
    }"
  />
</template>

<style scoped>
.mouse-glow {
  background: radial-gradient(
    circle at center,
    rgba(255, 215, 0, 0.15) 0%,
    rgba(255, 215, 0, 0.08) 20%,
    rgba(255, 215, 0, 0.04) 40%,
    rgba(255, 215, 0, 0.02) 60%,
    transparent 100%
  );
  filter: blur(20px);
  will-change: transform;
}
</style>