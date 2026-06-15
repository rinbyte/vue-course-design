<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useFavorites } from '../composables/useFavorites.js'
import { useScrollObserver } from '../composables/useScrollObserver.js'

useScrollObserver()

const { counts, loadFavorites } = useFavorites()
loadFavorites()

// localStorage keys
const FARM_KEY = 'my_farm_data'
const VISITS_KEY = 'farm_page_visits'
const TODO_KEY = 'stardew_todo_tasks'

// 基础信息
const defaultFarm = {
  farmName: '',
  playerName: '',
  season: 'spring',
  gold: 0
}

const farmData = ref({ ...defaultFarm })

// 统计数据
const completedTasks = ref(0)
const totalTasks = ref(0)
const pageVisits = ref(0)

// 加载数据
onMounted(() => {
  // 基础信息
  const saved = localStorage.getItem(FARM_KEY)
  if (saved) {
    try {
      farmData.value = JSON.parse(saved)
    } catch (e) {}
  }

  // 页面浏览
  const visits = parseInt(localStorage.getItem(VISITS_KEY) || '0')
  pageVisits.value = visits + 1
  localStorage.setItem(VISITS_KEY, String(pageVisits.value))

  // 任务统计
  const todoData = localStorage.getItem(TODO_KEY)
  if (todoData) {
    try {
      const tasks = JSON.parse(todoData)
      totalTasks.value = tasks.length
      completedTasks.value = tasks.filter(t => t.done).length
    } catch (e) {}
  }
})

// 自动保存
watch(farmData, (val) => {
  localStorage.setItem(FARM_KEY, JSON.stringify(val))
}, { deep: true })

// 等级系统
const exp = computed(() => {
  return counts.value.total * 10 + completedTasks.value * 5 + pageVisits.value * 1
})

const level = computed(() => Math.min(Math.floor(exp.value / 100) + 1, 10))
const progress = computed(() => (exp.value % 100) / 100)
const progressPercent = computed(() => Math.round(progress.value * 100))

const levelMessages = {
  1: '初来乍到，继续探索星露谷吧！',
  2: '开始适应农场生活了！',
  3: '你已经找到了节奏，继续加油！',
  4: '小有名气的农场主，继续成长！',
  5: '五级农场主，越来越专业了！',
  6: '六级的你，已经小有所成！',
  7: '经验丰富的农场主，令人敬佩！',
  8: '八级农场主，星露谷的传奇！',
  9: '接近巅峰，你的农场生机勃勃！',
  10: '满级农场主！你是星露谷的传说！'
}

const levelMessage = computed(() => levelMessages[level.value] || levelMessages[1])

// 季节配置
const seasonConfig = {
  spring: { emoji: '🌸', label: '春季', color: '#4a7c2e', bg: '#f0f8e8' },
  summer: { emoji: '☀️', label: '夏季', color: '#f39c12', bg: '#fff8e7' },
  fall:   { emoji: '🍂', label: '秋季', color: '#e67e22', bg: '#fef6e8' },
  winter: { emoji: '❄️', label: '冬季', color: '#3498db', bg: '#e8f4fc' }
}

const currentSeasonConfig = computed(() => seasonConfig[farmData.value.season] || seasonConfig.spring)

// 完成率
const completionRate = computed(() => {
  if (totalTasks.value === 0) return 0
  return Math.round((completedTasks.value / totalTasks.value) * 100)
})

// 进度环样式
const ringStyle = computed(() => {
  const p = progressPercent.value
  return {
    background: `conic-gradient(#ffd700 ${p}%, #3d3d3d ${p}%)`
  }
})

// 重置
const showResetConfirm = ref(false)
function confirmReset() { showResetConfirm.value = true }
function cancelReset() { showResetConfirm.value = false }

function doReset() {
  farmData.value = { ...defaultFarm }
  localStorage.removeItem(FARM_KEY)
  localStorage.removeItem(VISITS_KEY)
  pageVisits.value = 1
  localStorage.setItem(VISITS_KEY, '1')
  showResetConfirm.value = false
}

