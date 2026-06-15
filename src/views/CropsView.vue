<script setup>
import { ref, computed } from 'vue'
import { crops } from '../data/crops.js'
import { useScrollObserver } from '../composables/useScrollObserver.js'
import { useFavorites } from '../composables/useFavorites.js'

useScrollObserver()
const { toggleFavorite, isFavorite, loadFavorites } = useFavorites()
loadFavorites()

const search = ref('')
const seasonFilter = ref('all')
const sortBy = ref('default')
const seasons = ['all', 'spring', 'summer', 'fall', 'winter']
const seasonLabels = { all: '全部', spring: '春季', summer: '夏季', fall: '秋季', winter: '冬季' }
const seasonColors = { spring: '#4a7c2e', summer: '#d4a017', fall: '#c0501e', winter: '#4682b4' }

const wikiBase = 'https://stardewvalleywiki.com/mediawiki/images/'
const cropHashes = {
  'Parsnip': 'd/db/Parsnip.png', 'Potato': 'c/c2/Potato.png',
  'Green Bean': '5/5c/Green_Bean.png', 'Strawberry': '6/6d/Strawberry.png',
  'Carrot': 'c/c3/Carrot.png', 'Cauliflower': 'a/aa/Cauliflower.png',
  'Garlic': 'c/cc/Garlic.png', 'Hops': '5/59/Hops.png',
  'Corn': 'f/f8/Corn.png', 'Tomato': '9/9d/Tomato.png',
  'Red Cabbage': '2/2d/Red_Cabbage.png', 'Melon': '1/19/Melon.png',
  'Blueberry': '9/9e/Blueberry.png', 'Hot Pepper': 'f/f1/Hot_Pepper.png',
  'Sunflower': '8/81/Sunflower.png', 'Wheat': 'e/e2/Wheat.png',
  'Pumpkin': '6/64/Pumpkin.png', 'Cranberries': '6/6e/Cranberries.png',
  'Grape': 'c/c2/Grape.png', 'Bok Choy': '4/40/Bok_Choy.png',
  'Eggplant': '8/8f/Eggplant.png', 'Sweet Gem Berry': '8/88/Sweet_Gem_Berry.png',
  'Ancient Fruit': '0/01/Ancient_Fruit.png', 'Amaranth': 'f/f6/Amaranth.png',
  'Poppy': '3/37/Poppy.png', 'Coffee Bean': '3/33/Coffee_Bean.png',
}

function cropImg(name) {
  const h = cropHashes[name] || cropHashes[name.replace(/ /g, '_')]
  return h ? wikiBase + h : null
}

const filteredCrops = computed(() => {
  let result = crops.filter(c => {
    const matchSeason = seasonFilter.value === 'all' || c.season === seasonFilter.value
    const matchSearch = !search.value || c.name.includes(search.value) || (c.en || '').toLowerCase().includes(search.value.toLowerCase())
    return matchSeason && matchSearch
  })
  if (sortBy.value === 'price-asc') result = [...result].sort((a, b) => a.sellBase - b.sellBase)
  else if (sortBy.value === 'price-desc') result = [...result].sort((a, b) => b.sellBase - a.sellBase)
  else if (sortBy.value === 'name') result = [...result].sort((a, b) => (a.name || '').localeCompare(b.name || '', 'zh-CN'))
  return result
})

const totalCrops = computed(() => crops.length)
const avgPrice = computed(() => {
  if (!crops.length) return 0
  return Math.round(crops.reduce((s, c) => s + c.sellBase, 0) / crops.length)
})
const maxPrice = computed(() => Math.max(...crops.map(c => c.sellBase)))
</script>

<template>
  <div class="crops-page">
    <div class="page-banner">
      <h1 class="page-title">作物图鉴</h1>
      <p class="page-sub">种植、收获、致富 — 全部作物详解</p>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-row scroll-animate">
      <div class="stat-chip"><span class="stat-num">{{ totalCrops }}</span><span class="stat-label">种作物</span></div>
      <div class="stat-chip"><span class="stat-num">{{ avgPrice }}g</span><span class="stat-label">平均售价</span></div>
      <div class="stat-chip"><span class="stat-num">{{ maxPrice }}g</span><span class="stat-label">最高售价</span></div>
    </div>

    <!-- 筛选栏 -->
    <div class="filter-bar scroll-animate">
      <input v-model="search" placeholder="搜索作物..." class="search-input" />
      <div class="season-btns">
        <button v-for="s in seasons" :key="s" :class="['season-btn', { active: seasonFilter === s }]" @click="seasonFilter = s">
          {{ seasonLabels[s] }}
        </button>
      </div>
      <select v-model="sortBy" class="sort-select">
        <option value="default">默认排序</option>
        <option value="price-desc">售价 ↓</option>
        <option value="price-asc">售价 ↑</option>
        <option value="name">名称排序</option>
      </select>
    </div>

    <!-- 作物卡片网格 -->
    <div class="crops-grid">
      <div v-for="c in filteredCrops" :key="c.name" class="crop-card scroll-animate">
        <button class="fav-btn" :class="{ active: isFavorite('crops', c.name) }" @click.stop="toggleFavorite('crops', c.name)">
          {{ isFavorite('crops', c.name) ? '♥' : '♡' }}
        </button>
        <div class="crop-img-wrap">
          <img v-if="cropImg(c.en || c.name)" :src="cropImg(c.en || c.name)" :alt="c.name" class="crop-img" />
          <span v-else class="crop-placeholder">🌱</span>
        </div>
        <div class="crop-info">
          <h3 class="crop-name">{{ c.name }}</h3>
          <span v-if="c.en" class="crop-en">{{ c.en }}</span>
          <div class="crop-meta">
            <span class="season-tag" :style="{ background: seasonColors[c.season] || '#888' }">{{ seasonLabels[c.season] || c.season }}</span>
            <span class="price-tag">{{ c.sellBase }}g</span>
          </div>
          <div class="crop-detail">
            <span v-if="c.days">生长 {{ c.days }} 天</span>
            <span v-if="c.trellis">架杆作物</span>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!filteredCrops.length" class="empty-state">
      <p>没有找到匹配的作物 🌱</p>
    </div>
  </div>
