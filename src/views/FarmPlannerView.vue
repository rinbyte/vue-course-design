<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useScrollObserver } from '../composables/useScrollObserver.js'

useScrollObserver()
import { crops } from '../data/crops.js'

// 农场网格（10x15）
const gridSize = { rows: 10, cols: 15 }
const grid = ref([])

// 当前选中的作物
const selectedCrop = ref('草莓')
const selectedSeason = ref('spring')

// 初始化网格
function initGrid() {
  grid.value = Array(gridSize.rows).fill(null).map(() => 
    Array(gridSize.cols).fill(null)
  )
}

// 从 localStorage 加载
function loadGrid() {
  const saved = localStorage.getItem('farmGrid')
  if (saved) {
    try {
      grid.value = JSON.parse(saved)
    } catch (e) {
      initGrid()
    }
  } else {
    initGrid()
  }
}

// 保存到 localStorage
watch(grid, (newGrid) => {
  localStorage.setItem('farmGrid', JSON.stringify(newGrid))
}, { deep: true })

onMounted(loadGrid)

// 点击地块
function toggleCell(row, col) {
  if (grid.value[row][col] === selectedCrop.value) {
    grid.value[row][col] = null  // 再次点击清除
  } else {
    grid.value[row][col] = selectedCrop.value
  }
}

// 清空农场
function clearGrid() {
  if (confirm('确定要清空农场吗？')) {
    initGrid()
  }
}

// 统计作物数量
const cropStats = computed(() => {
  const stats = {}
  grid.value.forEach(row => {
    row.forEach(cell => {
      if (cell) {
        stats[cell] = (stats[cell] || 0) + 1
      }
    })
  })
  return stats
})

// 计算总收益
const totalProfit = computed(() => {
  let total = 0
  Object.entries(cropStats.value).forEach(([cropName, count]) => {
    const crop = crops.find(c => c.name === cropName)
    if (crop) {
      total += (crop.sellBase - crop.seedPrice) * count
    }
  })
  return total
})

// 按季节筛选作物
const filteredCrops = computed(() => {
  return crops.filter(c => c.season === selectedSeason.value)
})

// 季节标签
const seasonLabels = { spring: '春季', summer: '夏季', fall: '秋季' }
const seasonColors = { spring: '#6ab04c', summer: '#f39c12', fall: '#e67e22' }

// 作物表情符号
const cropEmojis = {
  '草莓': '🍓', '蓝莓': '🫐', '玉米': '🌽', '南瓜': '🎃',
  '马铃薯': '🥔', '番茄': '🍅', '茄子': '🍆', '胡萝卜': '🥕',
  '花椰菜': '🥦', '甜瓜': '🍈', '葡萄': '🍇', '辣椒': '🌶️',
  '向日葵': '🌻', '小麦': '🌾', '蔓越莓': '🫐'
}
</script>

<template>
  <div class="farm-planner">
    <div class="banner">
      <img
        src="https://stardewvalleywiki.com/mediawiki/images/thumb/a/a7/Farm.png/1200px-Farm.png"
        alt="Farm"
        class="banner-img"
      />
      <div class="banner-overlay">
        <h1>农场布局设计</h1>
        <p>规划你的农场种植</p>
      </div>
    </div>

    <div class="content">
      <div class="planner-layout">
        <!-- 左侧：工具面板 -->
        <div class="tool-panel">
          <!-- 季节选择 -->
          <div class="panel-section">
            <h3>选择季节</h3>
            <div class="season-btns">
              <button
                v-for="(label, key) in seasonLabels"
                :key="key"
                :class="['season-btn', { active: selectedSeason === key }]"
                :style="{ '--season-color': seasonColors[key] }"
                @click="selectedSeason = key"
              >{{ label }}</button>
            </div>
          </div>

          <!-- 作物选择 -->
          <div class="panel-section">
            <h3>选择作物</h3>
            <div class="crop-list">
              <button
                v-for="c in filteredCrops"
                :key="c.name"
                :class="['crop-btn', { active: selectedCrop === c.name }]"
                @click="selectedCrop = c.name"
              >
                <span class="crop-emoji">{{ cropEmojis[c.name] || '🌱' }}</span>
                <span class="crop-name">{{ c.name }}</span>
                <span class="crop-profit">+{{ c.sellBase - c.seedPrice }}g</span>
              </button>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="panel-section">
            <button class="clear-btn" @click="clearGrid">🗑️ 清空农场</button>
          </div>
        </div>

        <!-- 右侧：农场网格 -->
        <div class="farm-area">
          <div class="farm-grid">
            <div v-for="(row, ri) in grid" :key="ri" class="grid-row">
              <button
                v-for="(cell, ci) in row"
                :key="ci"
                :class="['grid-cell', { planted: cell }]"
                :style="{ background: cell ? seasonColors[crops.find(c => c.name === cell)?.season] : '#fff8e7' }"
                @click="toggleCell(ri, ci)"
              >
                <span v-if="cell" class="cell-crop">
                  {{ cropEmojis[cell] || '🌱' }}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 统计面板 -->
      <div class="stats-panel">
        <div class="stats-header">
          <h3>📊 农场统计</h3>
        </div>

        <div class="stats-content">
          <div class="stat-card scroll-animate">
            <span class="stat-label">总地块</span>
            <span class="stat-value">{{ gridSize.rows * gridSize.cols }}</span>
          </div>
          
          <div class="stat-card scroll-animate">
            <span class="stat-label">已种植</span>
            <span class="stat-value">{{ Object.values(cropStats).reduce((a, b) => a + b, 0) }}</span>
          </div>
          
          <div class="stat-card highlight">
            <span class="stat-label">预计收益</span>
            <span class="stat-value">{{ totalProfit.toLocaleString() }}g</span>
          </div>
        </div>

        <div v-if="Object.keys(cropStats).length > 0" class="crop-breakdown">
          <h4>作物分布</h4>
          <div class="breakdown-list">
            <div v-for="(count, cropName) in cropStats" :key="cropName" class="breakdown-item">
              <span class="crop-name">{{ cropEmojis[cropName] || '🌱' }} {{ cropName }}</span>
              <span class="crop-count">{{ count }} 块</span>
              <span class="crop-profit">
                +{{ ((crops.find(c => c.name === cropName)?.sellBase || 0) - 
                     (crops.find(c => c.name === cropName)?.seedPrice || 0)) * count }}g
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- 使用提示 -->
      <div class="tips">
        <h3>💡 使用提示</h3>
        <ul>
          <li>点击左侧作物选择要种植的类型</li>
          <li>点击右侧网格地块进行种植</li>
          <li>再次点击已种植的地块可以更换作物</li>
          <li>数据自动保存到浏览器，刷新不丢失</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.banner {
  width: 100vw;
  height: 200px;
  margin-left: calc(50% - 50vw);
  position: relative;
  overflow: hidden;
}

