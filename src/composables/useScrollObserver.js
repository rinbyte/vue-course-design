/**
 * 全局滚动渐显 composable
 * 替代 useScrollReveal.js：持续观察 .scroll-animate 元素，添加 .in-view class 触发动画
 * 页面切换时不会丢失观察器（observer 持续存在）
 */
import { onMounted, onUnmounted } from 'vue'

export function useScrollObserver() {
  let observer = null
  const observed = new Set()

  function init() {
    if (typeof window === 'undefined') return

    // 懒加载已存在的 .scroll-animate 元素
    scheduleObserve()
  }

  // 使用 MutationObserver 监听 DOM 变化，新增 .scroll-animate 元素时自动加入观察
  let mutationObserver = null

  function initMutationObserver() {
    if (typeof window === 'undefined') return

    mutationObserver = new MutationObserver(() => {
      // 每次 DOM 变化后，检查未观察的 .scroll-animate 元素
      scheduleObserve()
    })

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    })
  }

  function scheduleObserve() {
    if (!observer) return
    // 延迟执行，等待 DOM 完全渲染
    requestAnimationFrame(() => {
      document.querySelectorAll('.scroll-animate').forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el)
          observer.observe(el)
        }
      })
    })
  }

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            // 不停止观察，持续监听（页面返回时不会再触发动画，因为 animation-fill-mode: forwards）
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    )

    init()
    initMutationObserver()
  })

  onUnmounted(() => {
    if (observer) {
      observer.disconnect()
      observer = null
    }
    if (mutationObserver) {
      mutationObserver.disconnect()
      mutationObserver = null
    }
    observed.clear()
  })

  return {}
}