<script setup>
import { ref, computed, watch } from 'vue'
import { useScrollObserver } from '../composables/useScrollObserver.js'

const currentSeason = ref('spring')

// 季节颜色配置
const seasonColors = {
  spring: { bg: '#f0f8e8', accent: '#6ab04c', light: '#c8e6c9' },
  summer: { bg: '#fff8e7', accent: '#f39c12', light: '#fff3cd' },
  fall:   { bg: '#fef6e8', accent: '#e67e22', light: '#ffe0b2' },
  winter: { bg: '#e8f4fc', accent: '#3498db', light: '#cdeaf7' },
}

// 当前季节颜色（响应式）
const seasonColor = computed(() => seasonColors[currentSeason.value] || seasonColors.spring)

// 内容淡出/淡入状态
const contentVisible = ref(true)
const currentSeasonKey = ref('spring')

// 切换季节动画
function switchSeason(key) {
  if (key === currentSeason.value) return
  // 1. 淡出
  contentVisible.value = false
  // 2. 等待淡出完成（0.25s）后切换内容
  setTimeout(() => {
    currentSeason.value = key
    currentSeasonKey.value = key
    // 3. 淡入
    contentVisible.value = true
  }, 250)
}

const seasons = {
  spring: {
    zh: '春季',
    icon: '🌸',
    days: 28,
    color: '#6ab04c',
    festivals: [
      { day: 13, name: 'Egg Festival 彩蛋节', zh: '彩蛋节', time: '9:00 镇广场', desc: '收集彩蛋比赛，找到最多彩蛋的玩家获胜，可获得独特奖励。' },
      { day: 24, name: 'Flower Dance 花舞节', zh: '花舞节', time: '9:00 煤矿林', desc: '镇民们在草地跳舞。需要邀请一位舞伴。' },
    ]
  },
  summer: {
    zh: '夏季',
    icon: '☀️',
    days: 28,
    color: '#f39c12',
    festivals: [
      { day: 11, name: 'Luau 夏威夷宴会', zh: '夏威夷宴会', time: '9:00 海滩', desc: '带上你最棒的料理加入镇民的夏威夷派对。州长会品尝汤！' },
      { day: 28, name: 'Moonlight Jellies 月光水母节', zh: '月光水母节', time: '22:00 海滩', desc: '乘船观赏月光水母沿河漂流，治愈心灵。' },
    ]
  },
  fall: {
    zh: '秋季',
    icon: '🍂',
    days: 28,
    color: '#e67e22',
    festivals: [
      { day: 16, name: 'Stardew Valley Fair 星露谷博览会', zh: '星露谷博览会', time: '9:00 镇广场', desc: '一年一度的大展会！参加展览比赛、迷你游戏，收集星露谷徽章。' },
      { day: 27, name: 'Spirits Eve 万灵节', zh: '万灵节', time: '22:00 市政厅', desc: '在迷宫里探索，有机会获得独特戒指。' },
    ]
  },
  winter: {
    zh: '冬季',
    icon: '❄️',
    days: 28,
    color: '#3498db',
    festivals: [
      { day: 8, name: 'Festival of Ice 冰雪节', zh: '冰雪节', time: '9:00 煤矿林', desc: '冰雕比赛、雪球游戏，还有冰制家具可以购买。' },
      { day: 25, name: 'Feast of the Winter Star 冬星宴', zh: '冬星宴', time: '9:00 镇广场', desc: '星露谷最重要的节日！与镇民交换礼物，镇长会公布你的秘密星礼人。' },
    ]
  },
}

const birthdayNote = {
  spring: ['Alex 14', 'Haley 14', 'Maru 19', 'Emily 27'],
  summer: ['Leah 21', 'Sam 17', 'Demetrius 19', 'Jas 4', 'Sandy 3', 'Kent 4'],
  fall: ['Elliott 5', 'Abigail 13', 'Penny 2', 'Leona 30'],
  winter: ['Harvey 14', 'Evelyn 14', 'George 24', 'Sebastian 10', 'Clint 26'],
}

useScrollObserver()
</script>