.banner-img {
  width: 100%; height: 100%;
  object-fit: cover;
  filter: brightness(0.4);
}

.banner-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.banner-overlay h1 {
  font-family: var(--body-font);
  color: #ffd700;
  text-shadow: 2px 2px 4px #000;
  letter-spacing: 6px;
  font-size: 2rem;
}

.banner-overlay p {
  color: #ffd700;
  margin-top: 10px;
  font-size: 1rem;
  font-weight: 600;
  text-shadow: 2px 2px 4px #000, 0 0 10px rgba(255,215,0,0.3);
}

.content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 20px 60px;
}

/* 布局 */
.planner-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
  margin-bottom: 32px;
}

/* 工具面板 */
.tool-panel {
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 16px;
  padding: 20px;
}

.panel-section {
  margin-bottom: 24px;
}

.panel-section:last-child {
  margin-bottom: 0;
}

.panel-section h3 {
  font-size: 0.95rem;
  color: #8b4513;
  margin-bottom: 12px;
  letter-spacing: 1px;
}

.season-btns {
  display: flex;
  gap: 8px;
}

.season-btn {
  flex: 1;
  padding: 10px 12px;
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 12px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  transition: all 0.3s;
}

.season-btn.active {
  background: var(--season-color);
  border-color: var(--season-color);
  color: #fff;
}

.crop-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 400px;
  overflow-y: auto;
}

.crop-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  background: #fff8e7;
  border: 2px solid #d5c4a1;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.crop-btn:hover {
  border-color: #8b4513;
}

.crop-btn.active {
  background: #4a7c2e;
  border-color: #4a7c2e;
  color: #fff;
}

.crop-emoji {
  font-size: 1.2rem;
}

.crop-name {
  flex: 1;
  font-size: 0.9rem;
  font-weight: 600;
}

.crop-profit {
  font-size: 0.8rem;
  color: #27ae60;
  font-weight: 700;
}

.crop-btn.active .crop-profit {
  color: #ffd700;
}

.clear-btn {
  width: 100%;
  padding: 12px;
  background: #e74c3c;
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.clear-btn:hover {
  background: #c0392b;
}

/* 农场网格 */
.farm-area {
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 16px;
  padding: 20px;
  overflow-x: auto;
}

.farm-grid {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.grid-row {
  display: flex;
  gap: 4px;
}

.grid-cell {
  width: 44px;
  height: 44px;
  border: 2px solid #d5c4a1;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
}

.grid-cell:hover {
  border-color: #8b4513;
  transform: scale(1.05);
}

.grid-cell.planted {
  border-color: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}

/* 统计面板 */
.stats-panel {
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 32px;
}

.stats-header h3 {
  font-family: var(--body-font);
  color: #8b4513;
  font-size: 1.2rem;
  margin-bottom: 20px;
  letter-spacing: 2px;
}

.stats-content {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: #fff8e7;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  padding: 16px;
  text-align: center;
}

.stat-card.highlight {
  background: linear-gradient(135deg, #fff8e7, #ffd70033);
  border-color: #ffd700;
}

.stat-label {
  display: block;
  font-size: 0.8rem;
  color: #888;
  margin-bottom: 8px;
}

.stat-value {
  display: block;
  font-size: 1.8rem;
  font-weight: 800;
  color: #1a1a1a;
}

.stat-card.highlight .stat-value {
  color: #ffd700;
}

.crop-breakdown h4 {
  font-size: 0.95rem;
  color: #8b4513;
  margin-bottom: 12px;
}

.breakdown-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.breakdown-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background: #fff8e7;
  border: 1px solid #d5c4a1;
  border-radius: 10px;
}

.breakdown-item .crop-name {
  flex: 1;
  font-size: 0.9rem;
  font-weight: 600;
}

.breakdown-item .crop-count {
  color: #666;
  font-size: 0.85rem;
}

.breakdown-item .crop-profit {
  color: #27ae60;
  font-weight: 700;
  font-size: 0.9rem;
}

/* 提示 */
.tips {
  background: rgba(74,124,46,0.05);
  border: 1px solid rgba(74,124,46,0.2);
  border-radius: 14px;
  padding: 20px;
}

.tips h3 {
  color: #4a7c2e;
  font-size: 1rem;
  margin-bottom: 12px;
}

.tips ul {
  margin: 0;
  padding-left: 20px;
}

.tips li {
  color: #666;
  font-size: 0.85rem;
  line-height: 1.8;
}

@media (max-width: 968px) {
  .planner-layout {
    grid-template-columns: 1fr;
  }
  
  .stats-content {
    grid-template-columns: 1fr;
  }
}
</style>
