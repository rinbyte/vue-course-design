<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { crops } from '../data/crops.js'
import { minerals } from '../data/minerals.js'
import { fish } from '../data/fish.js'
import { useScrollObserver } from '../composables/useScrollObserver.js'
import { useCountUp } from '../composables/useCountUp.js'

useScrollObserver()
const { observeCountUpElements } = useCountUp()

const activeTab = ref('crops')
const search = ref('')
const sortBy = ref('price-desc') // price-asc | price-desc | name
const seasonFilter = ref('all')
const locationFilter = ref('all')

const tabs = [
  { key: 'crops', label: '农作物', icon: '' },
  { key: 'minerals', label: '矿石', icon: '' },
  { key: 'fish', label: '鱼类', icon: '' },
]

const seasons = ['all', 'spring', 'summer', 'fall', 'winter']
const seasonLabels = { all: '全部', spring: '春季', summer: '夏季', fall: '秋季', winter: '冬季' }
const locationOptions = ['all', '海洋', '河流', '湖泊', '矿井', '海滩', '下水道']

// ---- 排序逻辑 ----
function sortData(data, keyFn) {
  const arr = [...data]
  switch (sortBy.value) {
    case 'price-asc':
      return arr.sort((a, b) => keyFn(a) - keyFn(b))
    case 'price-desc':
      return arr.sort((a, b) => keyFn(b) - keyFn(a))
    case 'name':
      return arr.sort((a, b) => {
        const nameA = (a.zh || a.name || '').localeCompare(a.zh || a.name || '', 'zh-CN')
        const nameB = (b.zh || b.name || '').localeCompare(b.zh || b.name || '', 'zh-CN')
        return nameA - nameB
      })
    default:
      return data
  }
}

// ---- 农作物筛选 + 排序 ----
const filteredCrops = computed(() => {
  const filtered = crops.filter(c => {
    const matchSeason = seasonFilter.value === 'all' || c.season === seasonFilter.value
    const matchSearch = !search.value || c.name.includes(search.value) || c.en.toLowerCase().includes(search.value.toLowerCase())
    return matchSeason && matchSearch
  })
  return sortBy.value === 'default' ? filtered : sortData(filtered, c => c.sellBase)
})

// ---- 矿石筛选 + 排序 ----
const filteredMinerals = computed(() => {
  const filtered = minerals.filter(m =>
    !search.value || m.name.includes(search.value) || m.en.toLowerCase().includes(search.value.toLowerCase())
  )
  return sortBy.value === 'default' ? filtered : sortData(filtered, m => m.sellPrice)
})

// ---- 鱼类筛选 + 排序 ----
const filteredFish = computed(() => {
  const filtered = fish.filter(f => {
    const matchSeason = seasonFilter.value === 'all' || f.season === 'all' || f.season === seasonFilter.value
    const matchLoc = locationFilter.value === 'all' || f.location.includes(locationFilter.value)
    const matchSearch = !search.value || f.name.includes(search.value) || f.en.toLowerCase().includes(search.value.toLowerCase())
    return matchSeason && matchLoc && matchSearch
  })
  return sortBy.value === 'default' ? filtered : sortData(filtered, f => f.sellPrice)
})

// ---- Wiki 图片 URL ----
const wikiBase = 'https://stardewvalleywiki.com/mediawiki/images/'

const cropHashes = {
  'Parsnip': 'd/db/Parsnip.png',
  'Potato': 'c/c2/Potato.png',
  'Green Bean': '5/5c/Green_Bean.png',
  'Strawberry': '6/6d/Strawberry.png',
  'Carrot': 'c/c3/Carrot.png',
  'Cauliflower': 'a/aa/Cauliflower.png',
  'Garlic': 'c/cc/Garlic.png',
  'Hops': '5/59/Hops.png',
  'Corn': 'f/f8/Corn.png',
  'Tomato': '9/9d/Tomato.png',
  'Red Cabbage': '2/2d/Red_Cabbage.png',
  'Melon': '1/19/Melon.png',
  'Blueberry': '9/9e/Blueberry.png',
  'Hot Pepper': 'f/f1/Hot_Pepper.png',
  'Sunflower': '8/81/Sunflower.png',
  'Wheat': 'e/e2/Wheat.png',
  'Pumpkin': '6/64/Pumpkin.png',
  'Cranberries': '6/6e/Cranberries.png',
  'Grape': 'c/c2/Grape.png',
  'Bok Choy': '4/40/Bok_Choy.png',
  'Eggplant': '8/8f/Eggplant.png',
  'Sweet Gem Berry': '8/88/Sweet_Gem_Berry.png',
  'Ancient Fruit': '0/01/Ancient_Fruit.png',
  'Amaranth': 'f/f6/Amaranth.png',
  'Poppy': '3/37/Poppy.png',
  'Coffee Bean': '3/33/Coffee_Bean.png',
}

