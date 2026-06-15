import { ref, onMounted, onUnmounted } from 'vue'

/**
 * 图片加载处理工具
 * 提供图片加载状态管理、错误处理和备用图片
 */
export function useImageLoader() {
  const loadingImages = new Map()
  const errorImages = new Set()

  /**
   * 获取图片URL，处理缺失图片的情况
   * @param {string} baseName - 图片基础名称
   * @param {Object} hashMap - 图片哈希映射
   * @param {string} fallbackEmoji - 备用emoji
   * @returns {string} 图片URL
   */
  function getImageUrl(baseName, hashMap, fallbackEmoji = '❓') {
    // 如果已经加载失败，返回备用图片
    if (errorImages.has(baseName)) {
      return fallbackEmoji
    }

    // 查找哈希映射
    const imageUrl = hashMap[baseName]

    if (imageUrl) {
      // 如果URL存在，尝试加载
      return imageUrl
    } else {
      // 如果URL不存在，标记为错误并返回备用
      errorImages.add(baseName)
      return fallbackEmoji
    }
  }

  /**
   * 预加载图片
   * @param {string} url - 图片URL
   * @returns {Promise<void>}
   */
  function preloadImage(url) {
    if (loadingImages.has(url)) {
      return loadingImages.get(url)
    }

    const promise = new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => {
        loadingImages.delete(url)
        resolve()
      }
      img.onerror = () => {
        loadingImages.delete(url)
        errorImages.add(url)
        reject(new Error(`Failed to load image: ${url}`))
      }
      img.src = url
    })

    loadingImages.set(url, promise)
    return promise
  }

  /**
   * 批量预加载图片
   * @param {Array} images - 图片URL数组
   */
  async function preloadImages(images) {
    const promises = images.map(url => preloadImage(url).catch(() => {}))
    await Promise.allSettled(promises)
  }

  /**
   * 检查图片是否存在
   * @param {string} url - 图片URL
   * @returns {Promise<boolean>}
   */
  function checkImageExists(url) {
    return new Promise((resolve) => {
      const img = new Image()
      img.onload = () => resolve(true)
      img.onerror = () => resolve(false)
      img.src = url
    })
  }

  onUnmounted(() => {
    // 清理内存
    loadingImages.clear()
    errorImages.clear()
  })

  return {
    getImageUrl,
    preloadImage,
    preloadImages,
    checkImageExists,
    loadingImages,
    errorImages
  }
}