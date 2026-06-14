<script setup>
import { ref, computed } from 'vue'
import { villagers } from '../data/villagers.js'
import { foods } from '../data/foods.js'
import { fish } from '../data/fish.js'
import { minerals } from '../data/minerals.js'
import { useFavorites } from '../composables/useFavorites.js'
import VillagerModal from '../components/VillagerModal.vue'

const { favorites, isFavorite, toggle } = useFavorites()
const activeTab = ref('villagers')
const selectedVillager = ref(null)

const tabs = [
  { key: 'villagers', label: '👥 村民' },
  { key: 'foods', label: '🍳 料理' },
  { key: 'fish', label: '🎣 鱼类' },
  { key: 'minerals', label: '💎 矿石' },
]

// 获取已收藏的村民
const favVillagers = computed(() =>
  villagers.filter(v => favorites.value.villagers.includes(v.name))
)

// 获取已收藏的料理
const favFoods = computed(() =>
  foods.filter(f => favorites.value.foods.includes(f.name))
)

// 获取已收藏的鱼类
const favFish = computed(() =>
  fish.filter(f => favorites.value.fish.includes(f.name))
)

// 获取已收藏的矿石
const favMinerals = computed(() =>
  minerals.filter(m => favorites.value.minerals.includes(m.name))
)

const currentList = computed(() => {
  if (activeTab.value === 'villagers') return favVillagers.value
  if (activeTab.value === 'foods') return favFoods.value
  if (activeTab.value === 'fish') return favFish.value
  if (activeTab.value === 'minerals') return favMinerals.value
  return []
})

const isEmpty = computed(() => currentList.value.length === 0)

function openVillager(v) {
  selectedVillager.value = v
}

function closeModal() {
  selectedVillager.value = null
}
</script>

<template>
  <div class="favorites">
    <!-- Banner -->
    <div class="banner">
      <img
        src="https://stardewvalleywiki.com/mediawiki/images/thumb/3/37/Pelican_Town.png/1200px-Pelican_Town.png"
        alt="Pelican Town"
        class="banner-img"
      />
      <div class="banner-overlay">
        <h1>🧡 我的收藏</h1>
        <p>共 {{ favVillagers.length + favFoods.length + favFish.length + favMinerals.length }} 项收藏</p>
      </div>
    </div>

    <div class="content">
      <!-- Tabs -->
      <div class="tabs">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          :class="['tab-btn', { active: activeTab === tab.key }]"
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- 空状态 -->
      <div v-if="isEmpty" class="empty-state">
        <div class="empty-icon">🌻</div>
        <p class="empty-title">还没有收藏任何内容哦</p>
        <p class="empty-sub">去探索页面找到你喜欢的村民、料理或鱼类，点个 ♥ 收藏吧！</p>
      </div>

      <!-- 村民列表 -->
      <div v-else-if="activeTab === 'villagers'" class="villager-grid">
        <div
          v-for="v in favVillagers"
          :key="v.name"
          class="villager-card"
          @click="openVillager(v)"
        >
          <img :src="v.avatar" :alt="v.zh" class="v-avatar" />
          <div class="v-info">
            <h3>{{ v.zh }}</h3>
            <p class="v-birthday">🎂 {{ v.birthday }}</p>
            <p v-if="v.profession" class="v-profession">{{ v.profession }}</p>
          </div>
          <button class="unfav-btn active" @click.stop="toggle('villagers', v.name)">♥</button>
        </div>
      </div>

      <!-- 料理列表 -->
      <div v-else-if="activeTab === 'foods'" class="food-grid">
        <div v-for="f in favFoods" :key="f.name" class="food-card">
          <img :src="f.image" :alt="f.zh" class="food-img" />
          <div class="food-info">
            <h4>{{ f.zh }}</h4>
            <p class="food-desc">{{ f.desc }}</p>
            <div v-if="f.buffs && f.buffs.length" class="buff-tags">
              <span v-for="buff in f.buffs" :key="buff" class="buff-tag">{{ buff }}</span>
            </div>
          </div>
          <button class="unfav-btn active" @click.stop="toggle('foods', f.name)">♥</button>
        </div>
      </div>

      <!-- 鱼类列表 -->
      <div v-else-if="activeTab === 'fish'" class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>名称</th>
              <th>英文名</th>
              <th>价格</th>
              <th>地点</th>
              <th>季节</th>
              <th>难度</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="f in favFish" :key="f.name">
              <td>{{ f.name }}</td>
              <td>{{ f.en }}</td>
              <td>{{ f.sellPrice }}g</td>
              <td>{{ f.location }}</td>
              <td>{{ f.season }}</td>
              <td>{{ f.difficulty }}</td>
              <td><button class="unfav-btn active" @click="toggle('fish', f.name)">♥</button></td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 矿石列表 -->
      <div v-else-if="activeTab === 'minerals'" class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>名称</th>
              <th>英文名</th>
              <th>售价</th>
              <th>备注</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="m in favMinerals" :key="m.name">
              <td>{{ m.name }}</td>
              <td>{{ m.en }}</td>
              <td>{{ m.sellPrice }}g</td>
              <td>{{ m.note }}</td>
              <td><button class="unfav-btn active" @click="toggle('minerals', m.name)">♥</button></td>
            </tr>
          </tbody>
        </table>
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
.favorites {}

