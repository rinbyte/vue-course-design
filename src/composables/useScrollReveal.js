// composables/useScrollReveal.js
// 滚动渐显动画 — 使用 IntersectionObserver
// 使用方法：在组件 onMounted 中调用 initScrollReveal() 即可
// 所有 .reveal-item 元素会自动获得滚动渐显效果

import { onMounted, onUnmounted } from 'vue'

export function useScrollReveal() {
  let observer = null

  function initScrollReveal() {
    if (typeof window === 'undefined') return

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            // 动画完成后停止观察该元素
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,   // 元素 10% 可见时触发
        rootMargin: '0px 0px -40px 0px', // 提前 40px 触发
      }
    )

    // 观察所有 .reveal-item
    document.querySelectorAll('.reveal-item').forEach((el) => {
      observer.observe(el)
    })
  }

  function cleanup() {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  onMounted(() => {
    // 延迟初始化，等待 DOM 完全渲染
    setTimeout(initScrollReveal, 100)
  })

  onUnmounted(cleanup)

  return { initScrollReveal }
}
