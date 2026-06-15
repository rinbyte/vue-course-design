import { ref, computed } from 'vue'

const STORAGE_KEY = 'stardew_favorites'

const favorites = ref({
  villagers: [],
  foods: [],
  crops: [],
  fish: [],
  minerals: []
})

function loadFavorites() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      favorites.value = JSON.parse(saved)
    }
  } catch (e) {
    console.warn('Failed to load favorites:', e)
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.value))
  } catch (e) {
    console.warn('Failed to save favorites:', e)
  }
}

function toggleFavorite(type, name) {
  const list = favorites.value[type]
  const idx = list.indexOf(name)
  if (idx === -1) {
    list.push(name)
  } else {
    list.splice(idx, 1)
  }
  saveFavorites()
}

function isFavorite(type, name) {
  return favorites.value[type].includes(name)
}

function clearFavorites(type) {
  if (type) {
    favorites.value[type] = []
  } else {
    favorites.value = { villagers: [], foods: [], crops: [], fish: [], minerals: [] }
  }
  saveFavorites()
}

const counts = computed(() => ({
  villagers: favorites.value.villagers.length,
  foods: favorites.value.foods.length,
  crops: favorites.value.crops.length,
  fish: favorites.value.fish.length,
  minerals: favorites.value.minerals.length,
  total: favorites.value.villagers.length + favorites.value.foods.length +
         favorites.value.crops.length + favorites.value.fish.length + favorites.value.minerals.length
}))

export function useFavorites() {
  return {
    favorites,
    counts,
    loadFavorites,
    toggleFavorite,
    isFavorite,
    clearFavorites
  }
}