// 导出
function exportData() {
  const data = {
    farmData: farmData.value,
    pageVisits: pageVisits.value,
    completedTasks: completedTasks.value,
    totalTasks: totalTasks.value,
    exp: exp.value,
    level: level.value,
    favorites: counts.value
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `stardew-farm-${Date.now()}.json`
  a.click()
  URL.revokeObjectURL(url)
}

// 编辑模式
const isEditing = ref(false)
function startEdit() { isEditing.value = true }
function cancelEdit() {
  const saved = localStorage.getItem(FARM_KEY)
  if (saved) {
    try { farmData.value = JSON.parse(saved) } catch (e) {}
  }
  isEditing.value = false
}
</script>

<template>
  <div class="page" >
    <!-- Banner -->
    <div class="banner">
      <img
        src="https://stardewvalleywiki.com/mediawiki/images/thumb/6/6d/Farm_house.png/1200px-Farm_house.png"
        alt="Farm"
        class="banner-img"
      />
      <div class="banner-overlay">
        <h1>我的农场</h1>
        <p>记录你的星露谷生活</p>
      </div>
    </div>

    <div class="content">
      <div class="grid">
      <!-- 基础信息卡片 -->
      <div class="card farm-info-card scroll-animate">
        <div class="card-header">
          <span>🏡 农场信息</span>
          <button v-if="!isEditing" class="btn-edit" @click="startEdit">编辑</button>
          <div v-else class="edit-btns">
            <button class="btn-cancel" @click="cancelEdit">取消</button>
          </div>
        </div>
        <div class="info-grid">
          <div class="info-item">
            <label>农场名称</label>
            <input v-if="isEditing" v-model="farmData.farmName" placeholder="给你的农场起个名字" />
            <span v-else class="value">{{ farmData.farmName || '未设置' }}</span>
          </div>
          <div class="info-item">
            <label>角色名称</label>
            <input v-if="isEditing" v-model="farmData.playerName" placeholder="你的角色名" />
            <span v-else class="value">{{ farmData.playerName || '未设置' }}</span>
          </div>
          <div class="info-item">
            <label>当前季节</label>
            <select v-if="isEditing" v-model="farmData.season">
              <option value="spring">{{ seasonConfig.spring.emoji }} 春季</option>
              <option value="summer">{{ seasonConfig.summer.emoji }} 夏季</option>
              <option value="fall">{{ seasonConfig.fall.emoji }} 秋季</option>
              <option value="winter">{{ seasonConfig.winter.emoji }} 冬季</option>
            </select>
            <span v-else class="value season-tag" :style="{ color: currentSeasonConfig.color }">
              {{ currentSeasonConfig.emoji }} {{ currentSeasonConfig.label }}
            </span>
          </div>
          <div class="info-item">
            <label>💰 金币</label>
            <input v-if="isEditing" type="number" v-model.number="farmData.gold" min="0" />
            <span v-else class="value gold">{{ farmData.gold.toLocaleString() }}</span>
          </div>
        </div>
      </div>

      <!-- 数据统计卡片 -->
      <div class="card stats-card scroll-animate">
        <div class="card-header">
          <span>📊 数据统计</span>
        </div>
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-icon">⭐</div>
            <div class="stat-info">
              <div class="stat-value">{{ counts.total }}</div>
              <div class="stat-label">收藏总数</div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon">✅</div>
            <div class="stat-info">
              <div class="stat-value">{{ completedTasks }}/{{ totalTasks }}</div>
              <div class="stat-label">完成任务</div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon">📈</div>
            <div class="stat-info">
              <div class="stat-value">{{ completionRate }}%</div>
              <div class="stat-label">完成率</div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon">👣</div>
            <div class="stat-info">
              <div class="stat-value">{{ pageVisits }}</div>
              <div class="stat-label">访问次数</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 等级卡片 -->
      <div class="card level-card scroll-animate">
        <div class="card-header">
          <span>🎖️ 农场等级</span>
        </div>
        <div class="level-content">
          <div class="ring-wrap">
            <div class="ring" :style="ringStyle">
              <div class="ring-inner">
                <div class="level-num">Lv.{{ level }}</div>
                <div class="level-pct">{{ progressPercent }}%</div>
              </div>
            </div>
          </div>
          <div class="level-info">
            <div class="level-bar-wrap">
              <div class="level-bar">
                <div class="level-fill" :style="{ width: progressPercent + '%' }"></div>
              </div>
              <div class="level-ticks">
                <span v-for="n in 10" :key="n" :class="{ active: n <= level }">{{ n }}</span>
              </div>
            </div>
            <p class="level-msg">{{ levelMessage }}</p>
            <div class="exp-detail">经验值：{{ exp }}</div>
          </div>
        </div>
      </div>

      <!-- 快速操作卡片 -->
      <div class="card actions-card scroll-animate">
        <div class="card-header">
          <span>⚡ 快速操作</span>
        </div>
        <div class="action-btns">
          <button class="btn-action btn-export" @click="exportData">
            📥 导出数据
          </button>
          <button class="btn-action btn-reset" @click="confirmReset">
            🔄 重置农场
          </button>
        </div>
        <div class="action-desc">
          <p>导出你的农场数据为 JSON 文件备份</p>
          <p>重置将清空所有农场信息，请谨慎操作</p>
        </div>
      </div>
    </div>
    </div>

    <!-- 重置确认弹窗 -->
    <div v-if="showResetConfirm" class="modal-overlay" @click.self="cancelReset">
      <div class="modal">
        <div class="modal-icon">⚠️</div>
        <h3>确认重置农场数据？</h3>
        <p>这将清空所有农场信息，此操作不可撤销！</p>
        <div class="modal-btns">
          <button class="btn-cancel" @click="cancelReset">取消</button>
          <button class="btn-danger" @click="doReset">确认重置</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
}




