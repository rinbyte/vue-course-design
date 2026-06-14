<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useScrollObserver } from '../composables/useScrollObserver.js'
import { useParticles } from '../composables/useParticles.js'

useScrollObserver()
const { burstParticles } = useParticles()

// 默认任务
const defaultTasks = [
  { id: 1, text: '完成春季种植计划', tag: '农场', priority: 'high', done: false },
  { id: 2, text: '与5位村民提升好感度到7心', tag: '社交', priority: 'medium', done: false },
  { id: 3, text: '探索矿井到40层', tag: '冒险', priority: 'high', done: true },
  { id: 4, text: '收集制作精炼铱的工具', tag: '制作', priority: 'low', done: false },
  { id: 5, text: '完成社区中心所有Bundle', tag: '农场', priority: 'high', done: false },
]

const tasks = ref([])

// 从 localStorage 加载
onMounted(() => {
  const saved = localStorage.getItem('stardew-tasks')
  if (saved) {
    try {
      tasks.value = JSON.parse(saved)
    } catch (e) {
      tasks.value = defaultTasks
    }
  } else {
    tasks.value = defaultTasks
  }
})

// 监听变化并保存到 localStorage
watch(tasks, (newTasks) => {
  localStorage.setItem('stardew-tasks', JSON.stringify(newTasks))
}, { deep: true })

const newTask = ref('')
const newTag = ref('农场')
const newPriority = ref('medium')
const filter = ref('全部')

const tags = ['农场', '社交', '冒险', '制作', '钓鱼', '采矿']
const priorities = { high: '🔴 高', medium: '🟡 中', low: '🟢 低' }

function addTask() {
  if (!newTask.value.trim()) return
  tasks.value.push({
    id: Date.now(),
    text: newTask.value.trim(),
    tag: newTag.value,
    priority: newPriority.value,
    done: false
  })
  newTask.value = ''
}

function deleteTask(id) {
  tasks.value = tasks.value.filter(t => t.id !== id)
}

function toggleDone(id, event) {
  const t = tasks.value.find(t => t.id === id)
  if (t) {
    t.done = !t.done
    // 完成时触发粒子庆祝
    if (t.done) {
      const el = event?.target?.closest('.task-item')
      burstParticles(el)
    }
  }
}

const filtered = computed(() => {
  if (filter.value === '全部') return tasks.value
  return tasks.value.filter(t => t.tag === filter.value)
})

const stats = computed(() => ({
  total: tasks.value.length,
  done: tasks.value.filter(t => t.done).length,
  pending: tasks.value.filter(t => !t.done).length,
  rate: tasks.value.length ? Math.round(tasks.value.filter(t => t.done).length / tasks.value.length * 100) : 0
}))
</script>

<template>
  <div class="todo">
    <div class="banner">
      <img
        src="https://stardewvalleywiki.com/mediawiki/images/thumb/a/a7/Farm.png/1200px-Farm.png"
        alt="Farm"
        class="banner-img"
      />
      <div class="banner-overlay">
        <h1>待办清单</h1>
        <p>规划你的星露谷生活</p>
      </div>
    </div>

    <div class="content">
      <!-- Stats -->
      <div class="stats-grid">
        <!-- 环形进度图 -->
        <div class="stat-card ring-card">
          <div class="ring-progress-wrap">
            <div
              class="ring-progress"
              :style="{
                background: stats.total > 0
                  ? 'conic-gradient(#ffd700 ' + stats.rate + '%, #e8e0d0 0%)'
                  : 'conic-gradient(#e8e0d0 100%, #e8e0d0 100%)'
              }"
            >
              <div class="ring-inner">
                <span class="ring-pct">{{ stats.rate }}%</span>
                <span class="ring-sub">完成率</span>
              </div>
            </div>
          </div>
        </div>
        <div class="stat-card">
          <span class="stat-num">{{ stats.total }}</span>
          <span class="stat-label">全部任务</span>
        </div>
        <div class="stat-card done">
          <span class="stat-num">{{ stats.done }}</span>
          <span class="stat-label">已完成</span>
        </div>
        <div class="stat-card pending">
          <span class="stat-num">{{ stats.pending }}</span>
          <span class="stat-label">进行中</span>
        </div>
      </div>

      <!-- Add Task -->
      <div class="add-form">
        <input
          v-model="newTask"
          class="task-input"
          placeholder="📝 输入新任务..."
          @keyup.enter="addTask"
        />
        <select v-model="newTag" class="task-select">
          <option v-for="t in tags" :key="t">{{ t }}</option>
        </select>
        <select v-model="newPriority" class="task-select">
          <option value="high">🔴 高</option>
          <option value="medium">🟡 中</option>
          <option value="low">🟢 低</option>
        </select>
        <button class="add-btn" @click="addTask">添加</button>
      </div>

      <!-- Filter -->
      <div class="filter-bar">
        <button
          v-for="f in ['全部', ...tags]"
          :key="f"
          :class="['filter-btn', { active: filter === f }]"
          @click="filter = f"
        >{{ f }}</button>
      </div>

      <!-- Task List -->
      <div class="tasks-list">
        <div
          v-for="t in filtered"
          :key="t.id"
          :class="['task-item', { done: t.done }]"
        >
          <span class="task-check" @click="toggleDone(t.id, $event)">
            {{ t.done ? '✅' : '⬜' }}
          </span>
          <div class="task-content">
            <span class="task-text">{{ t.text }}</span>
            <div class="task-meta">
              <span class="task-tag">{{ t.tag }}</span>
              <span class="task-priority" :style="{
                background: t.priority === 'high' ? '#e74c3c' : t.priority === 'medium' ? '#f39c12' : '#27ae60'
              }">{{ priorities[t.priority] }}</span>
            </div>
          </div>
          <button class="task-delete" @click="deleteTask(t.id)">🗑️</button>
        </div>

        <div v-if="filtered.length === 0" class="empty">
          {{ filter === '全部' ? '还没有任务，添加一个吧！' : '该分类下没有任务' }}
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
  max-width: 680px;
  margin: 0 auto;
  padding: 30px 20px 60px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.stat-card {
  text-align: center;
  background: #fff;
  border: 2px solid #d5c4a1;
  padding: 16px;
  border-radius: 14px;
}