</template>

<style scoped>
.crops-page { max-width: 960px; margin: 0 auto; padding: 90px 20px 40px; }
.page-banner { text-align: center; margin-bottom: 30px; }
.page-title { font-family: var(--pixel-font); color: #ffd700; text-shadow: 2px 2px 4px #000; font-size: 2.2rem; }
.page-sub { color: #ffd700; font-weight: 600; text-shadow: 1px 1px 3px rgba(0,0,0,0.5); margin-top: 8px; }

.stats-row { display: flex; gap: 16px; justify-content: center; margin-bottom: 24px; flex-wrap: wrap; }
.stat-chip { background: rgba(255,255,255,0.12); border: 2px solid #8b4513; border-radius: 12px; padding: 10px 20px; text-align: center; }
.stat-num { display: block; font-family: var(--pixel-font); color: #ffd700; font-size: 1.3rem; }
.stat-label { font-size: 0.8rem; color: rgba(255,255,255,0.7); }

.filter-bar { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-bottom: 24px; padding: 12px 16px; background: rgba(139,69,19,0.15); border-radius: 12px; border: 1px solid rgba(139,69,19,0.3); }
.search-input { flex: 1; min-width: 160px; padding: 8px 14px; border: 2px solid #8b4513; border-radius: 8px; background: #fffef7; font-size: 0.95rem; }
.search-input:focus { outline: none; border-color: #4a7c2e; box-shadow: 0 0 6px rgba(74,124,46,0.3); }
.season-btns { display: flex; gap: 4px; }
.season-btn { padding: 6px 12px; border: 2px solid #8b4513; border-radius: 6px; background: #fffef7; color: #5a3e1b; font-size: 0.85rem; cursor: pointer; transition: all 0.2s; }
.season-btn.active { background: #4a7c2e; color: #ffd700; border-color: #4a7c2e; }
.sort-select { padding: 8px 10px; border: 2px solid #8b4513; border-radius: 8px; background: #fffef7; font-size: 0.85rem; }

.crops-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
.crop-card { position: relative; background: #fffef7; border: 3px solid #8b4513; border-radius: 14px; padding: 16px; text-align: center; transition: transform 0.3s, box-shadow 0.3s; }
.crop-card:hover { transform: translateY(-6px); box-shadow: 0 8px 20px rgba(139,69,19,0.3); }
.fav-btn { position: absolute; top: 8px; right: 8px; border: none; background: none; font-size: 1.2rem; cursor: pointer; color: #ccc; transition: color 0.3s, transform 0.3s; z-index: 2; padding: 4px; }
.fav-btn.active { color: #e74c3c; }
.fav-btn:hover { transform: scale(1.2); }
.crop-img-wrap { width: 64px; height: 64px; margin: 0 auto 10px; display: flex; align-items: center; justify-content: center; }
.crop-img { max-width: 100%; max-height: 100%; image-rendering: pixelated; }
.crop-placeholder { font-size: 2.5rem; }
.crop-name { font-family: var(--pixel-font); color: #5a3e1b; font-size: 1rem; margin-bottom: 2px; }
.crop-en { font-size: 0.75rem; color: #888; }
.crop-meta { display: flex; gap: 8px; justify-content: center; margin: 8px 0; align-items: center; }
.season-tag { color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; }
.price-tag { font-family: var(--pixel-font); color: #ffd700; font-size: 0.95rem; }
.crop-detail { font-size: 0.8rem; color: #666; display: flex; gap: 8px; justify-content: center; }

.empty-state { text-align: center; padding: 60px 20px; color: rgba(255,255,255,0.6); font-size: 1.1rem; }

@media (max-width: 600px) {
  .crops-grid { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
  .filter-bar { flex-direction: column; }
}
</style>
