import { onMounted, onUnmounted } from 'vue'

/**
 * 价格数字滚动动画 composable
 * 使用 IntersectionObserver 监测元素，进入视口时从 0 滚动到目标值
 */
export function useCountUp() {
  let observer = null
  const animatedElements = new Set()

  // easeOutCubic 缓动
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3)
  }

  // 数字滚动动画
  function animateCountUp(el) {
    const target = parseInt(el.dataset.target, 10)
    if (isNaN(target)) return

    const duration = 800 // 0.8s
    const startTime = performance.now()

    function step(currentTime) {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = easeOutCubic(progress)
      const currentVal = Math.round(easedProgress * target)

      // 格式化数字显示
      const suffix = el.dataset.suffix || 'g'
      if (target >= 1000) {
        el.textContent = currentVal.toLocaleString() + suffix
      } else {
        el.textContent = currentVal + suffix
      }

      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedElements.has(entry.target)) {
            animatedElements.add(entry.target)
            animateCountUp(entry.target)
            // 动画完成后停止观察
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.3 }
    )
  })

  onUnmounted(() => {
    if (observer) {
      observer.disconnect()
    }
    animatedElements.clear()
  })

  /**
   * 在 onMounted 之后调用，扫描所有带 .count-up 的元素
   */
  function observeCountUpElements() {
    if (!observer) return
    const els = document.querySelectorAll('.count-up')
    els.forEach((el) => {
      if (!animatedElements.has(el)) {
        observer.observe(el)
      }
    })
  }

  return { observeCountUpElements }
}