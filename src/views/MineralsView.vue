<script setup>
import { ref, computed } from 'vue'
import { minerals } from '../data/minerals.js'

const search = ref('')
const filtered = computed(() => {
  return minerals.filter(m =>
    !search.value || m.name.includes(search.value) || m.en.toLowerCase().includes(search.value.toLowerCase())
  )
})

const wikiBase = 'https://stardewvalleywiki.com/mediawiki/images/'
const wikiHashes = {
  Stone: 'd/d4/Stone.png',
  Coal: null, // 无法从Wiki获取
  Copper_Ore: '7/78/Copper_Ore.png', Iron_Ore: '8/87/Iron_Ore.png',
  Gold_Ore: 'f/f7/Gold_Ore.png', Iridium_Ore: 'e/e9/Iridium_Ore.png',
  Gold_Bar: 'f/f7/Gold_Bar.png', Iridium_Bar: 'e/e9/Iridium_Bar.png',
  Copper_Bar: '7/78/Copper_Bar.png', Iron_Bar: '8/87/Iron_Bar.png',
  Fluorite: '4/43/Fluorite.png', Emerald: 'd/d6/Emerald.png',
  Ruby: '2/29/Ruby.png', Amethyst: 'a/ac/Amethyst.png',
  Topaz: '0/00/Topaz.png', Aquamarine: '0/0a/Aquamarine.png',
  Jade: 'd/d6/Jade.png', Diamond: 'f/f7/Diamond.png',
  Opal: 'c/c3/Opal.png', Pearl: '3/3b/Pearl.png',
  Coral: '4/43/Coral.png', Ocean_Stone: 'f/f7/Ocean_Stone.png',
  Moonstone: 'f/f7/Moonstone.png', Sunstone: 'f/f7/Sunstone.png',
  Snail_Shell: 'f/f7/Snail_Shell.png', Sea_Urchin: 'f/f7/Sea_Urchin.png',
  Fairy_Stone: 'f/f7/Fairy_Stone.png', Star_Shards: 'f/f7/Star_Shards.png',
}
function imgUrl(name) {
  const h = wikiHashes[name]
  return h ? wikiBase + h : null
}
function getKey(name) {
  return name.replace(/ /g, '_')
}
</script>

<template>
  <div class="minerals-view">
    <div class="page-header">
      <h1 class="page-title">矿石价格表</h1>
      <p class="page-sub">Minerals Price Guide · 矿物与宝石参考</p>
    </div>

    <div class="controls">
      <input v-model="search" placeholder="搜索矿石名称..." class="search-input" />
    </div>

    <div class="table-wrap">
      <table class="price-table">
        <thead>
          <tr>
            <th>图标</th>
            <th>名称</th>
            <th>英文名</th>
            <th>售价</th>
            <th>备注</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="m in filtered" :key="m.en">
            <td class="img-cell">
              <img v-if="imgUrl(getKey(m.en))" :src="imgUrl(getKey(m.en))" :alt="m.name" class="item-icon" loading="lazy" />
              <span v-else class="placeholder-icon">💎</span>
            </td>
            <td class="name-cell">{{ m.name }}</td>
            <td class="en-cell">{{ m.en }}</td>
            <td class="num highlight">{{ m.sellPrice === 2500 ? '2500g' : m.sellPrice === 1000 ? '1000g' : m.sellPrice >= 100 ? m.sellPrice + 'g' : m.sellPrice + 'g' }}</td>
            <td class="note-cell">{{ m.note }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="note">* 价格为NPC收购价（无交易特化职业），不含旅行货车。宝石售价受矿工/工匠职业加成。</p>
  </div>
</template>

<style scoped>
.minerals-view { max-width: 900px; margin: 0 auto; padding: 40px 20px; }
.page-header { text-align: center; margin-bottom: 32px; }
.page-title { font-family: var(--pixel-font); color: #4a7c2e; font-size: 2rem; letter-spacing: 4px; margin-bottom: 8px; }
.page-sub { color: #888; font-size: 0.85rem; font-family: var(--pixel-font); }

.controls { display: flex; gap: 12px; margin-bottom: 24px; }
.search-input {
  flex: 1; padding: 8px 14px; border: 2px solid #d5c4a1;
  background: #fffef7; font-family: var(--pixel-font); font-size: 0.7rem; outline: none;
}
.search-input:focus { border-color: #8b4513; }

.table-wrap { overflow-x: auto; border: 2px solid #d5c4a1; }
.price-table { width: 100%; border-collapse: collapse; background: #fffef7; font-size: 0.82rem; }
.price-table th {
  background: #4a7c2e; color: #fff; padding: 10px 12px;
  font-family: var(--pixel-font); font-size: 0.65rem; letter-spacing: 1px;
  border-bottom: 2px solid #3d6b24;
}
.price-table td { padding: 10px 12px; border-bottom: 1px solid #e8e0d0; color: #333; vertical-align: middle; }
.price-table tr:last-child td { border-bottom: none; }
.price-table tr:hover td { background: rgba(74,124,46,0.05); }

.img-cell { width: 52px; text-align: center; }
.item-icon { width: 40px; height: 40px; image-rendering: pixelated; }
.placeholder-icon { font-size: 1.5rem; }
.name-cell { font-weight: 600; font-family: var(--pixel-font); font-size: 0.7rem; white-space: nowrap; }
.en-cell { color: #888; font-size: 0.75rem; }
.num { text-align: right; font-family: var(--pixel-font); font-size: 0.7rem; }
.highlight { color: #8b4513; font-weight: 700; }
.note-cell { color: #777; font-size: 0.78rem; max-width: 220px; }
.note { font-size: 0.75rem; color: #999; margin-top: 12px; text-align: center; }
</style>
