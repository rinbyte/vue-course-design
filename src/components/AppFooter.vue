<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <h3>🌾 星露谷物语</h3>
        <p> Stardew Valley 非官方中文指南</p>
      </div>
      <div class="footer-links">
        <h4>快速导航</h4>
        <ul>
          <li><RouterLink to="/discover">村民图鉴</RouterLink></li>
          <li><RouterLink to="/food">食谱大全</RouterLink></li>
          <li><RouterLink to="/calendar">节日日历</RouterLink></li>
          <li><RouterLink to="/price-guide">价格指南</RouterLink></li>
          <li><RouterLink to="/favorites">我的收藏</RouterLink></li>
          <li><RouterLink to="/my-farm">我的农场</RouterLink></li>
          <li><RouterLink to="/data-center">数据中心</RouterLink></li>
          <li><RouterLink to="/todo">待办清单</RouterLink></li>
        </ul>
      </div>
      <div class="footer-contact">
        <h4>关于游戏</h4>
        <p>星露谷物语由 ConcernedApe 开发</p>
        <p>农场模拟 RPG</p>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 Stardew Valley 中文指南 · 游戏版权归原作者所有</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: linear-gradient(#3d6b24 0%, #2d5016 100%);
  border-top: 4px solid #8b4513;
  padding: 40px 20px 20px;
  margin-top: auto;
}

.footer-inner {
  max-width: 900px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 30px;
  padding-bottom: 30px;
  border-bottom: 2px solid rgba(255,255,255,0.15);
}

.footer-brand h3 {
  font-family: var(--pixel-font);
  color: #ffd700;
  text-shadow: 2px 2px #00000080;
  letter-spacing: 2px;
  margin-bottom: 10px;
  font-size: 1.3rem;
}

.footer-brand p {
  color: #fff;
  text-shadow: 1px 1px #00000040;
  font-size: 0.9rem;
  line-height: 1.6;
}

.footer-links h4,
.footer-contact h4 {
  font-family: var(--pixel-font);
  color: #ffd700;
  text-shadow: 1px 1px #00000080;
  margin-bottom: 12px;
  font-size: 1rem;
}

.footer-links ul { list-style: none; }
.footer-links li { margin-bottom: 8px; }

.footer-links a,
.footer-contact p {
  color: #fff;
  text-shadow: 1px 1px #00000040;
  font-size: 0.9rem;
  transition: color 0.3s;
}

.footer-links a:hover { color: #ffd700; }

.footer-contact p { margin-bottom: 6px; font-size: 0.85rem; }

.footer-bottom {
  text-align: center;
  padding-top: 20px;
}

.footer-bottom p {
  color: rgba(255,255,255,0.7);
  text-shadow: 1px 1px #00000040;
  font-size: 0.8rem;
}

@media (max-width: 768px) {
  .footer-inner { grid-template-columns: 1fr; gap: 20px; }
}
</style>
