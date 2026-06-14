<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import * as echarts from 'echarts/core'
import { PieChart, BarChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent, GridComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { villagers } from '../data/villagers.js'
import { fish } from '../data/fish.js'
import { useFavorites } from '../composables/useFavorites.js'

echarts.use([PieChart, BarChart, TitleComponent, TooltipComponent, LegendComponent, GridComponent, CanvasRenderer])

const { counts, loadFavorites } = useFavorites()
loadFavorites()

const charts = ref({})
const chartsContainer = ref(null)

// 村民性别比例
const genderData = computed(() => {
  const m = villagers.filter(v => v.gender === '男').length
  const f = villagers.filter(v => v.gender === '女').length
  const o = villagers.filter(v => v.gender !== '男' && v.gender !== '女').length
  return [
    { name: '男', value: m },
    { name: '女', value: f },
    { name: '其他', value: o }
  ]
})

// 四季节日数量（来自 CalendarView 逻辑）
const festivalData = [
  { name: '春', value: 2 },
  { name: '夏', value: 2 },
  { name: '秋', value: 2 },
  { name: '冬', value: 2 }
]

// 鱼类难度分布
const difficultyData = computed(() => {
  const easy = fish.filter(f => f.difficulty < 35).length
  const medium = fish.filter(f => f.difficulty >= 35 && f.difficulty < 60).length
  const hard = fish.filter(f => f.difficulty >= 60 && f.difficulty < 90).length
  const legendary = fish.filter(f => f.difficulty >= 90).length
  return [
    { name: '简单', value: easy },
    { name: '中等', value: medium },
    { name: '困难', value: hard },
    { name: '传奇', value: legendary }
  ]
})

// 收藏分类统计
const favData = computed(() => [
  { name: '村民', value: counts.value.villagers },
  { name: '料理', value: counts.value.foods },
  { name: '鱼类', value: counts.value.fish },
  { name: '矿石', value: counts.value.minerals }
])

function getPieOption(title, data, colors) {
  return {
    title: {
      text: title,
      left: 'center',
      textStyle: { fontSize: 14, fontFamily: 'pixel-font, monospace', color: '#4a7c2e', fontWeight: 'normal' }
    },
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: { bottom: 5, type: 'scroll', textStyle: { color: '#8b4513', fontSize: 12 } },
    series: [{
      type: 'pie',
      radius: ['38%', '65%'],
      center: ['50%', '45%'],
      label: { show: true, formatter: '{b}\n{c}', fontSize: 11, color: '#4a3a1a' },
      data: data,
      itemStyle: {
        color: (params) => {
          const idx = params.dataIndex
          return colors[idx % colors.length]
        }
      },
      animationType: 'expansion',
      animationDuration: 800,
      animationEasing: 'cubicOut'
    }]
  }
}

function getBarOption(title, data, keys, colors, xLabel, yLabel) {
  return {
    title: {
      text: title,
      left: 'center',
      textStyle: { fontSize: 14, fontFamily: 'pixel-font, monospace', color: '#4a7c2e', fontWeight: 'normal' }
    },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 40, right: 20, top: 40, bottom: 50 },
    xAxis: {
      type: 'category',
      data: data.map(d => d.name),
      axisLabel: { color: '#8b4513', fontSize: 12 },
      axisLine: { lineStyle: { color: '#8b451340' } }
    },
    yAxis: {
      type: 'value',
      name: yLabel,
      nameTextStyle: { color: '#8b4513', fontSize: 11 },
      axisLabel: { color: '#8b4513' },
      splitLine: { lineStyle: { color: '#8b451320' } }
    },
    series: [{
      type: 'bar',
      data: data.map((d, i) => ({ value: d.value, itemStyle: { color: colors[i % colors.length] } })),
      barWidth: '50%',
      label: { show: true, position: 'top', fontSize: 11, color: '#4a3a1a' },
      animationDuration: 800,
      animationEasing: 'elasticOut'
    }]
  }
}

function initCharts() {
  if (!chartsContainer.value) return

  const w = chartsContainer.value.offsetWidth

  charts.gender = echarts.init(document.getElementById('chart-gender'))
  charts.gender.setOption(getPieOption(
    '村民性别比例',
    genderData.value,
    ['#4a7c2e', '#ffd700', '#8b4513']
  ))

  charts.festival = echarts.init(document.getElementById('chart-festival'))
  charts.festival.setOption(getBarOption(
    '四季节日数量',
    festivalData,
    ['春', '夏', '秋', '冬'],
    ['#4a7c2e', '#f39c12', '#e67e22', '#3498db'],
    '季节', '节日数'
  ))

  charts.difficulty = echarts.init(document.getElementById('chart-difficulty'))
  charts.difficulty.setOption(getBarOption(
    '鱼类难度分布',
    difficultyData.value,
    ['简单', '中等', '困难', '传奇'],
    ['#4a7c2e', '#d4a017', '#e07b39', '#9b59b6'],
    '难度', '鱼类数'
  ))

  charts.favorites = echarts.init(document.getElementById('chart-favorites'))
  charts.favorites.setOption(getPieOption(
    '收藏分类统计',
    favData.value,
    ['#4a7c2e', '#ffd700', '#1e90ff', '#8b4513']
  ))
}

function resizeCharts() {
  Object.values(charts).forEach(chart => chart && chart.resize())
}

onMounted(() => {
  setTimeout(initCharts, 100)
  window.addEventListener('resize', resizeCharts)
})

onUnmounted(() => {
  window.removeEventListener('resize', resizeCharts)
  Object.values(charts).forEach(chart => chart && chart.dispose())
})
</script>

<template>
  <div class="page">
    <div class="page-header">
      <h1>📊 数据中心</h1>
      <p class="subtitle">星露谷数据一览</p>
    </div>

    <div class="charts-grid" ref="chartsContainer">
      <div class="chart-card">
        <div id="chart-gender" class="chart"></div>
      </div>
      <div class="chart-card">
        <div id="chart-festival" class="chart"></div>
      </div>
      <div class="chart-card">
        <div id="chart-difficulty" class="chart"></div>
      </div>
      <div class="chart-card">
        <div id="chart-favorites" class="chart"></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  padding: 80px 20px 40px;
  background: #f5f0e0;
}

.page-header {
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
}

.charts-grid {
  max-width: 960px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: 20px;
}

.chart-card {
  background: #fffef7;
  border: 3px solid #8b4513;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 4px 4px 0 #8b451340;
}

.chart {
  width: 100%;
  min-height: 280px;
  height: 300px;
}

@media (max-width: 480px) {
  .charts-grid { grid-template-columns: 1fr; }
  .chart { min-height: 240px; height: 260px; }
}
</style>
