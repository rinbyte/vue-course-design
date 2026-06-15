<script setup>
import { ref, computed, reactive, watch, onMounted } from 'vue'
import { villagers } from '../data/villagers.js'
import { useScrollObserver } from '../composables/useScrollObserver.js'
import { useFavorites } from '../composables/useFavorites.js'

const { isFavorite, toggleFavorite, loadFavorites } = useFavorites()
import VillagerModal from '../components/VillagerModal.vue'

const search = ref('')
const filterGender = ref('全部')
const filterStatus = ref('全部')
const selectedVillager = ref(null)

const imgLoaded = reactive({})

const filtered = computed(() => {
  return villagers.filter(v => {
    const matchSearch = !search.value ||
      v.name.toLowerCase().includes(search.value.toLowerCase()) ||
      v.zh.includes(search.value)
    const matchGender = filterGender.value === '全部' || v.gender === filterGender.value
    const matchStatus = filterStatus.value === '全部' || v.status === filterStatus.value
    return matchSearch && matchGender && matchStatus
  })
})

function openVillager(v) {
  selectedVillager.value = v
  document.body.style.overflow = 'hidden'
}

function closeModal() {
  selectedVillager.value = null
  document.body.style.overflow = ''
}

useScrollObserver()

onMounted(() => {
  loadFavorites()
})
</script>

<template>
  <div class="discover">
    <!-- Banner -->
    <div class="banner">
      <img
        src="https://stardewvalleywiki.com/mediawiki/images/thumb/3/37/Pelican_Town.png/1200px-Pelican_Town.png"
        alt="Pelican Town"
        class="banner-img"
      />
      <div class="banner-overlay">
        <h1>NPC 图鉴</h1>
        <p>Pelican Town · 共 {{ villagers.length }} 位 NPC</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="content">
      <div class="filters">
        <input
          v-model="search"
          type="text"
          placeholder="🔍 搜索 NPC..."
          class="search-input"
        />
        <div class="filter-tabs">
          <button
            v-for="g in ['全部','男','女']"
            :key="g"
            :class="['filter-btn', { active: filterGender === g }]"
            @click="filterGender = g"
          >{{ g === '全部' ? '全部性别' : g }}</button>
          <button
            v-for="s in ['全部','未婚','其他']"
            :key="s"
            :class="['filter-btn', { active: filterStatus === s }]"
            @click="filterStatus = s"
          >{{ s === '全部' ? '全部状态' : s === '未婚' ? '可结婚' : '其他NPC' }}</button>
        </div>
      </div>

      <p class="result-count">找到 {{ filtered.length }} 位 NPC</p>

      <!-- TransitionGroup 搜索动画 -->
      <TransitionGroup name="villager" tag="div" class="villager-list">
        <div
          v-for="v in filtered"
          :key="v.name"
          class="villager-card scroll-animate"
          @click="openVillager(v)"
        >
          <button class="fav-btn" :class="{ active: isFavorite('villagers', v.name) }" @click.stop="toggleFavorite('villagers', v.name)">
            {{ isFavorite('villagers', v.name) ? '♥' : '♡' }}
          </button>
          <div class="v-top">
            <div class="avatar-wrapper">
              <div
                v-if="!imgLoaded[v.name]"
                class="skeleton-placeholder avatar-skeleton"
              ></div>
              <img
                v-show="imgLoaded[v.name]"
                :src="v.avatar"
                :alt="v.zh"
                class="v-avatar"
                @load="imgLoaded[v.name] = true"
                @error="imgLoaded[v.name] = true; $event.target.style.display='none'"
              />
              <span v-if="!imgLoaded[v.name]" class="avatar-fallback">👤</span>
            </div>
            <div class="v-info">
              <h3>{{ v.zh }} <small>{{ v.name }}</small></h3>
              <div class="v-tags">
                <span class="v-birthday">🎂 {{ v.birthday }}</span>
                <span v-if="v.profession" class="v-profession">{{ v.profession }}</span>
                <span class="v-gender">{{ v.gender === '男' ? '♂️' : '♀️' }}</span>
              </div>
            </div>
          </div>
          <p v-if="v.desc" class="v-desc">{{ v.desc }}</p>
          <div v-if="v.likes && v.likes.length > 0" class="v-likes">
            <span class="likes-label">❤️ 最爱：</span>
            <span v-for="like in v.likes" :key="like" class="like-tag">{{ like }}</span>
          </div>
        </div>
      </TransitionGroup>

      <div v-if="filtered.length === 0" class="empty">
        没有找到匹配的 NPC 🐟
      </div>
    </div>

    <!-- 村民详情弹窗 -->
    <VillagerModal
      :villager="selectedVillager"
      :allVillagers="villagers"
      @close="closeModal"
    />
  </div>
