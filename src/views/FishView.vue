<script setup>
import { ref, computed } from 'vue'
import { fish } from '../data/fish.js'

const seasonFilter = ref('all')
const locationFilter = ref('all')
const search = ref('')

const seasons = ['all', 'spring', 'summer', 'fall', 'winter']
const seasonLabels = { all: '全部', spring: '春', summer: '夏', fall: '秋', winter: '冬' }
const locationOptions = ['all', '海洋', '河流', '湖泊', '矿井', '海滩', '下水道']
const locationMap = { '海洋': 'Ocean', '河流': 'River', '湖泊': 'Lake', '矿井': 'Mines', '海滩': 'Beach', '下水道': 'Sewers' }

const filtered = computed(() => {
  return fish.filter(f => {
    const matchSeason = seasonFilter.value === 'all' || f.season === seasonFilter.value || f.season === 'all'
    const matchLoc = locationFilter.value === 'all' || f.location.includes(locationFilter.value)
    const matchSearch = !search.value || f.name.includes(search.value) || f.en.toLowerCase().includes(search.value.toLowerCase())
    return matchSeason && matchLoc && matchSearch
  })
})

const wikiBase = 'https://stardewvalleywiki.com/mediawiki/images/'
const wikiHashes = {
  Halibut: 'b/b7/Halibut.png', Sardine: '0/04/Sardine.png', Chub: '4/47/Chub.png',
  Carp: 'c/cf/Carp.png', Bluegill: '4/47/Bluegill.png', 'Sea Cucumber': 'a/a9/Sea_Cucumber.png',
  Tuna: 'c/c5/Tuna.png', Salmon: 'e/e0/Salmon.png', 'Largemouth Bass': '1/11/Largemouth_Bass.png',
  Pufferfish: 'b/ba/Pufferfish.png', Marlin: 'f/f7/Marlin.png', 'Red Snapper': 'f/f7/Red_Snapper.png',
  'Flying Fish': 'f/f7/Flying_Fish.png', 'Pink Salmon': 'f/f7/Pink_Salmon.png',
  Ghostfish: 'f/f7/Ghostfish.png', Slimejack: 'f/f7/Slimejack.png', Lobster: 'f/f7/Lobster.png',
  'King Salmon': 'f/f7/King_Salmon.png', Sturgeon: 'f/f7/Sturgeon.png',
  'Wolf Fish': 'f/f7/Wolf_Fish.png', Catfish: '9/99/Catfish.png', Pumpkinseed: 'f/f7/Pumpkinseed.png',
  Stingfish: 'f/f7/Stingfish.png', 'Ice Pip': 'f/f7/Ice_Pip.png', Flounder: 'f/f7/Flounder.png',
  'Rock Crab': 'f/f7/Rock_Crab.png', Pike: 'f/f7/Pike.png', Sunfish: 'f/f7/Sunfish.png',
  'Smallmouth Bass': 'f/f7/Smallmouth_Bass.png', 'Rainbow Trout': 'f/f7/Rainbow_Trout.png',
  Bullhead: 'f/f7/Bullhead.png', Perch: 'f/f7/Perch.png', Angler: 'f/f7/Angler.png',
  Legend: 'f/f7/Legend.png', 'Mutant Carp': 'f/f7/Mutant_Carp.png',
}

function imgUrl(name) {
  const key = name.replace(/ /g, '_')
  const h = wikiHashes[name] || wikiHashes[key]
  return h ? wikiBase + h : null
}

function difficultyLabel(d) {
  if (d >= 90) return '传说'
  if (d >= 70) return '困难'
  if (d >= 40) return '中等'
  return '简单'
}
function difficultyClass(d) {
  if (d >= 90) return 'd-legend'
  if (d >= 70) return 'd-hard'
  if (d >= 40) return 'd-mid'
  return 'd-easy'
}
</script>