.stat-num {
  display: block;
  font-size: 1.8rem;
  font-weight: 800;
  color: #1a1a1a;
}

.stat-label {
  color: #888;
  font-size: 0.8rem;
  letter-spacing: 1px;
}

.stat-card.done .stat-num { color: #27ae60; }
.stat-card.pending .stat-num { color: #e74c3c; }
.stat-card.rate .stat-num { color: #ffd700; }

/* 环形进度图 */
.ring-card {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
}

.ring-progress-wrap {
  width: 90px;
  height: 90px;
  position: relative;
}

.ring-progress {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.5s ease;
  box-shadow: 0 4px 12px rgba(139, 69, 19, 0.2);
}

.ring-inner {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: #fffef7;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.ring-pct {
  font-size: 1.1rem;
  font-weight: 800;
  color: #8b4513;
  line-height: 1;
}

.ring-sub {
  font-size: 0.65rem;
  color: #999;
  margin-top: 2px;
  letter-spacing: 1px;
}

.add-form {
  display: flex;
  gap: 10px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.task-input {
  flex: 1;
  min-width: 200px;
  padding: 12px 16px;
  font-size: 0.9rem;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  outline: none;
  background: #fff;
  color: #1a1a1a;
  transition: border-color 0.3s;
}

.task-input:focus { border-color: #8b4513; }
.task-input::placeholder { color: #999; }

.task-select {
  padding: 10px 12px;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  outline: none;
  background: #fff;
  color: #1a1a1a;
  font-size: 0.85rem;
  cursor: pointer;
}

.add-btn {
  padding: 12px 24px;
  background: #8b4513;
  color: #ffd700;
  border-radius: 14px;
  font-weight: 600;
  letter-spacing: 2px;
  font-family: var(--body-font);
  transition: all 0.3s;
}

.add-btn:hover {
  background: #ffd700;
  color: #1a1a1a;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.filter-btn {
  padding: 6px 14px;
  font-size: 0.8rem;
  background: #fff;
  border: 1px solid #d5c4a1;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.3s;
  color: #666;
}

.filter-btn.active,
.filter-btn:hover {
  background: #8b4513;
  border-color: #8b4513;
  color: #ffd700;
}

.tasks-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fff;
  border: 2px solid #d5c4a1;
  border-left: 4px solid #4a7c2e;
  padding: 14px 16px;
  border-radius: 14px;
  transition: all 0.3s;
}

.task-item:hover { border-color: #8b4513; }
.task-item.done { opacity: 0.5; border-left-color: #27ae60; }
.task-item.done .task-text { text-decoration: line-through; }

.task-check {
  cursor: pointer;
  font-size: 1.3rem;
  flex-shrink: 0;
}

.task-content { flex: 1; }

.task-text {
  display: block;
  color: #1a1a1a;
  font-size: 0.9rem;
  margin-bottom: 6px;
}

.task-meta { display: flex; gap: 6px; }

.task-tag {
  background: rgba(74,124,46,0.1);
  color: #4a7c2e;
  padding: 2px 8px;
  font-size: 0.7rem;
  border: 1px solid #4a7c2e;
  border-radius: 14px;
}

.task-priority {
  color: #fff;
  padding: 2px 8px;
  font-size: 0.7rem;
  border-radius: 0;
}

.task-delete {
  opacity: 0.4;
  background: none;
  font-size: 1.1rem;
  transition: opacity 0.3s;
}

.task-delete:hover { opacity: 1; }

.empty {
  text-align: center;
  color: #999;
  padding: 40px 0;
  font-size: 0.95rem;
}


@media (max-width: 480px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .add-form { flex-direction: column; }
  .task-input, .task-select, .add-btn { width: 100%; }
}
</style>
