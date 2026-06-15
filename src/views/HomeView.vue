<script setup>
import { RouterLink } from 'vue-router'
import { onMounted, computed } from 'vue'
import { useCountUp } from '../composables/useCountUp.js'
import { useFavorites } from '../composables/useFavorites.js'
import { villagers } from '../data/villagers.js'
import { foods } from '../data/foods.js'
import { fish } from '../data/fish.js'

const { observeCountUpElements } = useCountUp()
const { counts } = useFavorites()

onMounted(() => {
  observeCountUpElements()
})

const features = [
  { zh: '经营农场', en: 'Farm' },
  { zh: '结交 NPC', en: 'Villagers' },
  { zh: '节日活动', en: 'Festivals' },
  { zh: '探索矿洞', en: 'Mines' },
  { zh: '钓鱼生活', en: 'Fishing' },
  { zh: '结婚生子', en: 'Family' },
  { zh: '烹饪料理', en: 'Cooking' },
  { zh: '四季采集', en: 'Foraging' },
]

// 今日推荐
const todayVillager = computed(() => villagers[Math.floor(Math.random() * villagers.length)])
const todayFood = computed(() => foods[Math.floor(Math.random() * foods.length)])
const todayFish = computed(() => fish[Math.floor(Math.random() * fish.length)])

// 添加滚动动画支持
onMounted(() => {
  // 使用 IntersectionObserver 实现滚动渐显
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view')
      }
    })
  }, { threshold: 0.1 })

  // 观察所有需要动画的元素
  document.querySelectorAll('.scroll-animate').forEach(el => {
    observer.observe(el)
  })
})