const mineralHashes = {
  Stone: 'd/d4/Stone.png', Coal: 'a/a7/Coal.png',
  Copper_Ore: '7/78/Copper_Ore.png', Iron_Ore: '8/87/Iron_Ore.png',
  Gold_Ore: 'f/f7/Gold_Ore.png', Iridium_Ore: 'e/e9/Iridium_Ore.png',
  Gold_Bar: '4/4e/Gold_Bar.png', Iridium_Bar: 'c/c4/Iridium_Bar.png',
  Copper_Bar: 'f/f1/Copper_Bar.png', Iron_Bar: '6/6c/Iron_Bar.png',
  Fluorite: null, Emerald: '6/6a/Emerald.png',
  Ruby: 'a/a9/Ruby.png', Amethyst: '2/2e/Amethyst.png',
  Topaz: 'a/a5/Topaz.png', Aquamarine: 'a/a2/Aquamarine.png',
  Jade: '7/7e/Jade.png', Diamond: 'e/ea/Diamond.png',
  Opal: '3/3c/Opal.png', Pearl: '7/73/Pearl.png',
  Coral: 'b/b1/Coral.png', Ocean_Stone: 'f/f1/Ocean_Stone.png',
  Moonstone: null, Sunstone: null, Snail_Shell: null,
  Sea_Urchin: 'e/e7/Sea_Urchin.png', Fairy_Stone: 'd/d9/Fairy_Stone.png',
  Star_Shards: '3/3f/Star_Shards.png',
}

const fishHashes = {
  Halibut: '0/02/Halibut.png', Sardine: '0/04/Sardine.png', Chub: 'b/bd/Chub.png',
  Carp: 'a/a8/Carp.png', 'Sea Cucumber': 'a/a9/Sea_Cucumber.png',
  Tuna: 'c/c5/Tuna.png', Salmon: 'e/e0/Salmon.png', 'Largemouth Bass': '1/11/Largemouth_Bass.png',
  Pufferfish: 'b/ba/Pufferfish.png', 'Red Snapper': 'd/d3/Red_Snapper.png',
  Ghostfish: '7/72/Ghostfish.png', Slimejack: '3/34/Slimejack.png', Lobster: '9/9f/Lobster.png',
  Sturgeon: '4/42/Sturgeon.png', Catfish: '9/99/Catfish.png',
  'Ice Pip': '6/63/Ice_Pip.png', Flounder: '8/85/Flounder.png',
  'Rock Crab': 'd/d4/Rock_Crab.png', Pike: '3/31/Pike.png',
  Sunfish: '5/56/Sunfish.png', 'Smallmouth Bass': 'a/a5/Smallmouth_Bass.png',
  'Rainbow Trout': '1/14/Rainbow_Trout.png', Bullhead: 'd/db/Bullhead.png',
  Perch: '4/43/Perch.png', Angler: 'b/bf/Angler.png',
  Legend: '1/10/Legend.png', 'Mutant Carp': 'c/cb/Mutant_Carp.png',
}

