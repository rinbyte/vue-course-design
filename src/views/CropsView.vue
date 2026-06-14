<script setup>
import { ref, computed } from 'vue'
import { crops } from '../data/crops.js'

const seasonFilter = ref('all')
const search = ref('')

const seasons = ['all', 'spring', 'summer', 'fall', 'winter']
const seasonLabels = { all: '全部', spring: '春季', summer: '夏季', fall: '秋季', winter: '冬季' }

const filtered = computed(() => {
  return crops.filter(c => {
    const matchSeason = seasonFilter.value === 'all' || c.season === seasonFilter.value
    const matchSearch = !search.value || c.name.includes(search.value) || c.en.toLowerCase().includes(search.value.toLowerCase())
    return matchSeason && matchSearch
  })
})

const wikiBase = 'https://stardewvalleywiki.com/mediawiki/images/'
const wikiHashes = {
  Parsnip: 'b/b7/Parsnip.png', Potato: 'c/c2/Potato.png', 'Green Bean': '5/5c/Green_Bean.png',
  Strawberry: '8/80/Strawberry.png', Carrot: 'c/c3/Carrot.png', Cabbage: '3/33/Cabbage.png',
  Cauliflower: 'a/aa/Cauliflower.png', Garlic: '7/75/Garlic.png', Hops: '6/65/Hops.png',
  Corn: 'f/f8/Corn.png', Tomato: '9/9d/Tomato.png', 'Red Cabbage': '4/46/Red_Cabbage.png',
  Melon: '1/19/Melon.png', Blueberry: 'e/e2/Blueberry.png', 'Hot Pepper': 'd/d8/Hot_Pepper.png',
  Sunflower: 'b/b5/Sunflower.png', Wheat: 'e/e2/Wheat.png', Pumpkin: '6/64/Pumpkin.png',
  Cranberries: '6/6e/Cranberries.png', Grape: 'c/c2/Grape.png', Bok_Choy: '0/05/Bok_Choy.png',
  Eggplant: '0/0f/Eggplant.png', 'Sweet Gem Berry': '3/37/Sweet_Gem_Berry.png',
  Ancient_Fruit: '0/01/Ancient_Fruit.png', Turnip: '6/6b/Turnip.png',
  Amaranth: '0/01/Amaranth.png', Poppy: '3/3b/Poppy.png', Coffee_Bean: 'f/f3/Coffee_Bean.png',
}
function imgUrl(name) {
  const h = wikiHashes[name] || wikiHashes[name.replace(/ /g, '_')]
  return h ? wikiBase + h : null
}
</script>

<template>
  <div class="crops-view">
    <div class="page-header">
      <h1 class="page-title">农作物价格表</h1>
      <p class="page-sub">Crops Price Guide · 四季作物收益参考</p>
    </div>

    <!-- 搜索 & 季节筛选 -->
    <div class="controls">
      <input v-model="search" placeholder="搜索作物名称..." class="search-input" />
      <div class="season-tabs">
        <button
          v-for="s in seasons" :key="s"
          :class="['tab', { active: seasonFilter === s }]"
          @click="seasonFilter = s"
        >{{ seasonLabels[s] }}</button>
      </div>
    </div>

    <!-- 表格 -->
    <div class="table-wrap">
      <table class="price-table">
        <thead>
          <tr>
            <th>图标</th>
            <th>名称</th>
            <th>英文名</th>
            <th>季节</th>
            <th>种子价</th>
            <th>基础售价</th>
            <th>生长天数</th>
            <th>搭架</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in filtered" :key="c.en">
            <td class="img-cell">
              <img v-if="imgUrl(c.en)" :src="imgUrl(c.en)" :alt="c.name" class="item-icon" loading="lazy" />
              <span v-else class="placeholder-icon">🌱</span>
            </td>
            <td class="name-cell">{{ c.name }}</td>
            <td class="en-cell">{{ c.en }}</td>
            <td><span class="season-tag" :data-season="c.season">{{ seasonLabels[c.season] || c.season }}</span></td>
            <td class="num">{{ c.seedPrice === 0 ? '—' : c.seedPrice + 'g' }}</td>
            <td class="num highlight">{{ c.sellBase }}g</td>
            <td class="num">{{ c.days }}天</td>
            <td class="center">{{ c.trellis ? '⭕' : '—' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="note">* 价格为游戏内基础值，实际售价受品质影响。春季球茎为默认值。搭架作物需木桩。</p>
  </div>
</template>

<style scoped>
.crops-view { max-width: 1000px; margin: 0 auto; padding: 40px 20px; }
.page-header { text-align: center; margin-bottom: 32px; }
.page-title { font-family: var(--pixel-font); color: #4a7c2e; font-size: 2rem; letter-spacing: 4px; margin-bottom: 8px; }
.page-sub { color: #888; font-size: 0.85rem; font-family: var(--pixel-font); }

.controls { display: flex; gap: 12px; margin-bottom: 24px; flex-wrap: wrap; align-items: center; }
.search-input {
  flex: 1; min-width: 180px; padding: 8px 14px; border: 2px solid #d5c4a1;
  background: #fffef7; font-family: var(--pixel-font); font-size: 0.7rem; outline: none;
}
.search-input:focus { border-color: #8b4513; }

.season-tabs { display: flex; gap: 6px; }
.tab {
  padding: 7px 14px; border: 2px solid #d5c4a1; background: #fffef7;
  color: #555; font-family: var(--pixel-font); font-size: 0.65rem; cursor: pointer;
  transition: all 0.2s;
}
.tab.active, .tab:hover { background: #4a7c2e; border-color: #4a7c2e; color: #fff; }

.table-wrap { overflow-x: auto; border: 2px solid #d5c4a1; }
.price-table { width: 100%; border-collapse: collapse; background: #fffef7; font-size: 0.82rem; }
.price-table th {
  background: #4a7c2e; color: #fff; padding: 10px 12px;
  font-family: var(--pixel-font); font-size: 0.65rem; letter-spacing: 1px;
  white-space: nowrap; border-bottom: 2px solid #3d6b24;
}
.price-table td {
  padding: 10px 12px; border-bottom: 1px solid #e8e0d0;
  color: #333; vertical-align: middle;
}
.price-table tr:last-child td { border-bottom: none; }
.price-table tr:hover td { background: rgba(74,124,46,0.05); }

.img-cell { width: 52px; text-align: center; }
.item-icon { width: 40px; height: 40px; image-rendering: pixelated; }
.placeholder-icon { font-size: 1.5rem; }
.name-cell { font-weight: 600; font-family: var(--pixel-font); font-size: 0.7rem; white-space: nowrap; }
.en-cell { color: #888; font-size: 0.75rem; }
.num { text-align: right; font-family: var(--pixel-font); font-size: 0.7rem; }
.highlight { color: #8b4513; font-weight: 700; }
.center { text-align: center; }
.season-tag {
  display: inline-block; padding: 2px 8px; font-size: 0.65rem;
  font-family: var(--pixel-font); border-radius: 0; font-weight: 600;
}
.season-tag[data-season="spring"] { background: #c8e6c9; color: #2e7d32; }
.season-tag[data-season="summer"] { background: #fff9c4; color: #f57f17; }
.season-tag[data-season="fall"] { background: #ffe0b2; color: #e65100; }
.season-tag[data-season="winter"] { background: #e3f2fd; color: #1565c0; }

.note { font-size: 0.75rem; color: #999; margin-top: 12px; text-align: center; }
</style>
