/**
 * 完成任务庆祝粒子 composable
 * 勾选任务完成时，在任务项位置产生 ✨🌟⭐ 粒子爆发效果
 */
export function useParticles() {
  const emojis = ['✨', '🌟', '⭐']

  /**
   * 在指定元素位置生成粒子爆发
   * @param {HTMLElement} el - 任务项元素
   */
  function burstParticles(el) {
    if (!el) return

    const rect = el.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    // 创建粒子容器
    const container = document.createElement('div')
    container.style.cssText = `
      position: fixed;
      left: 0;
      top: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 9999;
      overflow: hidden;
    `
    document.body.appendChild(container)

    // 生成 8~12 个粒子
    const count = 8 + Math.floor(Math.random() * 5)
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('span')
      const emoji = emojis[Math.floor(Math.random() * emojis.length)]
      const size = 0.8 + Math.random() * 0.6 // 0.8rem~1.4rem

      // 随机方向和距离
      const angle = Math.random() * Math.PI * 2
      const distance = 30 + Math.random() * 60 // 30~90px
      const dx = Math.cos(angle) * distance
      const dy = Math.sin(angle) * distance - 20 // 稍微偏上

      particle.textContent = emoji
      particle.style.cssText = `
        position: absolute;
        left: ${centerX}px;
        top: ${centerY}px;
        font-size: ${size}rem;
        transform: translate(-50%, -50%);
        transition: all 0.8s cubic-bezier(0.25, 0.8, 0.25, 1);
        opacity: 1;
      `
      container.appendChild(particle)

      // 触发动画（需要先渲染初始位置，再改变）
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          particle.style.left = `${centerX + dx}px`
          particle.style.top = `${centerY + dy}px`
          particle.style.opacity = '0'
          particle.style.transform = `translate(-50%, -50%) scale(${0.3 + Math.random() * 0.4})`
        })
      })
    }

    // 0.8s 后移除容器
    setTimeout(() => {
      if (container.parentNode) {
        container.parentNode.removeChild(container)
      }
    }, 900)
  }

  return { burstParticles }
}