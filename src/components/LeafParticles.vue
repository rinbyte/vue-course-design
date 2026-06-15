<template>
  <canvas
    ref="canvasRef"
    class="leaf-canvas"
  ></canvas>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)
let animationId = null
let leaves = []

const LEAF_COUNT = 15 // 10~20 个叶子粒子
const leafEmoji = ['🍃', '🍂', '🌿']

class Leaf {
  constructor(canvas) {
    this.canvas = canvas
    this.reset(true)
  }

  reset(initial = false) {
    this.x = Math.random() * this.canvas.width
    this.y = initial ? Math.random() * this.canvas.height : -20
    this.speed = 0.3 + Math.random() * 0.5 // 0.3~0.8px/frame
    this.size = 12 + Math.random() * 8
    this.opacity = 0.3 + Math.random() * 0.3 // 0.3~0.6
    this.emoji = leafEmoji[Math.floor(Math.random() * leafEmoji.length)]
    this.swayAmplitude = 20 + Math.random() * 30
    this.swaySpeed = 0.01 + Math.random() * 0.02
    this.swayOffset = Math.random() * Math.PI * 2
    this.rotation = Math.random() * Math.PI * 2
    this.rotationSpeed = 0.01 + Math.random() * 0.02
    this.time = 0
  }

  update() {
    this.y += this.speed
    this.time += this.swaySpeed
    this.x += Math.sin(this.time + this.swayOffset) * 0.5
    this.rotation += this.rotationSpeed

    if (this.y > this.canvas.height + 20) {
      this.reset()
    }
  }

  draw(ctx) {
    ctx.save()
    ctx.globalAlpha = this.opacity
    ctx.translate(this.x, this.y)
    ctx.rotate(this.rotation)
    ctx.font = `${this.size}px serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(this.emoji, 0, 0)
    ctx.restore()
  }
}

function animate() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')

  // 真正透明清除，不累积白色遮罩
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  leaves.forEach(leaf => {
    leaf.update()
    leaf.draw(ctx)
  })

  animationId = requestAnimationFrame(animate)
}

function resizeCanvas() {
  const canvas = canvasRef.value
  if (!canvas) return
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
}

onMounted(() => {
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas)

  const canvas = canvasRef.value
  leaves = Array.from({ length: LEAF_COUNT }, () => new Leaf(canvas))

  animate()
})

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId)
  window.removeEventListener('resize', resizeCanvas)
})
</script>

<style scoped>
.leaf-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
</style>