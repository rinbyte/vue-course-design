<script setup>
import { ref, computed } from 'vue'
import { villagers } from '../data/villagers.js'
import { giftPreferences, itemToVillagers } from '../data/giftPreferences.js'
import { useScrollObserver } from '../composables/useScrollObserver.js'

useScrollObserver()

// 当前模式：正向查询（NPC→礼物）或反向查询（礼物→NPC）
const mode = ref('forward')

// 正向查询
const selectedVillager = ref('')
const searchVillager = ref('')

const filteredVillagers = computed(() => {
  if (!searchVillager.value) return villagers
  return villagers.filter(v => 
    v.zh.includes(searchVillager.value) ||
    v.name.toLowerCase().includes(searchVillager.value.toLowerCase())
  )
})

const currentPrefs = computed(() => {
  if (!selectedVillager.value) return null
  const v = villagers.find(v => v.zh === selectedVillager.value)
  if (!v) return null
  return giftPreferences[v.name] || null
})

// 反向查询
const searchGift = ref('')
const allGifts = computed(() => {
  const gifts = new Set()
  Object.values(itemToVillagers).forEach(item => {
    Object.keys(item).forEach(quality => {
      item[quality].forEach(v => gifts.add(v))
    })
  })
  return Array.from(Object.keys(itemToVillagers)).sort()
})

const filteredGifts = computed(() => {
  if (!searchGift.value) return allGifts.value.slice(0, 50)
  return allGifts.value.filter(g => g.includes(searchGift.value))
})

const giftResult = computed(() => {
  if (!searchGift.value) return null
  return itemToVillagers[searchGift.value] || null
})
</script>

<template>
  <div class="gift-helper">
    <div class="banner">
      <img
        src="https://stardewvalleywiki.com/mediawiki/images/thumb/5/5f/StardropSaloon.png/1200px-StardropSaloon.png"
        alt="Saloon"
        class="banner-img"
      />
      <div class="banner-overlay">
        <h1>NPC送礼助手</h1>
        <p>找到最合适的礼物</p>
      </div>
    </div>

    <div class="content">
      <!-- 模式切换 -->
      <div class="mode-tabs">
        <button
          :class="['mode-btn', { active: mode === 'forward' }]"
          @click="mode = 'forward'"
        >正向查询：NPC → 礼物</button>
        <button
          :class="['mode-btn', { active: mode === 'reverse' }]"
          @click="mode = 'reverse'"
        >反向查询：礼物 → NPC</button>
      </div>

      <!-- 正向查询 -->
      <div v-if="mode === 'forward'" class="forward-panel">
        <div class="search-box">
          <input
            v-model="searchVillager"
            type="text"
            placeholder="搜索村民..."
            class="search-input"
          />
        </div>

        <div class="villager-list">
          <button
            v-for="v in filteredVillagers"
            :key="v.name"
            :class="['villager-btn', { active: selectedVillager === v.zh }]"
            @click="selectedVillager = v.zh"
          >
            <img :src="v.avatar" :alt="v.zh" class="v-avatar" />
            <span class="v-name">{{ v.zh }}</span>
          </button>
        </div>

        <div v-if="currentPrefs" class="gift-result">
          <h2 class="result-title">🎁 {{ selectedVillager }} 的礼物偏好</h2>
          
          <div class="pref-section love">
            <h3>❤️ 最爱</h3>
            <div class="gift-tags">
              <span v-for="g in currentPrefs.love" :key="g" class="tag love">{{ g }}</span>
            </div>
          </div>

          <div class="pref-section like">
            <h3>💚 喜欢</h3>
            <div class="gift-tags">
              <span v-for="g in currentPrefs.like" :key="g" class="tag like">{{ g }}</span>
            </div>
          </div>

          <div v-if="currentPrefs.dislike" class="pref-section dislike">
            <h3>😐 不喜欢</h3>
            <div class="gift-tags">
              <span v-for="g in currentPrefs.dislike" :key="g" class="tag dislike">{{ g }}</span>
            </div>
          </div>

          <div v-if="currentPrefs.hate" class="pref-section hate">
            <h3>💔 讨厌</h3>
            <div class="gift-tags">
              <span v-for="g in currentPrefs.hate" :key="g" class="tag hate">{{ g }}</span>
            </div>
          </div>
        </div>

        <div v-else class="empty-state">
          <p>👆 请选择一位村民查看礼物偏好</p>
        </div>
      </div>

      <!-- 反向查询 -->
      <div v-if="mode === 'reverse'" class="reverse-panel">
        <div class="search-box">
          <input
            v-model="searchGift"
            type="text"
            placeholder="输入物品名称..."
            class="search-input"
          />
        </div>

        <div v-if="searchGift" class="gift-suggestions">
          <p class="suggestion-label">匹配的物品：</p>
          <div class="suggestion-tags">
            <button
              v-for="g in filteredGifts.slice(0, 20)"
              :key="g"
              :class="['suggestion-btn', { active: searchGift === g }]"
              @click="searchGift = g"
            >{{ g }}</button>
          </div>
        </div>

        <div v-if="giftResult" class="reverse-result">
          <h2 class="result-title">🎁 喜欢「{{ searchGift }}」的人</h2>
          
          <div v-if="giftResult.love && giftResult.love.length > 0" class="result-section">
            <h3>❤️ 最爱该礼物</h3>
            <div class="villager-tags">
              <span v-for="v in giftResult.love" :key="v" class="v-tag love">{{ v }}</span>
            </div>
          </div>

          <div v-if="giftResult.like && giftResult.like.length > 0" class="result-section">
            <h3>💚 喜欢该礼物</h3>
            <div class="villager-tags">
              <span v-for="v in giftResult.like" :key="v" class="v-tag like">{{ v }}</span>
            </div>
          </div>

          <div v-if="!giftResult.love?.length && !giftResult.like?.length" class="empty-state">
            <p>暂无村民特别喜欢此物品</p>
          </div>
        </div>

        <div v-else class="empty-state">
          <p>👆 请输入物品名称查询</p>
        </div>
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
  max-width: 1000px;
  margin: 0 auto;
  padding: 30px 20px 60px;
}

