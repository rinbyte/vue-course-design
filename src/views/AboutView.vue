<script setup>
import { ref } from 'vue'

const form = ref({ name: '', message: '' })
const submitted = ref(false)

function submit() {
  if (!form.value.name || !form.value.message) return
  submitted.value = true
  setTimeout(() => { submitted.value = false; form.value = { name: '', message: '' } }, 3000)
}

const features = [
  { icon: '🌾', title: '自由农场', desc: '种植作物、养殖动物，打造专属农场' },
  { icon: '👥', title: '深度社交', desc: '32位独特村民，可结婚生子' },
  { icon: '🏹', title: '冒险探索', desc: '矿井深处、沙漠、神秘岛屿' },
  { icon: '🗓️', title: '四季更替', desc: '不同季节不同玩法，活动丰富' },
  { icon: '🎵', title: '音乐享受', desc: '每个地点都有独特的背景音乐' },
  { icon: '💾', title: '存档自由', desc: '支持多存档，随时开始新生活' },
]

const seasons = [
  { icon: '🌸', zh: '春季', en: 'Spring', days: 28, color: '#6ab04c', desc: '万物复苏，适合种植草莓等春季作物' },
  { icon: '☀️', zh: '夏季', en: 'Summer', days: 28, color: '#f39c12', desc: '阳光明媚，适合种植蓝莓、番茄等夏季作物' },
  { icon: '🍂', zh: '秋季', en: 'Fall', days: 28, color: '#e67e22', desc: '丰收季节，适合种植南瓜、蔓越莓等' },
  { icon: '❄️', zh: '冬季', en: 'Winter', days: 28, color: '#3498db', desc: '冰天雪地，适合挖矿、钓鱼或陪村民' },
]
</script>

<template>
  <div class="about">
    <div class="banner">
      <img
        src="https://stardewvalleywiki.com/mediawiki/images/thumb/a/a7/Intro.png/1200px-Intro.png"
        alt="About"
        class="banner-img"
      />
      <div class="banner-overlay">
        <h1>关于游戏</h1>
        <p>Stardew Valley · 星露谷物语</p>
      </div>
    </div>

    <div class="content">
      <!-- Intro -->
      <div class="about-section">
        <h2>🌾 关于星露谷物语</h2>
        <p class="about-text">
          <strong>星露谷物语</strong>（Stardew Valley）是由独立开发者 <strong>ConcernedApe</strong>
         （Eric Barone）开发的开放式乡村生活 RPG 游戏。玩家继承爷爷的农场，开启一段充满惊喜的田园之旅。
        </p>
        <div class="info-grid">
          <div class="info-card">
            <span class="info-label">开发者</span>
            <span class="info-value">ConcernedApe</span>
          </div>
          <div class="info-card">
            <span class="info-label">发布平台</span>
            <span class="info-value">PC / Mobile / Console</span>
          </div>
          <div class="info-card">
            <span class="info-label">游戏类型</span>
            <span class="info-value">农场模拟 RPG</span>
          </div>
          <div class="info-card">
            <span class="info-label">发布时间</span>
            <span class="info-value">2016年2月</span>
          </div>
          <div class="info-card">
            <span class="info-label">村民数量</span>
            <span class="info-value">32+ 位</span>
          </div>
          <div class="info-card">
            <span class="info-label">食谱数量</span>
            <span class="info-value">50+ 道</span>
          </div>
        </div>
      </div>

      <!-- Features -->
      <div class="about-section">
        <h2>🎮 游戏特色</h2>
        <div class="features-grid">
          <div v-for="f in features" :key="f.title" class="feature-card">
            <span class="feature-icon">{{ f.icon }}</span>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>

      <!-- Seasons -->
      <div class="about-section">
        <h2>🌿 四季概览</h2>
        <div class="season-cards">
          <div
            v-for="s in seasons"
            :key="s.en"
            class="season-card"
          >
            <div class="season-icon">{{ s.icon }}</div>
            <div class="season-body">
              <h3>{{ s.zh }} <small>{{ s.en }}</small></h3>
              <p class="season-desc">{{ s.desc }}</p>
              <p class="season-days">共 {{ s.days }} 天</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact -->
      <div class="about-section">
        <h2>📩 留言反馈</h2>
        <p class="contact-text">对网站有任何建议？欢迎留言！</p>
        <div class="contact-form">
          <input
            v-model="form.name"
            type="text"
            class="form-input"
            placeholder="你的名字"
          />
          <textarea
            v-model="form.message"
            class="form-textarea"
            placeholder="写下你的留言..."
            rows="4"
          ></textarea>
          <button class="submit-btn" @click="submit">
            {{ submitted ? '✅ 发送成功！' : '发送留言' }}
          </button>
        </div>
      </div>

      <div class="back-home">
        <RouterLink to="/" class="home-link">← 返回首页</RouterLink>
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
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 20px 60px;
}

