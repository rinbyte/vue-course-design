<script setup>
import { ref, computed, onMounted } from 'vue'
import { foods } from '../data/foods.js'
import { useScrollObserver } from '../composables/useScrollObserver.js'

const search = ref('')
const filterBuff = ref(false)

const filtered = computed(() => {
  return foods.filter(f => {
    const matchSearch = !search.value ||
      f.zh.includes(search.value) ||
      f.name.toLowerCase().includes(search.value.toLowerCase())
    const matchBuff = !filterBuff.value || f.buffs.length > 0
    return matchSearch && matchBuff
  })
})



useScrollObserver()

// ===== 收藏功能 =====
const favorites = ref(new Set())

onMounted(() => {
  const saved = localStorage.getItem('stardew-favorites')
  if (saved) {
    try { favorites.value = new Set(JSON.parse(saved)) } catch {}
  }
})

function toggleFavorite(name) {
  if (favorites.value.has(name)) {
    favorites.value.delete(name)
  } else {
    favorites.value.add(name)
  }
  localStorage.setItem('stardew-favorites', JSON.stringify([...favorites.value]))
}

function isFavorite(name) {
  return favorites.value.has(name)
}

// ===== 今日料理推荐 =====
const todayPick = ref(null)

onMounted(() => {
  const today = new Date().toDateString()
  const cacheDate = sessionStorage.getItem('stardew-today-pick-date')
  const cachePick = sessionStorage.getItem('stardew-today-pick')

  if (cacheDate === today && cachePick) {
    try { todayPick.value = JSON.parse(cachePick) } catch {}
  }

  if (!todayPick.value) {
    const pick = foods[Math.floor(Math.random() * foods.length)]
    todayPick.value = pick
    sessionStorage.setItem('stardew-today-pick-date', today)
    sessionStorage.setItem('stardew-today-pick', JSON.stringify(pick))
  }
})
</script>

<template>
  <div class="food">
    <div class="banner">
      <img
        src="https://stardewvalleywiki.com/mediawiki/images/thumb/5/5f/StardropSaloon.png/1200px-StardropSaloon.png"
        alt="Saloon"
        class="banner-img"
      />
      <div class="banner-overlay">
        <h1>食谱大全</h1>
        <p>共 {{ foods.length }} 道食谱</p>
      </div>
    </div>

    <div class="content">
      <div class="filters">
        <input
          v-model="search"
          type="text"
          placeholder="🔍 搜索食物..."
          class="search-input"
        />
        <div class="filter-tabs">
          <button
            :class="['filter-btn', { active: filterBuff }]"
            @click="filterBuff = !filterBuff"
          >
            {{ filterBuff ? '✅ 只看有buff' : '显示所有' }}
          </button>
        </div>
      </div>

      <!-- 今日料理推荐 -->
      <div v-if="todayPick" class="today-pick">
        <div class="today-pick-label">
          <span class="star-icon">&#11088;</span>
          今日精选
          <span class="star-icon">&#11088;</span>
        </div>
        <div class="today-pick-card">
          <div class="today-pick-img-wrap">
            <img
              v-if="todayPick.image"
              :src="todayPick.image"
              :alt="todayPick.zh"
              class="today-pick-img"
              loading="lazy"
            />
            <span v-else class="today-pick-icon">&#127869;</span>
          </div>
          <div class="today-pick-info">
            <h3>{{ todayPick.zh }}</h3>
            <small>{{ todayPick.name }}</small>
            <p class="today-pick-desc">{{ todayPick.desc }}</p>
            <div class="today-pick-stats">
              <span>&#9889; {{ todayPick.energy }}</span>
              <span>&#10084; {{ todayPick.health }}</span>
              <span>&#128176; {{ todayPick.sell }}g</span>
            </div>
            <div v-if="todayPick.buffs.length > 0" class="food-buffs">
              <span
                v-for="(b, i) in todayPick.buffs"
                :key="b"
                class="buff-tag"
                :style="{ animationDelay: (i * 0.3) + 's' }"
              >&#10024; {{ b }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="food-grid">
        <div
          v-for="f in filtered"
          :key="f.name"
          class="food-card scroll-animate"
        >
          <div class="food-header">
            <div class="food-thumb-wrap">
              <img
                v-if="f.image"
                :src="f.image"
                :alt="f.zh"
                class="food-thumb"
                loading="lazy"
              />
            </div>
            <span v-if="!f.image" class="food-icon">🍽️</span>
            <div>
              <h3>{{ f.zh }}</h3>
              <small>{{ f.name }}</small>
            </div>
            <button
              class="favorite-btn"
              :class="{ active: isFavorite(f.name) }"
              @click.stop="toggleFavorite(f.name)"
              :title="isFavorite(f.name) ? '取消收藏' : '收藏'"
            >
              {{ isFavorite(f.name) ? '♥' : '♡' }}
            </button>
          </div>
          <p class="food-desc">{{ f.desc }}</p>
          <div class="food-stats">
            <div class="stat-row">
              <span class="stat-l">⚡ 体力</span>
              <span class="stat-v">{{ f.energy }}</span>
            </div>
            <div class="stat-row">
              <span class="stat-l">❤️ 生命</span>
              <span class="stat-v">{{ f.health }}</span>
            </div>
            <div class="stat-row">
              <span class="stat-l">💰 售价</span>
              <span class="stat-v">{{ f.sell }}g</span>
            </div>
          </div>
          <div v-if="f.buffs.length > 0" class="food-buffs">
            <span
              v-for="(b, i) in f.buffs"
              :key="b"
              class="buff-tag"
              :style="{ animationDelay: (i * 0.3) + 's' }"
            >✨ {{ b }}</span>
          </div>
          <p class="food-ingredients">🥕 {{ f.ingredients }}</p>
        </div>
      </div>

      <div v-if="filtered.length === 0" class="empty">
        没有找到匹配的食物 🐟
      </div>
    </div>
  </div>