</template>

<style scoped>
.discover {}

.banner {
  width: 100vw;
  height: 250px;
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

.filters { margin-bottom: 15px; }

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

.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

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

.filter-btn:hover,
.filter-btn.active {
  background: #8b4513;
  border-color: #8b4513;
  color: #ffd700;
}

.result-count {
  color: #8b4513;
  font-size: 0.85rem;
  margin-bottom: 16px;
  font-weight: 600;
}

.villager-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative;
}

/* ============================================
   🔄 村民卡片搜索过渡动画（TransitionGroup）
   ============================================ */
.villager-enter-active {
  transition: all 0.4s ease;
}
.villager-leave-active {
  transition: all 0.3s ease;
  position: absolute;
  width: 100%;
}
.villager-enter-from {
  opacity: 0;
  transform: translateY(15px);
}
.villager-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
.villager-move {
  transition: transform 0.4s ease;
}

/* ============================================
   🃏 村民卡片悬浮效果升级
   ============================================ */
.fav-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  border: none;
  background: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: #ccc;
  transition: color 0.3s, transform 0.3s;
  z-index: 2;
  padding: 4px;
}
.fav-btn.active {
  color: #e74c3c;
}
.fav-btn:hover {
  transform: scale(1.2);
}

.villager-card {
  background: #fff;
  position: relative;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  padding: 14px 18px;
  transition:
    all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1),
    box-shadow 0.35s ease,
    border-color 0.35s ease;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  cursor: pointer;
}

.villager-card:hover {
  transform: translateY(-8px);
  border-color: #8b4513;
  box-shadow:
    0 12px 28px rgba(139,69,19,0.18),
    0 4px 12px rgba(139,69,19,0.1);
}

/* 头像悬浮放大 */
.avatar-wrapper {
  overflow: hidden;
  border-radius: 50%;
  transition: transform 0.35s ease;
}

.villager-card:hover .avatar-wrapper {
  transform: scale(1.08);
}

.v-top {
  display: flex;
  align-items: center;
  gap: 14px;
}

.v-avatar {
  width: 55px;
  height: 55px;
  object-fit: contain;
  background: #fff8e7;
  border: 2px solid #d2b48c;
  image-rendering: pixelated;
  flex-shrink: 0;
  transition: transform 0.35s ease;
}

.v-info h3 {
  font-size: 1.05rem;
  color: #1a1a1a;
  margin-bottom: 5px;
  transition: color 0.3s;
}

.villager-card:hover .v-info h3 {
  color: #8b4513;
}

.v-info h3 small {
  color: #999;
  font-size: 0.75rem;
  font-weight: 400;
  margin-left: 6px;
}

.v-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}

.v-birthday {
  color: #8b4513;
  font-size: 0.78rem;
  font-weight: 600;
}

.v-profession {
  background: rgba(74,124,46,0.1);
  color: #4a7c2e;
  padding: 2px 8px;
  font-size: 0.72rem;
  border: 1px solid #4a7c2e;
  border-radius: 14px;
  transition: all 0.3s;
}

.villager-card:hover .v-profession {
  background: #4a7c2e;
  color: #fff;
}

.v-gender { font-size: 0.9rem; }

.v-likes {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px dashed #d5c4a1;
}

.v-desc {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px dashed #d5c4a1;
  color: #555;
  font-size: 0.85rem;
  line-height: 1.6;
  font-style: italic;
}

.likes-label {
  color: #8b4513;
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
}

.like-tag {
  background: rgba(255,215,0,0.15);
  color: #8b4513;
  padding: 4px 12px;
  font-size: 0.75rem;
  border: 1px solid rgba(139,105,20,0.3);
  border-radius: 20px;
  font-weight: 500;
  transition: all 0.3s;
}

.like-tag:hover {
  background: rgba(255,215,0,0.35);
  transform: scale(1.05);
}

.empty {
  text-align: center;
  color: #999;
  padding: 50px 0;
  font-size: 1rem;
}

/* 头像兜底（图片加载失败时显示） */
.avatar-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 55px;
  height: 55px;
  border-radius: 50%;
  background: #e8e0d0;
  font-size: 1.5rem;
}

/* 骨架屏 */
.avatar-skeleton {
  width: 55px;
  height: 55px;
  border-radius: 50%;
}
.skeleton-placeholder {
  background: linear-gradient(90deg, #e8e0d0 25%, #f5edd8 50%, #e8e0d0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
}
@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
