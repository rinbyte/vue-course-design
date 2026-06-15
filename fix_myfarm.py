import re

# Fix MyFarmView.vue
with open(r'C:\Users\rin\vue.js\Stardew Valley\src\views\MyFarmView.vue', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Remove dynamic background style from page div
content = content.replace(':style="{ background: currentSeasonConfig.bg }"', '')

# 2. Replace page-header with banner
old_header = '''    <div class="page-header">
      <h1>🌾 我的农场</h1>
      <p class="subtitle">记录你的星露谷生活</p>
    </div>'''

new_banner = '''    <!-- Banner -->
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
    </div>'''

content = content.replace(old_header, new_banner)

# 3. Add scroll-animate to cards
content = content.replace('class="card farm-info-card"', 'class="card farm-info-card scroll-animate"')
content = content.replace('class="card stats-card"', 'class="card stats-card scroll-animate"')
content = content.replace('class="card level-card"', 'class="card level-card scroll-animate"')
content = content.replace('class="card actions-card"', 'class="card actions-card scroll-animate"')

# 4. Wrap grid in content div
content = content.replace(new_banner + '\n\n    <div class="grid">', new_banner + '\n\n    <div class="content">\n      <div class="grid">')

# 5. Close content div before modal
content = content.replace('    </div>\n\n    <!-- 重置确认弹窗 -->', '    </div>\n    </div>\n\n    <!-- 重置确认弹窗 -->')

# 6. Fix styles
# Remove page min-height/padding, keep simple
content = content.replace('''.page {
  min-height: 100vh;
  padding: 80px 20px 40px;
  transition: background 0.5s;
}''', '''.page {
  min-height: 100vh;
}''')

# Remove page-header styles
content = content.replace('''.page-header {
  max-width: 960px;
  margin: 0 auto 24px;
  text-align: center;
}

.page-header h1 {
  font-family: var(--pixel-font);
  color: #4a7c2e;
  font-size: 2rem;
  margin: 0 0 6px;
  text-shadow: 2px 2px #00000020;
}

.subtitle {
  color: #8b4513;
  font-size: 0.95rem;
  margin: 0;
  opacity: 0.8;
}''', '')

# Add banner + content styles + unify card styles
banner_css = '''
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
'''

# Insert banner CSS before .grid
content = content.replace('.grid {', banner_css + '\n.grid {')

# Unify card styles
content = content.replace('''.card {
  background: #fffef7;
  border: 3px solid #8b4513;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 4px 4px 0 #8b451340;
}''', '''.card {
  background: #fff;
  border: 2px solid #d5c4a1;
  border-radius: 14px;
  padding: 20px;
  transition: all 0.3s;
}''')

# Unify card-header border color
content = content.replace('border-bottom: 2px dashed #8b451340;', 'border-bottom: 2px dashed #d5c4a1;')

with open(r'C:\Users\rin\vue.js\Stardew Valley\src\views\MyFarmView.vue', 'w', encoding='utf-8') as f:
    f.write(content)

print('MyFarmView.vue fixed')