<template>
  <div class="fish-view">
    <div class="page-header">
      <h1 class="page-title">鱼类价格表</h1>
      <p class="page-sub">Fish Price Guide · 出没时间与地点</p>
    </div>

    <!-- 搜索 & 筛选 -->
    <div class="controls">
      <input v-model="search" placeholder="搜索鱼名..." class="search-input" />
      <div class="season-tabs">
        <button
          v-for="s in seasons" :key="s"
          :class="['tab', { active: seasonFilter === s }]"
          @click="seasonFilter = s"
        >{{ seasonLabels[s] }}</button>
      </div>
      <select v-model="locationFilter" class="loc-select">
        <option v-for="loc in locationOptions" :key="loc" :value="loc">{{ loc === 'all' ? '全部地点' : loc }}</option>
      </select>
    </div>

    <!-- 表格 -->
    <div class="table-wrap">
      <table class="price-table">
        <thead>
          <tr>
            <th>图标</th>
            <th>名称</th>
            <th>售价</th>
            <th>季节</th>
            <th>时间</th>
            <th>地点</th>
            <th>难度</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="f in filtered" :key="f.en">
            <td class="img-cell">
              <img v-if="imgUrl(f.en)" :src="imgUrl(f.en)" :alt="f.name" class="item-icon" loading="lazy" />
              <span v-else class="placeholder-icon">🐟</span>
            </td>
            <td class="name-cell">{{ f.name }}<br /><span class="en-name">{{ f.en }}</span></td>
            <td class="num highlight">{{ f.sellPrice >= 1000 ? f.sellPrice.toLocaleString() + 'g' : f.sellPrice + 'g' }}</td>
            <td>
              <span v-if="f.season === 'all'" class="season-tag all">全年</span>
              <span v-else class="season-tag" :data-season="f.season">{{ seasonLabels[f.season] }}</span>
            </td>
            <td class="time-cell">{{ f.time }}</td>
            <td class="loc-cell">{{ f.location }}</td>
            <td class="d-cell">
              <span :class="['diff-tag', difficultyClass(f.difficulty)]">
                {{ difficultyLabel(f.difficulty) }}
              </span>
              <span class="diff-num">{{ f.difficulty }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="note">* 难度数值越高越难钓，传说鱼需完成居民任务后解锁。时间格式 6-19 表示早6点至晚7点。</p>
  </div>
</template>

<style scoped>
.fish-view { max-width: 1000px; margin: 0 auto; padding: 40px 20px; }
.page-header { text-align: center; margin-bottom: 32px; }
.page-title { font-family: var(--pixel-font); color: #4a7c2e; font-size: 2rem; letter-spacing: 4px; margin-bottom: 8px; }
.page-sub { color: #888; font-size: 0.85rem; font-family: var(--pixel-font); }

.controls { display: flex; gap: 10px; margin-bottom: 24px; flex-wrap: wrap; align-items: center; }
.search-input {
  flex: 1; min-width: 160px; padding: 8px 14px; border: 2px solid #d5c4a1;
  background: #fffef7; font-family: var(--pixel-font); font-size: 0.7rem; outline: none;
}
.search-input:focus { border-color: #8b4513; }
.season-tabs { display: flex; gap: 4px; }
.tab {
  padding: 7px 12px; border: 2px solid #d5c4a1; background: #fffef7;
  color: #555; font-family: var(--pixel-font); font-size: 0.65rem; cursor: pointer; transition: all 0.2s;
}
.tab.active, .tab:hover { background: #1565c0; border-color: #1565c0; color: #fff; }
.loc-select {
  padding: 7px 10px; border: 2px solid #d5c4a1; background: #fffef7;
  font-family: var(--pixel-font); font-size: 0.65rem; outline: none; cursor: pointer;
}

.table-wrap { overflow-x: auto; border: 2px solid #d5c4a1; }
.price-table { width: 100%; border-collapse: collapse; background: #fffef7; font-size: 0.82rem; }
.price-table th {
  background: #1565c0; color: #fff; padding: 10px 12px;
  font-family: var(--pixel-font); font-size: 0.65rem; letter-spacing: 1px;
  border-bottom: 2px solid #0d47a1;
}
.price-table td { padding: 10px 12px; border-bottom: 1px solid #e8e0d0; color: #333; vertical-align: middle; }
.price-table tr:last-child td { border-bottom: none; }
.price-table tr:hover td { background: rgba(21,101,192,0.05); }

.img-cell { width: 52px; text-align: center; }
.item-icon { width: 40px; height: 40px; image-rendering: pixelated; }
.placeholder-icon { font-size: 1.5rem; }
.name-cell { font-weight: 600; font-family: var(--pixel-font); font-size: 0.7rem; white-space: nowrap; }
.en-name { color: #888; font-weight: 400; font-size: 0.7rem; }
.num { text-align: right; font-family: var(--pixel-font); font-size: 0.7rem; }
.highlight { color: #8b4513; font-weight: 700; }
.time-cell { font-family: var(--pixel-font); font-size: 0.7rem; white-space: nowrap; }
.loc-cell { font-size: 0.78rem; color: #555; white-space: nowrap; }

.season-tag {
  display: inline-block; padding: 2px 8px; font-size: 0.65rem;
  font-family: var(--pixel-font); font-weight: 600; border-radius: 0;
}
.season-tag[data-season="spring"] { background: #c8e6c9; color: #2e7d32; }
.season-tag[data-season="summer"] { background: #fff9c4; color: #f57f17; }
.season-tag[data-season="fall"] { background: #ffe0b2; color: #e65100; }
.season-tag[data-season="winter"] { background: #e3f2fd; color: #1565c0; }
.season-tag.all { background: #f3e5f5; color: #6a1b9a; }

.d-cell { text-align: center; }
.diff-tag {
  display: block; font-family: var(--pixel-font); font-size: 0.6rem;
  padding: 2px 6px; margin-bottom: 2px; font-weight: 700;
}
.diff-num { font-size: 0.65rem; color: #999; }
.d-legend { background: #f3e5f5; color: #6a1b9a; }
.d-hard { background: #ffebee; color: #c62828; }
.d-mid { background: #fff8e1; color: #e65100; }
.d-easy { background: #e8f5e9; color: #2e7d32; }

.note { font-size: 0.75rem; color: #999; margin-top: 12px; text-align: center; }
</style>