</template>

<style scoped>
.banner {
  width: 100vw;
  height: 220px;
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
  max-width: 960px;
  margin: 0 auto;
  padding: 30px 20px 60px;
}

.filters { margin-bottom: 20px; }

.search-input {
  width: 100%;
  padding: 12px 18px;
  font-size: 0.95rem;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  outline: none;
  background: #fff;
  color: #1a1a1a;
  margin-bottom: 12px;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.search-input:focus {
  border-color: #8b4513;
  box-shadow: 0 0 0 3px rgba(139,69,19,0.1);
}

.search-input::placeholder { color: #999; }

.filter-tabs { display: flex; gap: 8px; }

.filter-btn {
  padding: 7px 16px;
  font-size: 0.8rem;
  letter-spacing: 1px;
  background: #fff;
  border: 1px solid #d5c4a1;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.3s;
  color: #666;
}

.filter-btn.active {
  background: #8b4513;
  border-color: #8b4513;
  color: #ffd700;
}

.food-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

/* ============================================
   🍽️ 食物卡片悬浮效果
   ============================================ */
.food-card {
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  padding: 18px;
  transition:
    transform 0.35s cubic-bezier(0.25, 0.8, 0.25, 1),
    box-shadow 0.35s ease,
    border-color 0.35s ease;
}

.food-card:hover {
  transform: translateY(-6px);
  border-color: #8b4513;
  box-shadow: 0 10px 25px rgba(139,69,19,0.15);
}

.food-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.food-icon { font-size: 1.8rem; }

.food-thumb {
  width: 48px;
  height: 48px;
  object-fit: contain;
  image-rendering: pixelated;
  background: #fff8e7;
  border: 1px solid #d2b48c;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.food-card:hover .food-thumb {
  transform: scale(1.1);
}

.food-header h3 {
  font-size: 1rem;
  color: #1a1a1a;
  font-family: var(--body-font);
  letter-spacing: 1px;
  transition: color 0.3s;
}

.food-card:hover .food-header h3 {
  color: #8b4513;
}

.food-header small {
  color: #999;
  font-size: 0.72rem;
  font-weight: 400;
}

.food-title-wrap {
  flex: 1;
  min-width: 0;
}

.food-title-wrap h3 {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 收藏按钮 */
.favorite-btn {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: transparent;
  border: 2px solid #d5c4a1;
  font-size: 1.2rem;
  color: #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  cursor: pointer;
  line-height: 1;
}

.favorite-btn:hover {
  border-color: #e74c3c;
  color: #e74c3c;
  transform: scale(1.15);
  background: rgba(231, 76, 60, 0.05);
}

.favorite-btn.active {
  border-color: #e74c3c;
  color: #e74c3c;
  background: rgba(231, 76, 60, 0.08);
}

.favorite-btn.active:hover {
  transform: scale(1.15) rotate(-10deg);
}

.food-desc {
  color: #666;
  font-size: 0.85rem;
  margin-bottom: 10px;
  line-height: 1.6;
}

.food-stats {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 10px;
}

.stat-row {
  display: flex;
  justify-content: space-between;
  padding: 4px 10px;
  background: rgba(74,124,46,0.08);
  border: 1px solid rgba(74,124,46,0.15);
  border-radius: 14px;
  transition: background 0.3s;
}

.food-card:hover .stat-row {
  background: rgba(74,124,46,0.12);
}

.stat-l { color: #666; font-size: 0.82rem; }
.stat-v { color: #4a7c2e; font-size: 0.82rem; font-weight: 700; }

/* ============================================
   ✨ Buff 标签呼吸动画
   ============================================ */
.food-buffs {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 8px;
}

.buff-tag {
  background: rgba(255,215,0,0.15);
  color: #8b4513;
  padding: 2px 8px;
  font-size: 0.72rem;
  border: 1px solid rgba(139,105,20,0.3);
  border-radius: 14px;
  animation: buffPulse 2s ease-in-out infinite;
}

@keyframes buffPulse {
  0%, 100% {
    opacity: 0.8;
    box-shadow: 0 0 0 0 rgba(255,215,0,0.3);
    transform: scale(1);
  }
  50% {
    opacity: 1;
    box-shadow: 0 0 6px 2px rgba(255,215,0,0.4);
    transform: scale(1.03);
  }
}

.food-ingredients {
  color: #888;
  font-size: 0.78rem;
  border-top: 1px solid #eee;
  padding-top: 8px;
  transition: color 0.3s;
}

.food-card:hover .food-ingredients {
  color: #666;
}

.empty {
  text-align: center;
  color: #999;
  padding: 50px 0;
}

/* 今日精选 */
.today-pick {
  background: linear-gradient(135deg, #fff8e7, #fffef7);
  border: 2px solid #ffd700;
  border-radius: 16px;
  padding: 20px 24px;
  margin-bottom: 24px;
  box-shadow: 0 4px 16px rgba(255, 215, 0, 0.15);
}

.today-pick-label {
  text-align: center;
  font-size: 0.85rem;
  font-weight: 700;
  color: #8b4513;
  letter-spacing: 3px;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.star-icon {
  color: #ffd700;
  font-size: 1rem;
}

.today-pick-card {
  display: flex;
  gap: 18px;
  align-items: flex-start;
}

.today-pick-img-wrap {
  width: 80px;
  height: 80px;
  background: #fff;
  border: 2px solid #d2b48c;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.today-pick-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  image-rendering: pixelated;
}

.today-pick-icon {
  font-size: 2rem;
}

.today-pick-info h3 {
  color: #8b4513;
  font-family: var(--body-font);
  font-size: 1.05rem;
  margin-bottom: 4px;
}

.today-pick-info small {
  color: #999;
  font-size: 0.75rem;
  display: block;
  margin-bottom: 8px;
}

.today-pick-desc {
  color: #555;
  font-size: 0.82rem;
  line-height: 1.5;
  margin-bottom: 10px;
}

.today-pick-stats {
  display: flex;
  gap: 14px;
  margin-bottom: 10px;
  font-size: 0.82rem;
  color: #4a7c2e;
  font-weight: 600;
}

@media (max-width: 480px) {
  .today-pick-card {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}

/* 缩略图 */
.food-thumb-wrap {
  position: relative;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  background: #fff8e7;
  border: 1px solid #d2b48c;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 640px) {
  .food-grid { grid-template-columns: 1fr; }
}
</style>
