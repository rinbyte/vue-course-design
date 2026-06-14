<script setup>
import { ref, computed, watch } from 'vue'
import { crops } from '../data/crops.js'
import { useScrollObserver } from '../composables/useScrollObserver.js'

useScrollObserver()

// 用户输入
const selectedCrop = ref(null)
const quantity = ref(1)
const quality = ref('normal')

// 品质倍率
const qualityMultiplier = {
  normal: 1.0,
  silver: 1.25,
  gold: 1.5,
  iridium: 2.0
}

const qualityLabels = {
  normal: '普通',
  silver: '银星',
  gold: '金星',
  iridium: '铱星'
}

// 计算结果
const result = computed(() => {
  if (!selectedCrop.value) return null
  
  const crop = crops.find(c => c.name === selectedCrop.value)
  if (!crop) return null
  
  const seedCost = crop.seedPrice * quantity.value
  const sellPrice = Math.round(crop.sellBase * qualityMultiplier[quality.value])
  const totalIncome = sellPrice * quantity.value
  const profit = totalIncome - seedCost
  const profitRate = seedCost > 0 ? ((profit / seedCost) * 100).toFixed(1) : '∞'
  
  return {
    crop,
    seedCost,
    sellPrice,
    totalIncome,
    profit,
    profitRate,
    quality: quality.value
  }
})

// 季节筛选
const selectedSeason = ref('all')
const seasonLabels = { all: '全部', spring: '春季', summer: '夏季', fall: '秋季' }

const filteredCrops = computed(() => {
  if (selectedSeason.value === 'all') return crops
  return crops.filter(c => c.season === selectedSeason.value)
})

// 自动选择第一个作物
watch(filteredCrops, (newCrops) => {
  if (newCrops.length > 0 && !selectedCrop.value) {
    selectedCrop.value = newCrops[0].name
  }
}, { immediate: true })
</script>

<template>
  <div class="profit-calc">
    <div class="banner">
      <img
        src="https://stardewvalleywiki.com/mediawiki/images/thumb/a/a7/Farm.png/1200px-Farm.png"
        alt="Farm"
        class="banner-img"
      />
      <div class="banner-overlay">
        <h1>农场收益分析</h1>
        <p>计算你的种植利润</p>
      </div>
    </div>

    <div class="content">
      <!-- 季节筛选 -->
      <div class="season-filter">
        <button
          v-for="(label, key) in seasonLabels"
          :key="key"
          :class="['season-btn', { active: selectedSeason === key }]"
          @click="selectedSeason = key"
        >{{ label }}</button>
      </div>

      <!-- 输入表单 -->
      <div class="calc-form">
        <div class="form-group">
          <label>选择农作物</label>
          <select v-model="selectedCrop" class="form-select">
            <option v-for="c in filteredCrops" :key="c.name" :value="c.name">
              {{ c.name }} ({{ seasonLabels[c.season] }}) - 种子 {{ c.seedPrice }}g
            </option>
          </select>
        </div>

        <div class="form-group">
          <label>种植数量</label>
          <input
            v-model.number="quantity"
            type="number"
            min="1"
            max="9999"
            class="form-input"
          />
        </div>

        <div class="form-group">
          <label>品质</label>
          <select v-model="quality" class="form-select">
            <option v-for="(label, key) in qualityLabels" :key="key" :value="key">
              {{ label }} (×{{ qualityMultiplier[key] }})
            </option>
          </select>
        </div>
      </div>

      <!-- 结果展示 -->
      <div v-if="result" class="result-card scroll-animate">
        <h2 class="result-title">💰 收益计算结果</h2>
        
        <div class="result-header">
          <div class="crop-info">
            <span class="crop-name">{{ result.crop.name }}</span>
            <span class="crop-season">{{ seasonLabels[result.crop.season] }}</span>
            <span class="crop-days">生长 {{ result.crop.days }} 天</span>
          </div>
        </div>

        <div class="result-grid">
          <div class="result-item cost">
            <span class="label">种子成本</span>
            <span class="value">{{ result.seedCost.toLocaleString() }}g</span>
          </div>
          
          <div class="result-item income">
            <span class="label">总收入</span>
            <span class="value">{{ result.totalIncome.toLocaleString() }}g</span>
          </div>
          
          <div class="result-item" :class="{ profit: result.profit > 0, loss: result.profit < 0 }">
            <span class="label">净利润</span>
            <span class="value">{{ result.profit >= 0 ? '+' : '' }}{{ result.profit.toLocaleString() }}g</span>
          </div>
          
          <div class="result-item rate">
            <span class="label">利润率</span>
            <span class="value">{{ result.profitRate }}%</span>
          </div>
        </div>

        <div class="detail-info">
          <p>单价：{{ result.sellPrice }}g × {{ quantity }} 株</p>
          <p>品质：{{ qualityLabels[result.quality] }}</p>
        </div>
      </div>

      <!-- 提示 -->
      <div class="tips scroll-animate">
        <h3>💡 提示</h3>
        <ul>
          <li>品质越高，售价倍率越高（银星×1.25、金星×1.5、铱星×2.0）</li>
          <li>选择合适的季节种植，可获得最大收益</li>
          <li>部分作物可多次收获，实际收益会更高</li>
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
  max-width: 800px;
  margin: 0 auto;
  padding: 30px 20px 60px;
}

