<script setup>
import { ref, computed } from 'vue'
import { minerals } from '../data/minerals.js'
import { useScrollObserver } from '../composables/useScrollObserver.js'
import { useFavorites } from '../composables/useFavorites.js'

useScrollObserver()
const { toggleFavorite, isFavorite, loadFavorites } = useFavorites()
loadFavorites()

const search = ref('')
const sortBy = ref('default')

const typeColors = { ore: '#8b4513', bar: '#d4a017', gem: '#9b59b6', other: '#5a3e1b' }
const typeLabels = { ore: '矿石', bar: '锭', gem: '宝石', other: '其他' }

const filteredMinerals = computed(() => {
  let result = minerals.filter(m =>
    !search.value || m.name.includes(search.value) || (m.en || '').toLowerCase().includes(search.value.toLowerCase())
  )
  if (sortBy.value === 'price-asc') result = [...result].sort((a, b) => a.sellPrice - b.sellPrice)
  else if (sortBy.value === 'price-desc') result = [...result].sort((a, b) => b.sellPrice - a.sellPrice)
  else if (sortBy.value === 'name') result = [...result].sort((a, b) => (a.name || '').localeCompare(b.name || '', 'zh-CN'))
  return result
})
</script>

<template>
  <div class="minerals-page">
    <div class="page-banner">
      <h1 class="page-title">矿物图鉴</h1>
      <p class="page-sub">深井探宝，矿脉寻珍</p>
    </div>

    <div class="filter-bar scroll-animate">
      <input v-model="search" placeholder="搜索矿物..." class="search-input" />
      <select v-model="sortBy" class="filter-select">
        <option value="default">默认排序</option>
        <option value="price-desc">售价 ↓</option>
        <option value="price-asc">售价 ↑</option>
        <option value="name">名称</option>
      </select>
    </div>

    <div class="minerals-grid">
      <div v-for="m in filteredMinerals" :key="m.name" class="mineral-card scroll-animate">
        <button class="fav-btn" :class="{ active: isFavorite('minerals', m.name) }" @click.stop="toggleFavorite('minerals', m.name)">
          {{ isFavorite('minerals', m.name) ? '♥' : '♡' }}
        </button>
        <div class="mineral-img-wrap">
          <img v-if="m.image" :src="m.image" :alt="m.name" class="mineral-img" @error="e => { e.target.classList.add('img-error'); e.target.closest('.mineral-img-wrap').querySelector('.mineral-emoji-fallback').style.display='inline' }" />
          <span v-if="m.image" class="mineral-emoji-fallback" style="display:none">💎</span>
          <span v-if="!m.image" class="mineral-emoji">💎</span>
        </div>
        <h3 class="mineral-name">{{ m.name }}</h3>
        <span v-if="m.en" class="mineral-en">{{ m.en }}</span>
        <div class="mineral-meta">
          <span class="type-tag" :style="{ background: typeColors[m.type] || typeColors.other }">{{ typeLabels[m.type] || m.type }}</span>
          <span class="price-tag">{{ m.sellPrice }}g</span>
        </div>
        <p v-if="m.desc" class="mineral-desc">{{ m.desc }}</p>
      </div>
    </div>

    <div v-if="!filteredMinerals.length" class="empty-state">
      <p>没有找到匹配的矿物 💎</p>
    </div>
  </div>
</template>

<style scoped>
.minerals-page { max-width: 960px; margin: 0 auto; padding: 90px 20px 40px; }
.page-banner { text-align: center; margin-bottom: 30px; }
.page-title { font-family: var(--pixel-font); color: #ffd700; text-shadow: 2px 2px 4px #000; font-size: 2.2rem; }
.page-sub { color: #ffd700; font-weight: 600; text-shadow: 1px 1px 3px rgba(0,0,0,0.5); margin-top: 8px; }

.filter-bar { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-bottom: 24px; padding: 12px 16px; background: rgba(139,69,19,0.15); border-radius: 12px; border: 1px solid rgba(139,69,19,0.3); }
.search-input { flex: 1; min-width: 160px; padding: 8px 14px; border: 2px solid #8b4513; border-radius: 8px; background: #fffef7; font-size: 0.95rem; }
.search-input:focus { outline: none; border-color: #4a7c2e; }
.filter-select { padding: 8px 10px; border: 2px solid #8b4513; border-radius: 8px; background: #fffef7; font-size: 0.85rem; }

.minerals-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
.mineral-card { position: relative; background: #fffef7; border: 3px solid #8b4513; border-radius: 14px; padding: 16px; text-align: center; transition: transform 0.3s, box-shadow 0.3s; }
.mineral-card:hover { transform: translateY(-6px); box-shadow: 0 8px 20px rgba(139,69,19,0.3); }
.fav-btn { position: absolute; top: 8px; right: 8px; background: none; border: none; font-size: 1.2rem; cursor: pointer; color: #ccc; }
.fav-btn.active { color: #e74c3c; }
.mineral-img-wrap { width: 64px; height: 64px; margin: 0 auto 10px; display: flex; align-items: center; justify-content: center; position: relative; }
.mineral-img { max-width: 100%; max-height: 100%; image-rendering: pixelated; }
.mineral-emoji { font-size: 2.5rem; }
.mineral-emoji-fallback { font-size: 2.5rem; }
.mineral-name { font-family: var(--pixel-font); color: #5a3e1b; font-size: 1rem; margin-bottom: 2px; }
.mineral-en { font-size: 0.75rem; color: #888; }
.mineral-meta { display: flex; gap: 8px; justify-content: center; margin: 8px 0; align-items: center; }
.type-tag { color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; }
.price-tag { font-family: var(--pixel-font); color: #ffd700; font-size: 0.95rem; }
.mineral-desc { font-size: 0.8rem; color: #666; margin-top: 4px; }

.empty-state { text-align: center; padding: 60px 20px; color: rgba(255,255,255,0.6); }

@media (max-width: 600px) {
  .minerals-grid { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
  .filter-bar { flex-direction: column; }
}
</style>