function cropImg(name) {
  const h = cropHashes[name] || cropHashes[name.replace(/ /g, '_')]
  return h ? wikiBase + h : null
}
function mineralImg(en) {
  const key = (en || '').replace(/ /g, '_')
  const h = mineralHashes[key]
  return h ? wikiBase + h : null
}
function fishImg(en) {
  const key = (en || '').replace(/ /g, '_')
  const h = fishHashes[key] || fishHashes[en]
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

onMounted(() => {
  nextTick(() => {
    observeCountUpElements()
  })
})
</script>

<template>
  <div class="price-guide">
    <div class="page-header">
      <h1 class="page-title">价格指南</h1>
      <p class="page-sub">Price Guide · 农作物 / 矿石 / 鱼类售价一览</p>
    </div>

    <!-- Tab 切换 -->
    <div class="tab-bar">
      <button
        v-for="t in tabs" :key="t.key"
        :class="['tab-btn', { active: activeTab === t.key }]"
        @click="activeTab = t.key"
      >
        <span class="tab-icon">{{ t.icon }}</span>
        {{ t.label }}
      </button>
    </div>

    <!-- 搜索 & 筛选 & 排序 -->
    <div class="controls">
      <input v-model="search" placeholder="搜索名称..." class="search-input" />
      <div class="sort-tabs">
        <button
          v-for="s in ['default','price-asc','price-desc','name']"
          :key="s"
          :class="['sort-btn', { active: sortBy === s }]"
          @click="sortBy = s"
        >{{ s === 'default' ? '默认' : s === 'price-asc' ? '价格↑' : s === 'price-desc' ? '价格↓' : '名称' }}</button>
      </div>
      <template v-if="activeTab === 'crops' || activeTab === 'fish'">
        <div class="season-tabs">
          <button
            v-for="s in seasons" :key="s"
            :class="['tab', { active: seasonFilter === s }]"
            @click="seasonFilter = s"
          >{{ seasonLabels[s] }}</button>
        </div>
      </template>
      <select v-if="activeTab === 'fish'" v-model="locationFilter" class="loc-select">
        <option v-for="loc in locationOptions" :key="loc" :value="loc">{{ loc === 'all' ? '全部地点' : loc }}</option>
      </select>
      <select v-model="sortBy" class="sort-select">
        <option value="price-desc">售价最高</option>
        <option value="price-asc">售价最低</option>
        <option value="name">名称排序</option>
      </select>
    </div>

    <!-- ====== 农作物表格 ====== -->
    <div v-if="activeTab === 'crops'" class="table-wrap">
      <table class="price-table crops-table">
        <thead>
          <tr>
            <th>图标</th><th>名称</th><th>英文名</th><th>季节</th>
            <th>种子价</th><th>售价</th><th>生长</th><th>搭架</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in filteredCrops" :key="c.en" class="scroll-animate">
            <td class="img-cell">
              <img
                v-if="cropImg(c.en)"
                :src="cropImg(c.en)"
                :alt="c.en"
                class="item-icon"
                loading="lazy"
              />
              <span v-else class="placeholder-icon">🌱</span>
            </td>
            <td class="name-cell">{{ c.name }}</td>
            <td class="en-cell">{{ c.en }}</td>
            <td><span class="season-tag" :data-season="c.season">{{ seasonLabels[c.season] }}</span></td>
            <td class="num">{{ c.seedPrice === 0 ? '—' : c.seedPrice + 'g' }}</td>
            <td :class="['num', 'highlight', 'count-up']" :data-target="c.sellBase" data-suffix="g">{{ c.sellBase }}g</td>
            <td class="num">{{ c.days }}天</td>
            <td class="center">{{ c.trellis ? '⭕' : '—' }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- ====== 矿石表格 ====== -->
    <div v-if="activeTab === 'minerals'" class="table-wrap">
      <table class="price-table minerals-table">
        <thead>
          <tr>
            <th>图标</th><th>名称</th><th>英文名</th><th>售价</th><th>备注</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="m in filteredMinerals" :key="m.en" class="scroll-animate">
            <td class="img-cell">
              <img
                v-if="mineralImg(m.en)"
                :src="mineralImg(m.en)"
                :alt="m.en"
                class="item-icon"
                loading="lazy"
              />
              <span v-else class="placeholder-icon">💎</span>
            </td>
            <td class="name-cell">{{ m.name }}</td>
            <td class="en-cell">{{ m.en }}</td>
            <td :class="['num', 'highlight', 'count-up']" :data-target="m.sellPrice" data-suffix="g">{{ m.sellPrice }}g</td>
            <td class="note-cell">{{ m.note }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- ====== 鱼类表格 ====== -->
    <div v-if="activeTab === 'fish'" class="table-wrap">
      <table class="price-table fish-table">
        <thead>
          <tr>
            <th>图标</th><th>名称</th><th>售价</th><th>季节</th>
            <th>时间</th><th>地点</th><th>难度</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="f in filteredFish" :key="f.en" class="scroll-animate">
            <td class="img-cell">
              <img
                v-if="fishImg(f.en)"
                :src="fishImg(f.en)"
                :alt="f.en"
                class="item-icon"
                loading="lazy"
              />
              <span v-else class="placeholder-icon">🐟</span>
            </td>
            <td class="name-cell">{{ f.name }}<br /><span class="en-name">{{ f.en }}</span></td>
            <td :class="['num', 'highlight', 'count-up']" :data-target="f.sellPrice" data-suffix="g">{{ f.sellPrice >= 1000 ? f.sellPrice.toLocaleString() + 'g' : f.sellPrice + 'g' }}</td>
            <td>
              <span v-if="f.season === 'all'" class="season-tag all">全年</span>
              <span v-else class="season-tag" :data-season="f.season">{{ seasonLabels[f.season] }}</span>
            </td>
            <td class="time-cell">{{ f.time }}</td>
            <td class="loc-cell">{{ f.location }}</td>
            <td class="d-cell">
              <span :class="['diff-tag', difficultyClass(f.difficulty)]">{{ difficultyLabel(f.difficulty) }}</span>
              <span class="diff-num">{{ f.difficulty }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="note">* 价格为游戏内基础值，实际售价受品质和职业影响。</p>
  </div>
</template>

<style scoped>
.price-guide { max-width: 1020px; margin: 0 auto; padding: 40px 20px; }

.page-header { text-align: center; margin-bottom: 28px; }
.page-title {
  font-family: var(--body-font);
  color: #ffd700;
  font-size: 2rem;
  letter-spacing: 4px;
  margin-bottom: 8px;
  text-shadow: 2px 2px 4px #000;
}

.page-sub {
  color: #ffd700;
  font-size: 0.95rem;
  font-weight: 600;
  text-shadow: 2px 2px 4px #000, 0 0 10px rgba(255,215,0,0.3);
}

/* Tab 切换 */
.tab-bar {
  display: flex;
  justify-content: center;
  gap: 0;
  margin-bottom: 20px;
  border-bottom: 3px solid #d5c4a1;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 12px 28px;
  background: transparent;
  border: none;
  border-bottom: 3px solid transparent;
  margin-bottom: -3px;
  cursor: pointer;
  font-family: var(--round-font);
  font-size: 1rem;
  font-weight: 600;
  color: #666;
  transition: all 0.25s;
}

.tab-btn:hover { color: #ffd700; }
.tab-btn.active {
  color: #ffd700;
  border-bottom-color: #ffd700;
}
.tab-icon { font-size: 1.2rem; }

/* Controls */
.controls {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  align-items: center;
}

.search-input {
  flex: 1;
  min-width: 180px;
  padding: 10px 16px;
  border: 2px solid #d5c4a1;
  background: #fffef7;
  font-size: 0.88rem;
  outline: none;
  border-radius: 8px;
}
.search-input:focus { border-color: #8b4513; }

.season-tabs { display: flex; gap: 4px; }
.tab {
  padding: 8px 14px;
  border: 2px solid #d5c4a1;
  background: #fffef7;
  color: #555;
  font-size: 0.82rem;
  cursor: pointer;
  transition: all 0.2s;
  border-radius: 8px;
}
.tab.active, .tab:hover {
  background: #4a7c2e;
  border-color: #4a7c2e;
  color: #fff;
}

.loc-select {
  padding: 8px 12px;
  border: 2px solid #d5c4a1;
  background: #fffef7;
  font-size: 0.82rem;
  outline: none;
  cursor: pointer;
  border-radius: 8px;
}

.sort-select {
  padding: 8px 12px;
  border: 2px solid #d5c4a1;
  background: #fffef7;
  font-size: 0.82rem;
  outline: none;
  cursor: pointer;
  border-radius: 8px;
  color: #8b4513;
  font-weight: 600;
  transition: border-color 0.2s;
}

.sort-select:focus {
  border-color: #8b4513;
}

.sort-select:hover {
  border-color: #8b4513;
  background: #fff;
}

/* Sort */
.sort-tabs { display: flex; gap: 4px; }
.sort-btn {
  padding: 8px 14px;
  border: 2px solid #d5c4a1;
  background: #fffef7;
  color: #555;
  font-size: 0.82rem;
  cursor: pointer;
  transition: all 0.2s;
  border-radius: 8px;
}
.sort-btn.active, .sort-btn:hover {
  background: #8b4513;
  border-color: #8b4513;
  color: #ffd700;
}

/* Table */
.table-wrap { overflow-x: auto; overflow-y: auto; max-height: 70vh; border: 2px solid #d5c4a1; border-radius: 12px; }
.price-table {
  width: 100%;
  border-collapse: collapse;
  background: #fffef7;
  font-size: 0.85rem;
}
.price-table th {
  padding: 12px 14px;
  font-weight: 700;
  font-size: 0.8rem;
  letter-spacing: 1px;
  white-space: nowrap;
  color: #fff;
  position: sticky;
  top: 0;
  z-index: 10;
}
.crops-table th { background: #4a7c2e; }
.minerals-table th { background: #6a4c93; }
.fish-table th { background: #1565c0; }

.price-table th:first-child { border-radius: 10px 0 0 0; }
.price-table th:last-child { border-radius: 0 10px 0 0; }

.price-table td {
  padding: 11px 14px;
  border-bottom: 1px solid #e8e0d0;
  color: #333;
  vertical-align: middle;
}
.price-table tr:last-child td { border-bottom: none; }
.price-table tr:hover td { background: rgba(74,124,46,0.04); }

.img-cell { width: 54px; text-align: center; }
.item-icon { width: 40px; height: 40px; image-rendering: pixelated; }
.placeholder-icon { font-size: 1.5rem; }
.name-cell { font-weight: 600; font-size: 0.88rem; white-space: nowrap; }
.en-cell { color: #888; font-size: 0.78rem; }
.num { text-align: right; font-size: 0.85rem; }
.highlight { color: #8b4513; font-weight: 700; }
.center { text-align: center; }
.note-cell { color: #777; font-size: 0.82rem; max-width: 220px; }
.time-cell { white-space: nowrap; font-size: 0.82rem; }
.loc-cell { font-size: 0.82rem; color: #555; white-space: nowrap; }
.en-name { color: #888; font-weight: 400; font-size: 0.75rem; }

/* Season tags */
.season-tag {
  display: inline-block;
  padding: 3px 10px;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 12px;
}
[data-season="spring"] { background: #c8e6c9; color: #2e7d32; }
[data-season="summer"] { background: #fff9c4; color: #f57f17; }
[data-season="fall"] { background: #ffe0b2; color: #e65100; }
[data-season="winter"] { background: #e3f2fd; color: #1565c0; }
.season-tag.all { background: #f3e5f5; color: #6a1b9a; }

/* Difficulty */
.d-cell { text-align: center; }
.diff-tag {
  display: block;
  font-size: 0.7rem;
  padding: 3px 8px;
  margin-bottom: 2px;
  font-weight: 700;
  border-radius: 10px;
}
.diff-num { font-size: 0.72rem; color: #999; }
.d-legend { background: #f3e5f5; color: #6a1b9a; }
.d-hard { background: #ffebee; color: #c62828; }
.d-mid { background: #fff8e1; color: #e65100; }
.d-easy { background: #e8f5e9; color: #2e7d32; }

.note { font-size: 0.78rem; color: #999; margin-top: 14px; text-align: center; }

@media (max-width: 768px) {
  .tab-btn { padding: 10px 16px; font-size: 0.88rem; }
  .controls { flex-direction: column; }
  .search-input { width: 100%; }
}
</style>