/* 季节筛选 */
.season-filter {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  justify-content: center;
}

.season-btn {
  padding: 10px 24px;
  border: 2px solid #d5c4a1;
  background: #fff;
  color: #666;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 600;
}

.season-btn:hover,
.season-btn.active {
  background: #4a7c2e;
  border-color: #4a7c2e;
  color: #fff;
}

/* 表单 */
.calc-form {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 32px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #8b4513;
  letter-spacing: 1px;
}

.form-select,
.form-input {
  padding: 12px 16px;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  font-size: 0.95rem;
  outline: none;
  background: #fffef7;
  transition: border-color 0.3s;
}

.form-select:focus,
.form-input:focus {
  border-color: #8b4513;
}

/* 结果卡片 */
.result-card {
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 32px;
}

.result-title {
  font-family: var(--body-font);
  color: #4a7c2e;
  font-size: 1.3rem;
  margin-bottom: 20px;
  letter-spacing: 2px;
}

.result-header {
  padding-bottom: 16px;
  margin-bottom: 16px;
  border-bottom: 2px dashed #d5c4a1;
}

.crop-info {
  display: flex;
  gap: 12px;
  align-items: center;
}

.crop-name {
  font-size: 1.2rem;
  font-weight: 700;
  color: #1a1a1a;
}

.crop-season {
  background: rgba(74,124,46,0.1);
  color: #4a7c2e;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
}

.crop-days {
  color: #888;
  font-size: 0.85rem;
}

.result-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}

.result-item {
  background: #fff8e7;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  padding: 16px;
  text-align: center;
}

.result-item .label {
  display: block;
  font-size: 0.8rem;
  color: #888;
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.result-item .value {
  display: block;
  font-size: 1.5rem;
  font-weight: 800;
  color: #1a1a1a;
}

.result-item.cost .value {
  color: #e74c3c;
}

.result-item.income .value {
  color: #4a7c2e;
}

.result-item.profit .value {
  color: #27ae60;
}

.result-item.loss .value {
  color: #e74c3c;
}

.result-item.rate {
  background: linear-gradient(135deg, #fff8e7, #ffd70033);
}

.result-item.rate .value {
  color: #ffd700;
  font-size: 1.8rem;
}

.detail-info {
  padding-top: 16px;
  border-top: 1px dashed #d5c4a1;
}

.detail-info p {
  color: #666;
  font-size: 0.85rem;
  margin: 4px 0;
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

@media (max-width: 640px) {
  .calc-form {
    grid-template-columns: 1fr;
  }
  
  .result-grid {
    grid-template-columns: 1fr;
  }
}
</style>
