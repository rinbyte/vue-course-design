# Fix TodoView.vue - change ring progress to horizontal gradient bar
with open(r'C:\Users\rin\vue.js\Stardew Valley\src\views\TodoView.vue', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Replace ring-card HTML with horizontal progress bar
old_ring = '''        <!-- 环形进度图 -->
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
        </div>'''

new_progress = '''        <!-- 完成率进度条 -->
        <div class="stat-card">
          <div class="progress-wrap">
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: stats.rate + '%' }"></div>
            </div>
            <span class="progress-pct">{{ stats.rate }}%</span>
          </div>
          <span class="stat-label">完成率</span>
        </div>'''

content = content.replace(old_ring, new_progress)

# 2. Replace ring-card CSS with progress bar CSS
old_css = '''/* 环形进度图 */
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
}'''

new_css = '''/* 完成率进度条 */
.progress-wrap {
  margin-bottom: 8px;
}

.progress-bar {
  height: 14px;
  background: #e8e0d0;
  border-radius: 7px;
  overflow: hidden;
  margin-bottom: 6px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4a7c2e, #ffd700);
  border-radius: 7px;
  transition: width 0.5s ease;
}

.progress-pct {
  display: block;
  font-size: 1.8rem;
  font-weight: 800;
  color: #ffd700;
}'''

content = content.replace(old_css, new_css)

with open(r'C:\Users\rin\vue.js\Stardew Valley\src\views\TodoView.vue', 'w', encoding='utf-8') as f:
    f.write(content)

print('TodoView.vue fixed')
