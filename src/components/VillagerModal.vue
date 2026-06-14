<script setup>
import { computed } from 'vue'
import { useFavorites } from '../composables/useFavorites.js'

const props = defineProps({
  villager: { type: Object, default: null },
  allVillagers: { type: Array, default: () => [] }
})

const emit = defineEmits(['close'])

const { isFavorite, toggle } = useFavorites()

const isFav = computed(() => props.villager ? isFavorite('villagers', props.villager.name) : false)

function handleToggle() {
  if (props.villager) toggle('villagers', props.villager.name)
}

function handleBackdrop(e) {
  if (e.target === e.currentTarget) emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="villager" class="modal-backdrop" @click="handleBackdrop">
        <div class="modal-card">
          <!-- 关闭按钮 -->
          <button class="modal-close" @click="emit('close')">✕</button>

          <!-- 头像 -->
          <div class="modal-avatar-wrap">
            <img :src="villager.avatar" :alt="villager.zh" class="modal-avatar" />
          </div>

          <!-- 基本信息 -->
          <div class="modal-header">
            <h2 class="modal-name">{{ villager.zh }} <small>{{ villager.name }}</small></h2>
            <div class="modal-tags">
              <span v-if="villager.profession" class="tag profession">{{ villager.profession }}</span>
              <span class="tag gender">{{ villager.gender === '男' ? '♂ 男' : '♀ 女' }}</span>
              <span class="tag status">{{ villager.status === '未婚' ? '可结婚' : '其他' }}</span>
              <span class="tag birthday">🎂 {{ villager.birthday }}</span>
            </div>
          </div>

          <!-- 最爱礼物 -->
          <div v-if="villager.likes && villager.likes.length > 0" class="modal-section">
            <h3 class="section-title">👑 最爱礼物</h3>
            <div class="likes-grid">
              <span v-for="like in villager.likes" :key="like" class="like-tag gold">{{ like }}</span>
            </div>
          </div>

          <!-- 人物介绍 -->
          <div v-if="villager.desc" class="modal-section">
            <h3 class="section-title">📖 人物介绍</h3>
            <p class="modal-desc">{{ villager.desc }}</p>
          </div>

          <!-- 收藏按钮 -->
          <div class="modal-footer">
            <button class="fav-btn" :class="{ active: isFav }" @click="handleToggle">
              {{ isFav ? '♥ 已收藏' : '♡ 收藏' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  backdrop-filter: blur(4px);
}

.modal-card {
  background: #fffef7;
  border: 3px solid #8b4513;
  border-radius: 20px;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 32px 28px;
  position: relative;
  box-shadow: 0 20px 60px rgba(0,0,0,0.4);
}

.modal-close {
  position: absolute;
  top: 14px;
  right: 16px;
  background: none;
  border: none;
  font-size: 1.2rem;
  color: #8b4513;
  cursor: pointer;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}
.modal-close:hover { background: rgba(139,69,19,0.1); }

.modal-avatar-wrap {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.modal-avatar {
  width: 100px;
  height: 100px;
  object-fit: contain;
  border: 3px solid #d2b48c;
  border-radius: 50%;
  background: #fff8e7;
  image-rendering: pixelated;
  box-shadow: 0 4px 16px rgba(139,69,19,0.2);
}

.modal-header { text-align: center; margin-bottom: 20px; }

.modal-name {
  font-family: var(--body-font);
  color: #4a7c2e;
  font-size: 1.6rem;
  margin-bottom: 10px;
}
.modal-name small { color: #999; font-size: 0.8rem; font-weight: 400; margin-left: 8px; }

.modal-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.tag {
  padding: 4px 12px;
  border-radius: 14px;
  font-size: 0.78rem;
  font-weight: 600;
}
.tag.profession { background: rgba(74,124,46,0.15); color: #4a7c2e; border: 1px solid #4a7c2e; }
.tag.gender { background: rgba(100,100,200,0.1); color: #555; }
.tag.status { background: rgba(255,100,100,0.1); color: #a05050; }
.tag.birthday { background: rgba(74,124,46,0.1); color: #4a7c2e; }

.modal-section { margin-bottom: 18px; }
.section-title {
  color: #8b4513;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 10px;
  padding-bottom: 6px;
  border-bottom: 1px dashed #d5c4a1;
}

.likes-grid { display: flex; flex-wrap: wrap; gap: 6px; }
.like-tag {
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}
.like-tag.gold {
  background: linear-gradient(135deg, #fff5cc, #ffd700);
  color: #8b4513;
  border: 1px solid #ffd700;
  box-shadow: 0 2px 8px rgba(255,215,0,0.3);
}

.modal-desc {
  color: #555;
  font-size: 0.9rem;
  line-height: 1.8;
  font-style: italic;
  padding: 10px 14px;
  background: rgba(255,255,255,0.6);
  border-radius: 10px;
  border-left: 3px solid #4a7c2e;
}

.modal-footer {
  display: flex;
  justify-content: center;
  padding-top: 10px;
}

.fav-btn {
  padding: 10px 28px;
  border: 2px solid #ffd700;
  border-radius: 14px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  background: #fff;
  color: #8b4513;
  transition: all 0.3s;
  letter-spacing: 1px;
}
.fav-btn:hover {
  background: #fffef0;
  box-shadow: 0 0 14px rgba(255,215,0,0.3);
}
.fav-btn.active {
  background: linear-gradient(135deg, #ff6b6b, #ee5a5a);
  border-color: #ff6b6b;
  color: #fff;
}

/* Modal transition */
.modal-enter-active, .modal-leave-active { transition: all 0.3s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(0.95); }
.modal-enter-from .modal-card, .modal-leave-to .modal-card { transform: scale(0.9); }
</style>
