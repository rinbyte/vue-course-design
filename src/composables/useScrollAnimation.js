import { ref, onMounted, onUnmounted } from 'vue'

/**
 * 滚动动画处理工具
 * 实现元素进入视口时的动画效果
 */
export function useScrollAnimation() {
  const observer = ref(null)
  const animatedElements = new Set()

  // 动画配置
  const animationConfig = {
    threshold: 0.1,
    rootMargin: '0px',
    animationClass: 'in-view',
    staggerDelay: 80, // 交错动画延迟
  }

  // 创建动画元素
  function createAnimatedElement(element, options = {}) {
    const {
      animationClass = 'fade-in-up',
      delay = 0,
      duration = 600,
      ease = 'cubic-bezier(0.4, 0, 0.2, 1)'
    } = options

    element.style.opacity = '0'
    element.style.transform = 'translateY(30px)'
    element.style.transition = `all ${duration}ms ${ease} ${delay}ms`

    return element
  }

  // 触发动画
  function triggerAnimation(element) {
    if (animatedElements.has(element)) return

    requestAnimationFrame(() => {
      element.classList.add(animationConfig.animationClass)
      element.style.opacity = '1'
      element.style.transform = 'translateY(0)'

      animatedElements.add(element)
    })
  }

  // 重置动画（用于元素重新进入视口）
  function resetAnimation(element) {
    if (!animatedElements.has(element)) return

    element.classList.remove(animationConfig.animationClass)
    element.style.opacity = '0'
    element.style.transform = 'translateY(30px)'

    animatedElements.delete(element)
  }

  // 处理元素进入视口
  function handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        triggerAnimation(entry.target)
      } else {
        // 可选：当元素离开视口时重置动画
        // resetAnimation(entry.target)
      }
    })
  }

  // 初始化观察器
  function initObserver() {
    if (observer.value) return

    // 使用节流优化性能
    let ticking = false
    const handleIntersectionThrottled = (entries) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleIntersection(entries)
          ticking = false
        })
        ticking = true
      }
    }

    observer.value = new IntersectionObserver(handleIntersectionThrottled, {
      threshold: animationConfig.threshold,
      rootMargin: animationConfig.rootMargin
    })
  }

  // 观察单个元素
  function observe(element, options = {}) {
    if (!observer.value) return

    const animatedEl = createAnimatedElement(element, options)
    observer.value.observe(animatedEl)

    return animatedEl
  }

  // 观察多个元素（带交错延迟）
  function observeWithStagger(selector, options = {}) {
    const elements = document.querySelectorAll(selector)

    elements.forEach((element, index) => {
      const staggerDelay = index * animationConfig.staggerDelay

      // 延迟观察，实现交错动画
      setTimeout(() => {
        if (!observer.value) return
        observe(element, { ...options, delay: staggerDelay })
      }, index * 50)
    })
  }

  // 取消观察
  function unobserve(element) {
    if (observer.value) {
      observer.value.unobserve(element)
    }
  }

  // 取消所有观察
  function disconnect() {
    if (observer.value) {
      observer.value.disconnect()
      observer.value = null
    }
    animatedElements.clear()
  }

  onMounted(() => {
    initObserver()

    // 默认观察所有带有 scroll-animate 类的元素
    observeWithStagger('.scroll-animate')
  })

  onUnmounted(() => {
    disconnect()
  })

  return {
    observe,
    observeWithStagger,
    unobserve,
    disconnect,
    triggerAnimation,
    resetAnimation,
    animatedElements
  }
}