.about-section {
  margin-bottom: 50px;
}

h2 {
  font-family: var(--body-font);
  color: #8b4513;
  letter-spacing: 4px;
  border-bottom: 2px solid #d5c4a1;
  padding-bottom: 10px;
  margin-bottom: 20px;
  font-size: 1.6rem;
}

.about-text {
  color: #555;
  margin-bottom: 20px;
  font-size: 0.95rem;
  line-height: 1.9;
}

.about-text strong { color: #8b4513; }

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 10px;
}

.info-card {
  text-align: center;
  background: #fff;
  border: 2px solid #d5c4a1;
  padding: 14px;
  border-radius: 14px;
}

.info-label {
  display: block;
  color: #999;
  font-size: 0.75rem;
  letter-spacing: 1px;
  margin-bottom: 4px;
}

.info-value {
  color: #1a1a1a;
  font-size: 0.9rem;
  font-weight: 600;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.feature-card {
  text-align: center;
  background: #fff;
  border: 2px solid #d5c4a1;
  padding: 22px;
  border-radius: 14px;
  transition: all 0.3s;
}

.feature-card:hover {
  border-color: #8b4513;
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(139,69,19,0.12);
}

.feature-icon {
  display: block;
  font-size: 2.2rem;
  margin-bottom: 10px;
}

.feature-card h3 {
  color: #1a1a1a;
  margin-bottom: 8px;
  font-size: 1rem;
}

.feature-card p {
  color: #666;
  font-size: 0.82rem;
}

.season-cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.season-card {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  background: #fff;
  border: 2px solid #d5c4a1;
  padding: 18px;
  border-radius: 14px;
  transition: border-color 0.3s;
}

.season-card:hover { border-color: #8b4513; }

.season-icon { font-size: 2rem; flex-shrink: 0; }

.season-body { flex: 1; }

.season-body h3 {
  color: #1a1a1a;
  margin-bottom: 8px;
  font-size: 1.05rem;
}

.season-body h3 small {
  color: #999;
  font-weight: 400;
  margin-left: 6px;
  font-size: 0.75rem;
}

.season-desc {
  color: #555;
  font-size: 0.88rem;
  margin-bottom: 5px;
  line-height: 1.6;
}

.season-days {
  color: #8b4513;
  font-size: 0.82rem;
  font-weight: 600;
}

.contact-text {
  color: #888;
  margin-bottom: 16px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-input,
.form-textarea {
  padding: 10px 14px;
  font-size: 0.9rem;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  outline: none;
  background: #fff;
  color: #1a1a1a;
  font-family: inherit;
  transition: border-color 0.3s;
}

.form-input:focus,
.form-textarea:focus { border-color: #8b4513; }

.form-input::placeholder,
.form-textarea::placeholder { color: #999; }

.form-textarea { resize: vertical; }

.submit-btn {
  padding: 12px;
  background: #8b4513;
  color: #ffd700;
  border-radius: 14px;
  font-weight: 600;
  letter-spacing: 2px;
  font-family: var(--body-font);
  transition: all 0.3s;
}

.submit-btn:hover {
  background: #ffd700;
  color: #1a1a1a;
}

.back-home {
  text-align: center;
  margin-top: 40px;
}

.home-link {
  color: #8b4513;
  font-size: 0.95rem;
  font-weight: 600;
  transition: color 0.3s;
}

.home-link:hover { color: #ffd700; }

@media (max-width: 768px) {
  .features-grid { grid-template-columns: repeat(2, 1fr); }
  .season-card { flex-direction: column; }
}

@media (max-width: 480px) {
  .features-grid { grid-template-columns: 1fr; }
}
</style>
