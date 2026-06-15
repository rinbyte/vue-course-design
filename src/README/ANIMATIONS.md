# 动效使用指南

## 🎨 概述

本指南介绍了星露谷物语网站中使用的各种动画效果和性能优化技术。

## 🍃 飘落树叶动画

### 组件位置
- 文件：`src/components/LeafParticles.vue`

### 功能
- 页面背景飘落的树叶粒子效果
- 使用Canvas绘制，性能优化
- 支持不同类型的树叶（🍃 🍂 🌿）

### 使用方法
```vue
<template>
  <LeafParticles />
</template>

<script setup>
import LeafParticles from '@/components/LeafParticles.vue'
</script>
```

### 自定义配置
```js
// 在组件中修改常量
const LEAF_COUNT = 20 // 控制树叶数量
const leafEmoji = ['🍃', '🍂', '🌿'] // 自定义树叶类型
```

## 🌊 滚动渐显动画

### 组件位置
- 文件：`src/composables/useScrollAnimation.js`
- 样式：`src/styles/animations.css`

### 功能
- 元素进入视口时自动触发渐显动画
- 支持交错延迟效果
- 性能优化的IntersectionObserver

### 使用方法
```vue
<template>
  <div class="scroll-animate">
    <!-- 内容 -->
  </div>
</template>

<script setup>
import { useScrollAnimation } from '@/composables/useScrollAnimation.js'

// 自动初始化
useScrollAnimation()
</script>
```

### 高级配置
```js
// 单独观察特定元素
const { observe } = useScrollAnimation()

onMounted(() => {
  const element = document.querySelector('.my-element')
  observe(element, {
    animationClass: 'fade-in-up',
    delay: 200,
    duration: 800
  })
})
```

## 🖱️ 鼠标光晕效果

### 组件位置
- 文件：`src/components/MouseGlow.vue`

### 功能
- 跟随鼠标移动的径向渐变光晕
- 平滑的动画过渡
- 不影响鼠标事件

### 使用方法
```vue
<template>
  <MouseGlow />
</template>

<script setup>
import MouseGlow from '@/components/MouseGlow.vue'
</script>
```

## 🎉 任务完成粒子效果

### 组件位置
- 文件：`src/components/TodoParticles.vue`

### 功能
- 任务完成时的彩色粒子爆发效果
- 支持自定义位置和粒子数量
- 自动清理已完成粒子

### 使用方法
```vue
<template>
  <TodoParticles ref="particles" />
</template>

<script setup>
import { ref } from 'vue'
import TodoParticles from '@/components/TodoParticles.vue'

const particles = ref()

// 触发粒子效果
function triggerParticles(x, y) {
  particles.value?.triggerParticles(x, y)
}
</script>
```

## 📊 性能监控

### 组件位置
- 文件：`src/composables/usePerformance.js`

### 功能
- 监控FPS和内存使用情况
- 提供性能优化建议
- 可开关的监控机制

### 使用方法
```js
import { usePerformance } from '@/composables/usePerformance.js'

const { fps, memoryUsage, startMonitoring, checkPerformanceStatus } = usePerformance()

// 开始监控
startMonitoring()

// 检查性能状态
const status = checkPerformanceStatus()
console.log('FPS:', status.fps)
console.log('Memory:', status.memory)
```

## 🎨 CSS动画类

### 基础动画类

```css
/* 悬浮效果 */
.hover-lift {
  transition: transform 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-4px);
}

/* 淡入效果 */
.fade-in {
  animation: fadeIn 0.6s ease forwards;
}

/* 缩放效果 */
.scale-in {
  animation: scaleIn 0.6s ease forwards;
}
```

### 交错动画

```html
<!-- 自动应用交错延迟 -->
<div class="scroll-animate">元素 1</div>
<div class="scroll-animate">元素 2</div>
<div class="scroll-animate">元素 3</div>
```

## ⚡ 性能优化建议

### 1. 减少重绘和回流
- 使用 `transform` 和 `opacity` 进行动画
- 避免使用 `width`、`height`、`margin` 等
- 使用 `will-change` 提示浏览器

```css
.gpu-accelerated {
  transform: translateZ(0);
  will-change: transform;
}
```

### 2. 使用节流和防抖
- 监听滚动事件时使用节流
- 避免频繁的DOM操作

```js
// 使用 requestAnimationFrame 节流
function handleScroll() {
  if (!ticking) {
    requestAnimationFrame(() => {
      // 处理滚动
      ticking = false
    })
    ticking = true
  }
}
```

### 3. 懒加载动画
- 只在元素进入视口时才执行动画
- 使用 IntersectionObserver

### 4. 减少动画元素数量
- 控制同时活动的粒子数量
- 在性能较差的设备上减少动画复杂度

## 🚀 自定义动画

### 添加新的CSS动画
```css
/* 在 animations.css 中添加新的keyframes */
@keyframes customAnimation {
  0% { transform: scale(0); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

.custom-animate {
  animation: customAnimation 0.5s ease forwards;
}
```

### 自定义粒子效果
```vue
<template>
  <canvas ref="canvas" />
</template>

<script setup>
// 创建自定义粒子类
class CustomParticle {
  constructor(x, y) {
    this.x = x
    this.y = y
    // ...自定义属性
  }
  
  update() {
    // 更新逻辑
  }
  
  draw(ctx) {
    // 绘制逻辑
  }
}
</script>
```

## 🔧 浏览器兼容性

- 现代浏览器完全支持
- iOS Safari 12.0+
- Chrome 60+
- Firefox 55+
- Edge 79+

## 📝 注意事项

1. **性能考虑**：在低端设备上可能需要减少动画复杂度
2. **用户偏好**：尊重 `prefers-reduced-motion` 设置
3. **内存管理**：及时清理不再需要的动画
4. **测试**：在不同设备和浏览器上测试动画效果

## 🤝 贡献

如果你有改进建议或发现了问题，请提交 issue 或 PR。