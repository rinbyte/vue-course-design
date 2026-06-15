<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvas = ref(null)
const animationId = ref(null)
const particles = ref([])

// 粒子类
class Particle {
  constructor(x, y, canvas) {
    this.x = x
    this.y = y
    this.canvas = canvas
    this.size = Math.random() * 6 + 2
    this.speedX = Math.random() * 6 - 3
    this.speedY = Math.random() * 6 - 3
    this.gravity = 0.1
    this.friction = 0.98
    this.opacity = 1
    this.color = this.getRandomColor()
    this.life = 100
  }

  getRandomColor() {
    const colors = [
      '#ff6b6b', // 红
      '#ffd93d', // 黄
      '#6bcf7f', // 绿
      '#4ecdc4', // 青
      '#95e1d3', // 浅青
      '#c7ceea', // 浅紫
      '#ff8b94', // 粉
      '#f38181'  // 玫红
    ]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  update() {
    // 应用速度
    this.x += this.speedX
    this.y += this.speedY

    // 应用重力
    this.speedY += this.gravity

    // 应用摩擦力
    this.speedX *= this.friction
    this.speedY *= this.friction

    // 减少生命值
    this.life -= 2
    this.opacity = this.life / 100

    // 返回是否还存活
    return this.life > 0
  }

  draw(ctx) {
    ctx.save()
    ctx.globalAlpha = this.opacity
    ctx.fillStyle = this.color

    // 绘制星形
    ctx.beginPath()
    const spikes = 5
    const outerRadius = this.size
    const innerRadius = this.size * 0.5

    for (let i = 0; i < spikes * 2; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius
      const angle = (i * Math.PI) / spikes
      const x = this.x + Math.cos(angle) * radius
      const y = this.y + Math.sin(angle) * radius

      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    }

    ctx.closePath()
    ctx.fill()

    ctx.restore()
  }
}

// 创建粒子爆发
function createBurst(x, y, count = 30) {
  const newParticles = []
  for (let i = 0; i < count; i++) {
    newParticles.push(new Particle(x, y, canvas.value))
  }
  particles.value.push(...newParticles)
}

// 动画循环
function animate() {
  if (!canvas.value) return

  const ctx = canvas.value.getContext('2d')

  // 真正透明清除，不累积白色遮罩
  ctx.clearRect(0, 0, canvas.value.width, canvas.value.height)

  // 更新和绘制所有粒子
  particles.value = particles.value.filter(particle => {
    const alive = particle.update()
    if (alive) {
      particle.draw(ctx)
    }
    return alive
  })

  animationId.value = requestAnimationFrame(animate)
}

// 调整画布大小
function resizeCanvas() {
  if (!canvas.value) return

  canvas.value.width = window.innerWidth
  canvas.value.height = window.innerHeight
}

// 在指定位置触发粒子效果
function triggerParticles(x, y) {
  createBurst(x, y, 30)
}

// 暴露方法给父组件
defineExpose({
  triggerParticles
})

onMounted(() => {
  resizeCanvas()
  animate()

  // 监听窗口大小变化
  window.addEventListener('resize', resizeCanvas)
})

onUnmounted(() => {
  if (animationId.value) {
    cancelAnimationFrame(animationId.value)
  }
  window.removeEventListener('resize', resizeCanvas)
})
</script>

<template>
  <canvas
    ref="canvas"
    class="todo-particles"
    :style="{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 10
    }"
  />
</template>