/* 模式切换 */
.mode-tabs {
  display: flex;
  gap: 0;
  margin-bottom: 24px;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  overflow: hidden;
}

.mode-btn {
  flex: 1;
  padding: 14px 20px;
  background: #fff;
  border: none;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 600;
  color: #666;
  transition: all 0.3s;
}

.mode-btn:first-child {
  border-right: 1px solid #d5c4a1;
}

.mode-btn.active {
  background: #8b4513;
  color: #ffd700;
}

/* 搜索框 */
.search-box {
  margin-bottom: 20px;
}

.search-input {
  width: 100%;
  padding: 14px 20px;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  font-size: 1rem;
  outline: none;
  background: #fffef7;
  transition: border-color 0.3s;
}

.search-input:focus {
  border-color: #8b4513;
}

/* 村民列表 */
.villager-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px;
  margin-bottom: 24px;
}

.villager-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 12px;
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.villager-btn:hover {
  border-color: #8b4513;
  transform: translateY(-2px);
}

.villager-btn.active {
  background: #fff8e7;
  border-color: #ffd700;
  box-shadow: 0 2px 12px rgba(255,215,0,0.3);
}

.v-avatar {
  width: 48px;
  height: 48px;
  object-fit: contain;
  image-rendering: pixelated;
  background: #fff8e7;
}

.v-name {
  font-size: 0.85rem;
  color: #1a1a1a;
  font-weight: 600;
}

/* 结果展示 */
.gift-result,
.reverse-result {
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 16px;
  padding: 24px;
}

.result-title {
  font-family: var(--body-font);
  color: #8b4513;
  font-size: 1.3rem;
  margin-bottom: 20px;
  letter-spacing: 2px;
}

.pref-section,
.result-section {
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px dashed #d5c4a1;
}

.pref-section:last-child,
.result-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.pref-section h3,
.result-section h3 {
  font-size: 1rem;
  margin-bottom: 12px;
  color: #1a1a1a;
}

.gift-tags,
.villager-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag,
.v-tag {
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.tag.love,
.v-tag.love {
  background: rgba(255,107,107,0.15);
  color: #d63031;
  border: 1px solid rgba(214,48,49,0.3);
}

.tag.like,
.v-tag.like {
  background: rgba(116,185,101,0.15);
  color: #27ae60;
  border: 1px solid rgba(39,174,96,0.3);
}

.tag.dislike {
  background: rgba(178,190,195,0.15);
  color: #636e72;
  border: 1px solid rgba(99,110,114,0.3);
}

.tag.hate {
  background: rgba(45,52,54,0.1);
  color: #2d3436;
  border: 1px solid rgba(45,52,54,0.2);
}

/* 反向查询建议 */
.gift-suggestions {
  margin-bottom: 20px;
  padding: 16px;
  background: rgba(74,124,46,0.05);
  border-radius: 14px;
}

.suggestion-label {
  font-size: 0.85rem;
  color: #8b4513;
  margin-bottom: 10px;
}

.suggestion-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.suggestion-btn {
  padding: 6px 12px;
  background: #fff;
  border: 1px solid #d5c4a1;
  border-radius: 12px;
  font-size: 0.82rem;
  cursor: pointer;
  transition: all 0.2s;
}

.suggestion-btn:hover,
.suggestion-btn.active {
  background: #4a7c2e;
  border-color: #4a7c2e;
  color: #fff;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 1rem;
}

@media (max-width: 768px) {
  .villager-list {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  }
}
</style>