<template>
  <div class="calendar">
    <div class="banner">
      <img
        src="https://stardewvalleywiki.com/mediawiki/images/thumb/e/e5/Calendar.png/1200px-Calendar.png"
        alt="Calendar"
        class="banner-img"
      />
      <div class="banner-overlay">
        <h1>节日日历</h1>
        <p>四季节日与生日一览</p>
      </div>
    </div>

    <div class="content">
      <!-- Season Tabs -->
      <div class="season-tabs">
        <button
          v-for="(data, key) in seasons"
          :key="key"
          :class="['season-tab', { active: currentSeason === key }]"
          :style="currentSeason === key ? { background: data.color } : {}"
          @click="switchSeason(key)"
        >
          <span>{{ data.icon }}</span>
          <span>{{ data.zh }}</span>
        </button>
      </div>

      <!--
        内容切换区：整个内容随季节淡入淡出
        使用 :key 强制重新渲染 + Transition 实现淡入淡出
      -->
      <Transition name="season-fade" mode="out-in">
        <div
          :key="currentSeasonKey"
          class="season-card"
          :style="{
            '--season-bg': seasonColor.bg,
            '--season-accent': seasonColor.accent,
            '--season-light': seasonColor.light,
          }"
        >
          <div
            class="season-header"
            :style="{ borderColor: seasons[currentSeason].color }"
          >
            <h2>{{ seasons[currentSeason].icon }} {{ seasons[currentSeason].zh }}</h2>
            <p>共 {{ seasons[currentSeason].days }} 天</p>
          </div>

          <!-- Festivals -->
          <h3 class="subsection-title">🎉 节日活动</h3>
          <div class="festival-list">
            <div
              v-for="f in seasons[currentSeason].festivals"
              :key="f.day"
              class="festival-item scroll-animate"
            >
              <div class="festival-day">{{ f.day }}日</div>
              <div class="festival-info">
                <h4>{{ f.zh }}</h4>
                <p class="festival-en">{{ f.name }}</p>
                <p class="festival-time">⏰ {{ f.time }}</p>
                <p class="festival-desc">{{ f.desc }}</p>
              </div>
            </div>
          </div>

          <!-- Birthdays -->
          <h3 class="subsection-title">🎂 本季生日</h3>
          <div class="birthday-list">
            <span
              v-for="b in birthdayNote[currentSeason]"
              :key="b"
              class="birthday-tag scroll-animate"
            >{{ b }}</span>
          </div>
        </div>
      </Transition>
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
  max-width: 760px;
  margin: 0 auto;
  padding: 30px 20px 60px;
}

/* ============================================
   🌈 季节切换动画
   ============================================ */

/* TransitionGroup 动画：淡入淡出 */
.season-fade-enter-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.season-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.season-fade-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.season-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.season-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 24px;
  justify-content: center;
  flex-wrap: wrap;
}

.season-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 24px;
  font-size: 0.9rem;
  font-weight: 600;
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.4s ease;
  font-family: var(--body-font);
  color: #1a1a1a;
  letter-spacing: 2px;
}

.season-tab:hover,
.season-tab.active {
  border-color: transparent;
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

/* ============================================
   🃏 季节卡片（随季节切换颜色）
   ============================================ */
.season-card {
  background: var(--season-bg);
  border: 2px solid var(--season-light);
  padding: 28px;
  border-radius: 14px;
  transition: background 0.5s ease, border-color 0.5s ease;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
}

.season-header {
  border-bottom: 3px solid;
  padding-bottom: 14px;
  margin-bottom: 24px;
  transition: border-color 0.5s ease;
}

.season-header h2 {
  font-family: var(--body-font);
  color: var(--season-accent);
  font-size: 1.5rem;
  letter-spacing: 3px;
  transition: color 0.5s ease;
}

.season-header p {
  color: #888;
  font-size: 0.85rem;
  margin-top: 4px;
}

.subsection-title {
  font-family: var(--body-font);
  color: var(--season-accent);
  font-size: 1.1rem;
  letter-spacing: 2px;
  margin-bottom: 16px;
  margin-top: 24px;
  transition: color 0.5s ease;
}

.subsection-title:first-of-type { margin-top: 0; }

.festival-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.festival-item {
  display: flex;
  gap: 16px;
  background: rgba(255,255,255,0.7);
  border: 1px solid var(--season-light);
  padding: 16px;
  border-radius: 14px;
  transition: background 0.5s ease, border-color 0.5s ease;
}

.festival-day {
  font-family: var(--body-font);
  color: #ffd700;
  background: var(--season-accent);
  padding: 8px 14px;
  font-size: 0.9rem;
  font-weight: 700;
  border-radius: 14px;
  height: fit-content;
  flex-shrink: 0;
  letter-spacing: 1px;
  transition: background 0.5s ease;
}

.festival-info h4 {
  color: #1a1a1a;
  font-size: 1rem;
  margin-bottom: 4px;
}

.festival-en {
  color: #888;
  font-size: 0.78rem;
  margin-bottom: 6px;
}

.festival-time {
  color: var(--season-accent);
  font-size: 0.82rem;
  margin-bottom: 6px;
  font-weight: 600;
  transition: color 0.5s ease;
}

.festival-desc {
  color: #555;
  font-size: 0.88rem;
  line-height: 1.6;
}

.birthday-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.birthday-tag {
  background: rgba(255,255,255,0.8);
  color: var(--season-accent);
  padding: 4px 12px;
  font-size: 0.82rem;
  border: 1px solid var(--season-accent);
  border-radius: 14px;
  font-weight: 600;
  transition: all 0.5s ease;
}
</style>