.banner {
  width: 100vw;
  margin-left: calc(50% - 50vw);
  height: 200px;
  position: relative;
  overflow: hidden;
}

.banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.35);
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
  font-family: var(--pixel-font);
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

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.card {
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  padding: 20px;
  transition: all 0.3s;
}

.card-header {
  font-family: var(--pixel-font);
  color: #4a7c2e;
  font-size: 1.05rem;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 10px;
  border-bottom: 2px dashed #d5c4a1;
}

.btn-edit {
  background: #4a7c2e;
  color: #fff;
  border: none;
  padding: 4px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
  transition: all 0.2s;
}

.btn-edit:hover { background: #3d6b24; }

.info-grid {
  display: grid;
  gap: 12px;
}

.info-item label {
  display: block;
  font-size: 0.8rem;
  color: #8b4513;
  margin-bottom: 4px;
  font-weight: 600;
}

.info-item input,
.info-item select {
  width: 100%;
  padding: 8px 12px;
  border: 2px solid #8b451340;
  border-radius: 8px;
  font-size: 0.95rem;
  background: #fffef7;
  color: #4a3a1a;
  box-sizing: border-box;
  font-family: inherit;
  transition: border-color 0.2s;
}

.info-item input:focus,
.info-item select:focus {
  outline: none;
  border-color: #4a7c2e;
}

.value {
  font-size: 1rem;
  color: #4a3a1a;
  font-weight: 500;
}

.value.gold { color: #d4a017; font-weight: 700; }

.season-tag { font-weight: 600; }

.edit-btns { display: flex; gap: 8px; }

.btn-cancel {
  background: #aaa;
  color: #fff;
  border: none;
  padding: 4px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
}

.btn-cancel:hover { background: #888; }

/* Stats */
.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f5f0e0;
  border-radius: 8px;
  border: 2px solid #8b451320;
}

.stat-icon {
  font-size: 1.8rem;
  flex-shrink: 0;
}

.stat-value {
  font-family: var(--pixel-font);
  font-size: 1.3rem;
  color: #4a7c2e;
  line-height: 1.2;
}

.stat-label {
  font-size: 0.78rem;
  color: #8b4513;
}

/* Level */
.level-content {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.ring-wrap { flex-shrink: 0; }

.ring {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.5s;
}

.ring-inner {
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: #fffef7;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.level-num {
  font-family: var(--pixel-font);
  font-size: 1.1rem;
  color: #4a7c2e;
  font-weight: 700;
}

.level-pct {
  font-size: 0.7rem;
  color: #8b4513;
}

.level-info { flex: 1; min-width: 160px; }

.level-bar-wrap { margin-bottom: 12px; }

.level-bar {
  height: 8px;
  background: #ddd;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 4px;
}

.level-fill {
  height: 100%;
  background: linear-gradient(90deg, #4a7c2e, #ffd700);
  border-radius: 4px;
  transition: width 0.6s ease;
}

.level-ticks {
  display: flex;
  justify-content: space-between;
  font-size: 0.65rem;
  color: #8b451360;
}

.level-ticks span.active { color: #4a7c2e; font-weight: 700; }

.level-msg {
  font-size: 0.88rem;
  color: #4a3a1a;
  margin: 0 0 6px;
  line-height: 1.4;
}

.exp-detail {
  font-size: 0.75rem;
  color: #8b4513;
}

/* Actions */
.action-btns {
  display: flex;
  gap: 12px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.btn-action {
  flex: 1;
  min-width: 120px;
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s;
  font-weight: 500;
}

.btn-export {
  background: #4a7c2e;
  color: #fff;
}

.btn-export:hover { background: #3d6b24; transform: translateY(-1px); }

.btn-reset {
  background: #e07b39;
  color: #fff;
}

.btn-reset:hover { background: #c06020; transform: translateY(-1px); }

.action-desc p {
  font-size: 0.78rem;
  color: #8b4513;
  margin: 4px 0;
  opacity: 0.7;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.modal {
  background: #fffef7;
  border: 3px solid #8b4513;
  border-radius: 16px;
  padding: 32px;
  max-width: 360px;
  width: 100%;
  text-align: center;
  box-shadow: 8px 8px 0 #8b451340;
}

.modal-icon { font-size: 3rem; margin-bottom: 12px; }

.modal h3 {
  font-family: var(--pixel-font);
  color: #4a7c2e;
  margin: 0 0 10px;
}

.modal p {
  color: #8b4513;
  margin: 0 0 20px;
  font-size: 0.9rem;
}

.modal-btns {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.btn-danger {
  background: #c0392b;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  font-family: inherit;
  transition: all 0.2s;
}

.btn-danger:hover { background: #a93226; }

@media (max-width: 640px) {
  .level-content { flex-direction: column; align-items: flex-start; }
  .ring-wrap { align-self: center; }
  .stats-grid { grid-template-columns: 1fr 1fr; }
}
</style>
