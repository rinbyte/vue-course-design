import { ref, onMounted, onUnmounted } from 'vue'

/**
 * 性能监控工具
 * 监控FPS和内存使用情况
 */
export function usePerformance() {
  const fps = ref(0)
  const memoryUsage = ref(null)
  const isMonitoring = ref(false)
  let frameCount = 0
  let lastTime = performance.now()
  let animationId = null
  let monitoringInterval = null

  // 计算FPS
  function calculateFPS() {
    frameCount++
    const currentTime = performance.now()

    if (currentTime >= lastTime + 1000) {
      fps.value = Math.round((frameCount * 1000) / (currentTime - lastTime))
      frameCount = 0
      lastTime = currentTime
    }
  }

  // 更新内存使用情况（如果浏览器支持）
  function updateMemoryUsage() {
    if (performance.memory) {
      memoryUsage.value = {
        used: Math.round(performance.memory.usedJSHeapSize / 1048576), // MB
        total: Math.round(performance.memory.totalJSHeapSize / 1048576), // MB
        limit: Math.round(performance.memory.jsHeapSizeLimit / 1048576) // MB
      }
    }
  }

  // 开始监控
  function startMonitoring() {
    if (isMonitoring.value) return

    isMonitoring.value = true

    // FPS监控
    function animate() {
      calculateFPS()
      animationId = requestAnimationFrame(animate)
    }
    animate()

    // 内存监控（每秒一次）
    monitoringInterval = setInterval(updateMemoryUsage, 1000)
  }

  // 停止监控
  function stopMonitoring() {
    if (!isMonitoring.value) return

    isMonitoring.value = false

    if (animationId) {
      cancelAnimationFrame(animationId)
      animationId = null
    }

    if (monitoringInterval) {
      clearInterval(monitoringInterval)
      monitoringInterval = null
    }
  }

  // 检查性能状态
  function checkPerformanceStatus() {
    const status = {
      fps: fps.value,
      memory: memoryUsage.value,
      isGood: fps.value >= 50 && (!memoryUsage.value || memoryUsage.value.used < 100),
      warning: fps.value < 50 && fps.value >= 30,
      critical: fps.value < 30
    }

    if (status.critical) {
      console.warn('Performance critical: FPS is too low', fps.value)
    } else if (status.warning) {
      console.warn('Performance warning: FPS is below optimal', fps.value)
    }

    return status
  }

  // 性能优化建议
  function getOptimizationTips() {
    const tips = []

    if (fps.value < 30) {
      tips.push('考虑减少动画元素数量')
      tips.push('启用硬件加速')
      tips.push('简化DOM结构')
    }

    if (memoryUsage.value && memoryUsage.value.used > 100) {
      tips.push('内存使用过高，考虑清理缓存')
      tips.push('避免内存泄漏')
    }

    return tips
  }

  onMounted(() => {
    // 默认不自动启动监控，需要时手动调用 startMonitoring()
  })

  onUnmounted(() => {
    stopMonitoring()
  })

  return {
    fps,
    memoryUsage,
    isMonitoring,
    startMonitoring,
    stopMonitoring,
    checkPerformanceStatus,
    getOptimizationTips
  }
}