// 统计数据
const stats = computed(() => [
  { label: 'NPC 总数', value: villagers.length, icon: '👥' },
  { label: '料理总数', value: foods.length, icon: '🍳' },
  { label: '鱼类总数', value: fish.length, icon: '🎣' },
  { label: '节日总数', value: 21, icon: '🎉' },
  { label: '我的收藏', value: counts.value.total, icon: '🧡' },
])
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero scroll-animate">
      <div class="clouds-layer">
        <div class="cloud cloud-1"></div>
        <div class="cloud cloud-2"></div>
        <div class="cloud cloud-3"></div>
      </div>
      <img
        src="https://stardewvalleywiki.com/mediawiki/images/thumb/a/a7/Intro.png/1200px-Intro.png"
        alt="星露谷物语农场"
        class="hero-img"
      />
      <div class="hero-overlay">
        <h1 class="hero-title">星露谷物语</h1>
        <p class="hero-sub">Stardew Valley · 你的第二人生</p>
        <p class="hero-desc">继承爷爷的旧农场，开启一段充满惊喜的田园之旅</p>
        <div class="hero-btns">
          <RouterLink to="/discover" class="btn primary">认识 NPC &#x1F33F;</RouterLink>
          <RouterLink to="/price-guide" class="btn outline">价格指南 &#x1F4B0;</RouterLink>
        </div>
      </div>
    </section>

    <!-- 🌟 今日推荐 -->
    <section class="recommend-section scroll-animate">
      <div class="section-inner">
        <h2 class="section-title">🌟 今日推荐</h2>
        <div class="recommend-grid">
          <RouterLink to="/discover" class="rec-card">
            <div class="rec-badge">👥 今日 NPC</div>
            <img :src="todayVillager.avatar" :alt="todayVillager.zh" class="rec-avatar" />
            <h3 class="rec-name">{{ todayVillager.zh }}</h3>
            <p class="rec-sub">{{ todayVillager.name }}</p>
            <p class="rec-birthday">🎂 {{ todayVillager.birthday }}</p>
          </RouterLink>
          <RouterLink to="/food" class="rec-card">
            <div class="rec-badge">🍳 今日料理</div>
            <img :src="todayFood.image" :alt="todayFood.zh" class="rec-food-img" />
            <h3 class="rec-name">{{ todayFood.zh }}</h3>
            <p class="rec-sub">{{ todayFood.desc }}</p>
            <div v-if="todayFood.buffs && todayFood.buffs.length" class="rec-buffs">
              <span v-for="b in todayFood.buffs" :key="b" class="buff-tag">{{ b }}</span>
            </div>
          </RouterLink>
          <RouterLink to="/price-guide" class="rec-card">
            <div class="rec-badge">🎣 今日鱼类</div>
            <img :src="todayFish.image" :alt="todayFish.name" class="rec-fish-img" />
            <h3 class="rec-name">{{ todayFish.name }}</h3>
            <p class="rec-sub">{{ todayFish.en }}</p>
            <p class="rec-meta">📍 {{ todayFish.location }} · 难度 {{ todayFish.difficulty }}</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 数据概览 -->
    <section class="stats-section scroll-animate">
      <div class="section-inner">
        <h2 class="section-title">📊 数据统计</h2>
        <div class="stats-grid">
          <div v-for="s in stats" :key="s.label" class="stat-card">
            <span class="stat-icon">{{ s.icon }}</span>
            <div class="stat-value count-up" :data-target="s.value">0</div>
            <div class="stat-label">{{ s.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="intro scroll-animate">
      <div class="intro-inner">
        <h2 class="intro-title">关于星露谷物语</h2>
        <div class="intro-content">
          <p class="intro-text">
            《星露谷物语》（Stardew Valley）是由独立开发者 Eric Barone（ConcernedApe）独自耗时四年打造的开放乡村模拟角色扮演游戏。
            你将扮演一个被城市生活压得喘不过气的年轻人，在爷爷去世后继承了他在星露谷的旧农场。
          </p>
          <p class="intro-text">
            在这里，你可以<strong>开垦荒地、种植作物、饲养动物</strong>，体验从一颗种子到丰收的喜悦；
            可以<strong>深入矿洞、挖掘矿石、与怪物战斗</strong>，探索地下世界的秘密。
            可以<strong>结交三十多位性格各异的村民</strong>，了解他们的故事，甚至找到你的另一半组建家庭；
            还可以<strong>钓鱼、烹饪、参加四季节日</strong>，感受小镇生活的温馨与热闹。
          </p>
          <p class="intro-text highlight-text">
            没有强制目标，没有时间压力。你想怎么过，就怎么过——这就是属于你的星露谷。
          </p>
        </div>
      </div>
    </section>

    <section class="features scroll-animate">
      <h2 class="section-title">游戏特色</h2>
      <div class="features-grid">
        <RouterLink
          v-for="f in features"
          :key="f.en"
          :to="f.en === 'Villagers' ? '/discover' : f.en === 'Cooking' ? '/food' : '/'"
          class="feature-card"
        >
          <span class="feature-zh">{{ f.zh }}</span>
          <span class="feature-en">{{ f.en }}</span>
        </RouterLink>
      </div>
    </section>

    <section class="links scroll-animate">
      <h2 class="section-title">快速导航</h2>
      <div class="links-grid">
        <RouterLink to="/discover" class="link-card">
          <span class="link-name">NPC 图鉴</span>
          <span class="link-desc">33位 NPC 完整资料</span>
        </RouterLink>
        <RouterLink to="/food" class="link-card">
          <span class="link-name">食谱大全</span>
          <span class="link-desc">50+道美食食谱</span>
        </RouterLink>
        <RouterLink to="/price-guide" class="link-card">
          <span class="link-name">价格指南</span>
          <span class="link-desc">农作物·矿石·鱼类售价</span>
        </RouterLink>
        <RouterLink to="/farm-profit" class="link-card highlight">
          <span class="link-name">农场收益分析</span>
          <span class="link-desc">计算种植利润</span>
        </RouterLink>
        <RouterLink to="/gift-helper" class="link-card highlight">
          <span class="link-name">NPC送礼助手</span>
          <span class="link-desc">找到最合适的礼物</span>
        </RouterLink>
        <RouterLink to="/farm-planner" class="link-card highlight">
          <span class="link-name">农场规划器</span>
          <span class="link-desc">规划农场布局</span>
        </RouterLink>
        <RouterLink to="/calendar" class="link-card">
          <span class="link-name">节日日历</span>
          <span class="link-desc">四季节日活动一览</span>
        </RouterLink>
        <RouterLink to="/todo" class="link-card">
          <span class="link-name">待办清单</span>
          <span class="link-desc">规划你的农场生活</span>
        </RouterLink>
        <RouterLink to="/favorites" class="link-card highlight">
          <span class="link-name">我的收藏</span>
          <span class="link-desc">收藏你喜欢的 NPC 和料理</span>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {}

/* Hero */
.clouds-layer { position: absolute; inset: 0; overflow: hidden; z-index: 2; pointer-events: none; }
.cloud { position: absolute; background: rgba(255,255,255,0.25); border-radius: 50%; filter: blur(12px); }
.cloud-1 { width: 200px; height: 80px; top: 15%; left: -200px; animation: floatCloud 18s linear infinite; }
.cloud-2 { width: 280px; height: 100px; top: 30%; left: -280px; animation: floatCloud 22s linear infinite; animation-delay: 5s; opacity: 0.7; }
.cloud-3 { width: 160px; height: 60px; top: 8%; left: -160px; animation: floatCloud 15s linear infinite; animation-delay: 10s; opacity: 0.4; }
@keyframes floatCloud { 0% { transform: translateX(0); } 100% { transform: translateX(calc(100vw + 300px)); } }

.hero { width: 100vw; height: 520px; margin-left: calc(50% - 50vw); position: relative; overflow: hidden; }
.hero-img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.45) saturate(0.6); position: relative; z-index: 1; }
.hero-overlay { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 0 20px; z-index: 3; }
.hero-title { font-family: var(--pixel-font); color: #ffd700; text-shadow: 3px 3px 0 #8b4513, 6px 6px 0 rgba(0,0,0,0.3), -1px -1px 0 #5d3a1a, 1px -1px 0 #5d3a1a, -1px 1px 0 #5d3a1a, 1px 1px 0 #5d3a1a; letter-spacing: 8px; margin-bottom: 16px; font-size: 5rem; line-height: 1.1; -webkit-text-stroke: 2px #5d3a1a; position: relative; animation: heroBreath 3s ease-in-out infinite; }
@keyframes heroBreath { 0%, 100% { transform: scale(1); text-shadow: 3px 3px 0 #8b4513, 6px 6px 0 rgba(0,0,0,0.3), -1px -1px 0 #5d3a1a, 1px -1px 0 #5d3a1a, -1px 1px 0 #5d3a1a, 1px 1px 0 #5d3a1a, 0 0 15px rgba(255,215,0,0.3); } 50% { transform: scale(1.03); text-shadow: 3px 3px 0 #8b4513, 6px 6px 0 rgba(0,0,0,0.3), -1px -1px 0 #5d3a1a, 1px -1px 0 #5d3a1a, -1px 1px 0 #5d3a1a, 1px 1px 0 #5d3a1a, 0 0 30px rgba(255,215,0,0.6), 0 0 50px rgba(255,215,0,0.3); } }
.hero-title::before, .hero-title::after { content: '🌿'; position: absolute; top: 50%; transform: translateY(-50%); font-size: 3rem; filter: drop-shadow(2px 2px 2px rgba(0,0,0,0.5)); animation: leafSway 4s ease-in-out infinite; }
.hero-title::before { left: -60px; }
.hero-title::after { right: -60px; animation-direction: reverse; }
@keyframes leafSway { 0%, 100% { transform: translateY(-50%) rotate(0deg); } 50% { transform: translateY(-55%) rotate(5deg); } }
.hero-sub { color: #ffd700; font-size: 1.2rem; margin-bottom: 10px; font-style: italic; text-shadow: 2px 2px 4px #000, 0 0 10px rgba(255,215,0,0.3); font-weight: 600; animation: subGlow 3s ease-in-out infinite; }
@keyframes subGlow { 0%, 100% { text-shadow: 2px 2px 4px #000, 0 0 10px rgba(255,215,0,0.3); } 50% { text-shadow: 2px 2px 4px #000, 0 0 20px rgba(255,215,0,0.6); } }
.hero-desc { color: #f5deb3; font-size: 1rem; margin-bottom: 30px; text-shadow: 1px 1px 3px #000, 0 0 8px rgba(0,0,0,0.5); font-weight: 500; }
.hero-btns { display: flex; gap: 15px; flex-wrap: wrap; justify-content: center; }
.btn { display: inline-block; padding: 12px 30px; font-size: 0.9rem; font-weight: 700; letter-spacing: 2px; border: 2px solid; border-radius: 8px; transition: all 0.3s; font-family: var(--body-font); }
.btn.primary { background: #8b4513; border-color: #ffd700; color: #ffd700; }
.btn.primary:hover { background: #ffd700; color: #1a1a1a; box-shadow: 0 0 20px rgba(255,215,0,0.4); }
.btn.outline { background: transparent; border-color: rgba(255,255,255,0.4); color: #e8e0d0; }
.btn.outline:hover { background: rgba(255,255,255,0.15); border-color: #ffd700; color: #ffd700; }

/* Section shared */
.section-inner { max-width: 960px; margin: 0 auto; }
.section-title { font-family: var(--body-font); color: #8b4513; letter-spacing: 4px; margin-bottom: 28px; font-size: 1.6rem; text-align: center; }

/* 今日推荐 */
.recommend-section { padding: 50px 30px; background: linear-gradient(180deg, transparent, rgba(74,124,46,0.06), transparent); }
.recommend-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.rec-card {
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 16px;
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  transition: all 0.35s;
  position: relative;
  overflow: hidden;
}
.rec-card:hover {
  border-color: #ffd700;
  transform: translateY(-6px);
  box-shadow: 0 10px 30px rgba(139,69,19,0.18);
}
.rec-badge {
  background: linear-gradient(135deg, #4a7c2e, #6ba03a);
  color: #ffd700;
  padding: 4px 14px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1px;
  align-self: flex-start;
  box-shadow: 0 2px 8px rgba(74,124,46,0.3);
}
.rec-avatar {
  width: 80px;
  height: 80px;
  object-fit: contain;
  border: 3px solid #d2b48c;
  border-radius: 50%;
  background: #fff8e7;
  image-rendering: pixelated;
}
.rec-food-img {
  width: 72px;
  height: 72px;
  object-fit: contain;
  image-rendering: pixelated;
}
.rec-fish-img {
  width: 72px;
  height: 72px;
  object-fit: contain;
  image-rendering: pixelated;
}
.rec-name { color: #1a1a1a; font-size: 1.1rem; font-weight: 700; font-family: var(--body-font); }
.rec-sub { color: #888; font-size: 0.8rem; }
.rec-birthday { color: #4a7c2e; font-size: 0.82rem; font-weight: 600; }
.rec-meta { color: #8b4513; font-size: 0.8rem; }
.rec-buffs { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; }
.buff-tag {
  background: rgba(74,124,46,0.1);
  color: #4a7c2e;
  padding: 2px 8px;
  font-size: 0.68rem;
  border-radius: 10px;
  border: 1px solid #4a7c2e;
}

/* 数据统计 */
.stats-section { padding: 40px 30px 50px; }
.stats-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
.stat-card {
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 16px;
  padding: 24px 16px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: all 0.3s;
}
.stat-card:hover { border-color: #8b4513; transform: translateY(-3px); box-shadow: 0 6px 20px rgba(139,69,19,0.12); }
.stat-icon { font-size: 1.8rem; }
.stat-value {
  font-family: var(--pixel-font);
  color: #4a7c2e;
  font-size: 1.8rem;
  font-weight: 700;
  line-height: 1;
}
.stat-label { color: #888; font-size: 0.8rem; font-weight: 600; letter-spacing: 1px; }

/* Intro */
.intro { max-width: 800px; margin: 0 auto; padding: 50px 30px; }
.intro-inner { background: #fff; border: 2px solid #d5c4a1; border-radius: 16px; padding: 40px 36px; box-shadow: var(--shadow); }
.intro-title { font-family: var(--body-font); color: #4a7c2e; font-size: 1.6rem; letter-spacing: 3px; margin-bottom: 24px; text-align: center; position: relative; }
.intro-title::after { content: ''; display: block; width: 60px; height: 3px; background: linear-gradient(to right, transparent, #4a7c2e, transparent); margin: 10px auto 0; border-radius: 2px; }
.intro-content { display: flex; flex-direction: column; gap: 16px; }
.intro-text { font-size: 0.95rem; line-height: 1.9; color: #444; text-indent: 2em; }
.intro-text strong { color: #4a7c2e; font-weight: 600; }
.highlight-text { text-align: center; text-indent: 0 !important; color: #8b4513; font-weight: 600; font-size: 1.02rem; padding: 12px 20px; background: rgba(255,215,0,0.08); border-left: 4px solid #ffd700; border-radius: 0 8px 8px 0; }

/* Features */
.features { max-width: 960px; margin: 0 auto; padding: 50px 30px; }
.features-grid { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
.feature-card { display: flex; align-items: center; gap: 8px; padding: 10px 20px; background: rgba(255,255,255,0.28); border: 2px solid rgba(255,255,255,0.5); border-radius: 14px; backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); text-decoration: none; transition: all 0.3s; cursor: pointer; }
.feature-card:hover { background: rgba(255,255,255,0.55); border-color: rgba(255,215,0,0.8); transform: translateY(-2px); box-shadow: 0 4px 14px rgba(0,0,0,0.15); }
.feature-zh { color: #fff; font-weight: 600; font-size: 0.88rem; letter-spacing: 1px; font-family: var(--body-font); text-shadow: 0 1px 3px rgba(0,0,0,0.5); }
.feature-en { color: rgba(255,255,255,0.6); font-size: 0.72rem; }

/* Links */
.links { max-width: 960px; margin: 0 auto; padding: 50px 30px; }
.links-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.link-card { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 28px 20px; background: #fff; border: 2px solid #d5c4a1; border-radius: 14px; text-align: center; text-decoration: none; transition: all 0.3s; }
.link-card:hover { border-color: #8b4513; transform: translateY(-4px); box-shadow: 0 6px 22px rgba(139,69,19,0.15); }
.link-card.highlight { border-color: rgba(255,215,0,0.5); background: linear-gradient(135deg, #fff, #fffef0); }
.link-name { color: #1a1a1a; font-weight: 700; font-size: 1rem; letter-spacing: 2px; font-family: var(--body-font); }
.link-desc { color: #888; font-size: 0.82rem; }

/* Responsive */
@media (max-width: 768px) {
  .hero { height: 400px; }
  .hero-title { letter-spacing: 5px; font-size: 2rem; }
  .hero-sub { font-size: 1rem; }
  .recommend-grid { grid-template-columns: 1fr; }
  .stats-grid { grid-template-columns: repeat(3, 1fr); }
  .links-grid { grid-template-columns: repeat(2, 1fr); }
  .features, .links, .recommend-section, .stats-section { padding: 35px 18px; }
  .intro-inner { padding: 28px 20px; }
  .intro-text { font-size: 0.9rem; }
}
@media (max-width: 480px) {
  .links-grid { grid-template-columns: 1fr; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
