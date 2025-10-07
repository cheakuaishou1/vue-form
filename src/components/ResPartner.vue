<template>
  <div v-if="visible" class="modal-mask">
    <div class="modal-wrapper">
      <div class="modal-container">
        <template v-if="!isCreateMode">
          <h3>搜索联系人</h3>
          <div class="modal-search-bar">
            <input v-model="search" placeholder="输入ID/昵称/关键词搜索" class="modal-search" />
          </div>
          <table v-if="partners.length > 0" class="modal-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>名称</th>
                <th>TG Chat ID</th>
                <th>微信ID</th>
                <th>ManyChat ID</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="partner in partners" :key="partner.id" @click="selectPartner(partner)" class="modal-list-item">
                <td>{{ partner.id }}</td>
                <td>{{ partner.name }}</td>
                <td>{{ typeof partner.x_studio_tg_chat_id === 'string' ? partner.x_studio_tg_chat_id : '' }}</td>
                <td>{{ typeof partner.x_wechat_id === 'string' ? partner.x_wechat_id : '' }}</td>
                <td>{{ typeof partner.x_manychat_id === 'string' ? partner.x_manychat_id : '' }}</td>
              </tr>
            </tbody>
          </table>
          <div v-else class="modal-no-result">
            <p style="margin: 16px 0; color: #888;">未找到用户，是否新建？</p>
            <button class="modal-create-btn" @click="isCreateMode = true">新建用户</button>
          </div>
          <button @click="$emit('close')">关闭</button>
        </template>
        <template v-else>
          <h3>新建联系人</h3>
          <form @submit.prevent="createPartner">
            <div class="modal-form-row">
              <label>名称<span style="color:red">*</span></label>
              <input v-model="newPartner.name" required placeholder="请输入名称" />
            </div>
            <div class="modal-form-row">
              <label>微信ID</label>
              <input v-model="newPartner.x_wechat_id" placeholder="可选" />
            </div>
            <div class="modal-form-row">
              <label>ManyChat ID</label>
              <input v-model="newPartner.x_manychat_id" placeholder="可选" />
            </div>
            <div class="modal-form-row">
              <label>TG Chat ID</label>
              <input v-model="newPartner.x_studio_tg_chat_id" placeholder="可选" />
            </div>
            <div class="modal-form-actions">
              <button type="submit" class="modal-create-btn" :disabled="creating">{{ creating ? '提交中...' : '提交' }}</button>
              <button type="button" @click="cancelCreate" style="margin-left:12px;">取消</button>
            </div>
            <div v-if="createError" class="modal-error">{{ createError }}</div>
          </form>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 新建用户相关状态
const isCreateMode = ref(false)
const creating = ref(false)
const createError = ref('')
const newPartner = ref({
  name: '',
  x_wechat_id: '',
  x_manychat_id: '',
  x_studio_tg_chat_id: ''
})
import { ref, computed, watch } from 'vue'
let debounceTimer: ReturnType<typeof setTimeout> | null = null

import type { ResPartner } from '@/types/ResPartner'



const props = defineProps<{ visible: boolean }>()
const emit = defineEmits<{
  (e: 'select', partner: ResPartner): void
  (e: 'close'): void
}>()

const search = ref('')
const loading = ref(false)
const partners = ref<ResPartner[]>([])



async function fetchPartners() {
  if (!search.value || search.value.length < 3) {
    partners.value = []
    return
  }
  loading.value = true
  try {
    const url = `https://dvie1yqu31.execute-api.ap-southeast-1.amazonaws.com/pro/fient/res.partner?search=${encodeURIComponent(search.value)}`
    const res = await fetch(url)
    const data = await res.json()
    partners.value = Array.isArray(data.result) ? data.result : []
  } catch (e) {
    partners.value = []
  } finally {
    loading.value = false
  }
}

watch(search, () => {
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    fetchPartners()
  }, 400)
})

function selectPartner(partner: ResPartner) {
  emit('select', partner)
  emit('close')
}

function cancelCreate() {
  isCreateMode.value = false
  createError.value = ''
  // 清空表单
  newPartner.value = { name: '', x_wechat_id: '', x_manychat_id: '', x_studio_tg_chat_id: '' }
}

async function createPartner() {
  if (!newPartner.value.name) {
    createError.value = '名称为必填项'
    return
  }
  // 三个联系方式至少填一个
  const hasContact = !!(newPartner.value.x_studio_tg_chat_id || newPartner.value.x_wechat_id || newPartner.value.x_manychat_id)
  if (!hasContact) {
    createError.value = '微信ID、ManyChat ID、TG Chat ID 至少填写一个'
    return
  }
  createError.value = ''
  creating.value = true
  try {
    const payload = {
      name: newPartner.value.name,
      x_wechat_id: newPartner.value.x_wechat_id || undefined,
      x_manychat_id: newPartner.value.x_manychat_id || undefined,
      x_studio_tg_chat_id: newPartner.value.x_studio_tg_chat_id || undefined
    }
    const res = await fetch('https://dvie1yqu31.execute-api.ap-southeast-1.amazonaws.com/pro/fient/res.partner', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    const data = await res.json()
    if (data && data.result) {
      // 组装新用户对象
      const partner: ResPartner = {
        id: data.result,
        name: newPartner.value.name,
        x_wechat_id: newPartner.value.x_wechat_id,
        x_manychat_id: newPartner.value.x_manychat_id,
        x_studio_tg_chat_id: newPartner.value.x_studio_tg_chat_id
      }
      emit('select', partner)
      emit('close')
      // 重置状态
      isCreateMode.value = false
      newPartner.value = { name: '', x_wechat_id: '', x_manychat_id: '', x_studio_tg_chat_id: '' }
    } else {
      createError.value = '创建失败，未返回ID'
    }
  } catch (e: any) {
    createError.value = '创建失败：' + (e?.message || e)
  } finally {
    creating.value = false
  }
}

</script>

<style scoped>
.modal-mask {
  position: fixed;
  z-index: 9998;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-wrapper {
  box-sizing: border-box;
  min-width: 320px;
}
.modal-container {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  min-width: 600px;
  max-width: 90vw;
}
.modal-search-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}
.modal-search-field {
  padding: 6px 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
}
.modal-search {
  flex: 1;
  padding: 6px 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.modal-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 10px;
}
.modal-table th, .modal-table td {
  border: 1px solid #eee;
  padding: 6px 8px;
  text-align: left;
  font-size: 14px;
}
.modal-table tr:hover {
  background: #f5f5f5;
  cursor: pointer;
}
.modal-list {
  max-height: 200px;
  overflow-y: auto;
  margin: 0;
  padding: 0;
  list-style: none;
}
.modal-list-item {
  padding: 6px 0;
  cursor: pointer;
  border-bottom: 1px solid #eee;
}
.modal-list-item:hover {
  background: #f5f5f5;
}

.modal-no-result {
  text-align: center;
  margin: 24px 0;
}
.modal-create-btn {
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 6px 24px;
  font-size: 15px;
  cursor: pointer;
  transition: background 0.2s;
}
.modal-create-btn:hover {
  background: #3076c9;
}
.modal-form-row {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  gap: 8px;
}
.modal-form-row label {
  width: 90px;
  text-align: right;
  color: #333;
}
.modal-form-row input {
  flex: 1;
  padding: 6px 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
}
.modal-form-actions {
  margin-top: 16px;
  display: flex;
  align-items: center;
}
.modal-error {
  color: #d93026;
  margin-top: 10px;
  text-align: left;
  font-size: 14px;
}
</style>
