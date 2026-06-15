<script setup>
import { ref, computed } from 'vue'
import { fish } from '../data/fish.js'
import { useScrollObserver } from '../composables/useScrollObserver.js'
import { useFavorites } from '../composables/useFavorites.js'

useScrollObserver()
const { toggleFavorite, isFavorite, loadFavorites } = useFavorites()
loadFavorites()

const search = ref('')
const seasonFilter = ref('all')
const locationFilter = ref('all')
const sortBy = ref('default')

const seasons = ['all', 'spring', 'summer', 'fall', 'winter']
const seasonLabels = { all: '全部', spring: '春季', summer: '夏季', fall: '秋季', winter: '冬季' }
const seasonColors = { spring: '#4a7c2e', summer: '#d4a017', fall: '#c0501e', winter: '#4682b4' }
const locationOptions = ['all', '海洋', '河流', '湖泊', '矿井', '突变虫穴', '秘密森林', '巫婆沼泽', '沙漠', '姜岛', '下水道']

function difficultyLabel(d) {
  if (d >= 90) return '传说'
  if (d >= 70) return '困难'
  if (d >= 40) return '中等'
  return '简单'
}

function difficultyColor(d) {
  if (d >= 90) return '#9b59b6'
  if (d >= 70) return '#e74c3c'
  if (d >= 40) return '#f39c12'
  return '#27ae60'
}

const filteredFish = computed(() => {
  let result = fish.filter(f => {
    const matchSeason = seasonFilter.value === 'all' || f.season === 'all' || f.season === seasonFilter.value
    const matchLoc = locationFilter.value === 'all' || f.location.includes(locationFilter.value)
    const matchSearch = !search.value || f.name.includes(search.value) || (f.en || '').toLowerCase().includes(search.value.toLowerCase())
    return matchSeason && matchLoc && matchSearch
  })
  if (sortBy.value === 'price-asc') result = [...result].sort((a, b) => a.sellPrice - b.sellPrice)
  else if (sortBy.value === 'price-desc') result = [...result].sort((a, b) => b.sellPrice - a.sellPrice)
  else if (sortBy.value === 'name') result = [...result].sort((a, b) => (a.name || '').localeCompare(b.name || '', 'zh-CN'))
  return result
})
</script>

<template>
  <div class="fish-page">
    <div class="page-banner">
      <h1 class="page-title">鱼类图鉴</h1>
      <p class="page-sub">钓遍鹈鹕镇每一条鱼</p>
    </div>

    <div class="filter-bar scroll-animate">
      <input v-model="search" placeholder="搜索鱼类..." class="search-input" />
      <div class="filter-group">
        <select v-model="seasonFilter" class="filter-select">
          <option v-for="s in seasons" :key="s" :value="s">{{ seasonLabels[s] }}</option>
        </select>
        <select v-model="locationFilter" class="filter-select">
          <option v-for="l in locationOptions" :key="l" :value="l">{{ l === 'all' ? '全部地点' : l }}</option>
        </select>
        <select v-model="sortBy" class="filter-select">
          <option value="default">默认排序</option>
          <option value="price-desc">售价 ↓</option>
          <option value="price-asc">售价 ↑</option>
          <option value="name">名称</option>
        </select>
      </div>
    </div>

    <div class="fish-grid">
      <div v-for="f in filteredFish" :key="f.name" class="fish-card scroll-animate">
        <button class="fav-btn" :class="{ active: isFavorite('fish', f.name) }" @click.stop="toggleFavorite('fish', f.name)">
          {{ isFavorite('fish', f.name) ? '♥' : '♡' }}
        </button>
        <div class="fish-img-wrap">
          <img v-if="f.image" :src="f.image" :alt="f.name" class="fish-img" @error="e => { e.target.classList.add('img-error'); e.target.closest('.fish-img-wrap').querySelector('.fish-emoji-fallback').style.display='inline' }" />
          <span v-if="f.image" class="fish-emoji-fallback" style="display:none">🐟</span>
          <span v-if="!f.image" class="fish-emoji">🐟</span>
        </div>
        <h3 class="fish-name">{{ f.name }}</h3>
        <span v-if="f.en" class="fish-en">{{ f.en }}</span>
        <div class="fish-meta">
          <span class="season-tag" :style="{ background: seasonColors[f.season] || '#888' }">{{ seasonLabels[f.season] || f.season }}</span>
          <span class="difficulty-tag" :style="{ background: difficultyColor(f.difficulty) }">{{ difficultyLabel(f.difficulty) }}</span>
        </div>
        <div class="fish-detail">
          <span>📍 {{ f.location }}</span>
          <span>🕐 {{ f.time }}</span>
          <span class="fish-price">{{ f.sellPrice }}g</span>
        </div>
      </div>
    </div>

    <div v-if="!filteredFish.length" class="empty-state">
      <p>没有找到匹配的鱼 🐟</p>
    </div>
  </div>
</template>

<style scoped>
.fish-page { max-width: 960px; margin: 0 auto; padding: 90px 20px 40px; }
.page-banner { text-align: center; margin-bottom: 30px; }
.page-title { font-family: var(--pixel-font); color: #ffd700; text-shadow: 2px 2px 4px #000; font-size: 2.2rem; }
.page-sub { color: #ffd700; font-weight: 600; text-shadow: 1px 1px 3px rgba(0,0,0,0.5); margin-top: 8px; }

.filter-bar { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-bottom: 24px; padding: 12px 16px; background: rgba(139,69,19,0.15); border-radius: 12px; border: 1px solid rgba(139,69,19,0.3); }
.search-input { flex: 1; min-width: 160px; padding: 8px 14px; border: 2px solid #8b4513; border-radius: 8px; background: #fffef7; font-size: 0.95rem; }
.search-input:focus { outline: none; border-color: #4a7c2e; }
.filter-group { display: flex; gap: 8px; flex-wrap: wrap; }
.filter-select { padding: 8px 10px; border: 2px solid #8b4513; border-radius: 8px; background: #fffef7; font-size: 0.85rem; }

.fish-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
.fish-card { position: relative; background: #fffef7; border: 3px solid #8b4513; border-radius: 14px; padding: 16px; text-align: center; transition: transform 0.3s, box-shadow 0.3s; }
.fish-card:hover { transform: translateY(-6px); box-shadow: 0 8px 20px rgba(139,69,19,0.3); }
.fav-btn { position: absolute; top: 8px; right: 8px; background: none; border: none; font-size: 1.2rem; cursor: pointer; color: #ccc; }
.fav-btn.active { color: #e74c3c; }
.fish-img-wrap { width: 64px; height: 64px; margin: 0 auto 10px; display: flex; align-items: center; justify-content: center; position: relative; }
.fish-img { max-width: 100%; max-height: 100%; image-rendering: pixelated; }
.fish-emoji { font-size: 2.5rem; }
.fish-emoji-fallback { font-size: 2.5rem; }
.fish-name { font-family: var(--pixel-font); color: #5a3e1b; font-size: 1rem; margin-bottom: 2px; }
.fish-en { font-size: 0.75rem; color: #888; }
.fish-meta { display: flex; gap: 6px; justify-content: center; margin: 8px 0; }
.season-tag, .difficulty-tag { color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; }
.fish-detail { font-size: 0.8rem; color: #666; display: flex; flex-direction: column; gap: 2px; }
.fish-price { font-family: var(--pixel-font); color: #ffd700; font-size: 0.95rem; }

.empty-state { text-align: center; padding: 60px 20px; color: rgba(255,255,255,0.6); }

@media (max-width: 600px) {
  .fish-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }
  .filter-bar { flex-direction: column; }
}
</style>
