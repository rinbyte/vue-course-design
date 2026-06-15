/**
 * 全局滚动渐显 composable
 * 核心改进：IntersectionObserver 作为全局单例，不随组件销毁重建
 * 页面切换时 observer 持续工作，不会丢失对 .scroll-animate 元素的观察
 */
import { onMounted } from 'vue'

// 全局单例（模块级，跨组件共享）
let globalObserver = null
const observed = new Set()
let mutationObserver = null

function ensureObserver() {
  if (typeof window === 'undefined') return
  if (globalObserver) return

  globalObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          // animation-fill-mode: forwards 保证动画结束后保持最终状态
          globalObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
  )

  // MutationObserver 监听 DOM，新增 .scroll-animate 时自动加入观察
  mutationObserver = new MutationObserver(() => {
    requestAnimationFrame(() => scheduleObserve())
  })
  mutationObserver.observe(document.body, { childList: true, subtree: true })
}

function scheduleObserve() {
  if (!globalObserver) return
  document.querySelectorAll('.scroll-animate').forEach((el) => {
    if (!observed.has(el)) {
      observed.add(el)
      globalObserver.observe(el)
    }
  })
}

export function useScrollObserver() {
  onMounted(() => {
    ensureObserver()
    // 延迟一点确保 DOM 完全渲染
    setTimeout(scheduleObserve, 50)
  })

  return {}
}