.banner {
  width: 100vw;
  height: 220px;
  margin-left: calc(50% - 50vw);
  position: relative;
  overflow: hidden;
}
.banner-img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.4); }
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
  letter-spacing: 4px;
  font-size: 2rem;
}
.banner-overlay p { color: #ffd700; margin-top: 8px; font-weight: 600; text-shadow: 1px 1px 3px #000; }

.content {
  max-width: 960px;
  margin: 0 auto;
  padding: 30px 20px 60px;
}

/* Tabs */
.tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}
.tab-btn {
  padding: 8px 20px;
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  color: #666;
  transition: all 0.3s;
}
.tab-btn:hover { border-color: #8b4513; color: #8b4513; }
.tab-btn.active {
  background: #8b4513;
  border-color: #8b4513;
  color: #ffd700;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 60px 20px;
}
.empty-icon { font-size: 4rem; margin-bottom: 16px; }
.empty-title { color: #8b4513; font-size: 1.3rem; font-weight: 700; margin-bottom: 10px; }
.empty-sub { color: #999; font-size: 0.9rem; line-height: 1.7; }

/* Villager Grid */
.villager-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 14px;
}
.villager-card {
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
}
.villager-card:hover {
  border-color: #8b4513;
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(139,69,19,0.15);
}
.v-avatar {
  width: 70px;
  height: 70px;
  object-fit: contain;
  border: 2px solid #d2b48c;
  border-radius: 50%;
  background: #fff8e7;
  image-rendering: pixelated;
}
.v-info { text-align: center; }
.v-info h3 { color: #1a1a1a; font-size: 1rem; margin-bottom: 4px; }
.v-birthday { color: #4a7c2e; font-size: 0.78rem; font-weight: 600; }
.v-profession { color: #888; font-size: 0.72rem; margin-top: 2px; }

/* Food Grid */
.food-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 14px;
}
.food-card {
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  transition: all 0.3s;
  position: relative;
}
.food-card:hover {
  border-color: #8b4513;
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(139,69,19,0.15);
}
.food-img {
  width: 64px;
  height: 64px;
  object-fit: contain;
  image-rendering: pixelated;
}
.food-info { text-align: center; width: 100%; }
.food-info h4 { color: #1a1a1a; font-size: 0.95rem; margin-bottom: 4px; }
.food-desc { color: #888; font-size: 0.75rem; }
.buff-tags { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; margin-top: 6px; }
.buff-tag {
  background: rgba(74,124,46,0.1);
  color: #4a7c2e;
  padding: 2px 8px;
  font-size: 0.68rem;
  border-radius: 10px;
  border: 1px solid #4a7c2e;
}

/* Table */
.table-wrap { overflow-x: auto; }
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
}
.data-table th {
  background: #8b4513;
  color: #ffd700;
  padding: 10px 14px;
  text-align: left;
  font-weight: 600;
  letter-spacing: 1px;
}
.data-table td {
  padding: 10px 14px;
  border-bottom: 1px solid #e8e0d0;
  color: #444;
}
.data-table tr:hover td { background: #fffef0; }

/* Unfavorite button */
.unfav-btn {
  padding: 5px 12px;
  border: 2px solid #ccc;
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
  font-size: 0.85rem;
  color: #ccc;
  transition: all 0.3s;
}
.unfav-btn.active {
  border-color: #ff6b6b;
  color: #ff6b6b;
}
.unfav-btn:hover { background: #fff0f0; }
</style>
