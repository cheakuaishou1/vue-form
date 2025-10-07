<template>
  <div class="formkit-outer" style="position:relative;">
    <label class="formkit-label">客户</label>
    <div class="custom-select-input-wrapper" style="position:relative;">
      <input
        class="custom-select-input"
        type="text"
        :value="selectedPartner ? selectedPartner.name : ''"
        placeholder="请选择客户"
        readonly
        @click="showPartnerModal = true"
        required
      />
      <span class="custom-select-search" @click="showPartnerModal = true">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="9" cy="9" r="7" stroke="#888" stroke-width="2" />
          <line x1="14.4142" y1="14" x2="18" y2="17.5858" stroke="#888" stroke-width="2" stroke-linecap="round" />
        </svg>
      </span>
    </div>
    <input type="hidden" name="partner_id" :value="selectedPartner ? selectedPartner.id : ''" />
    <ResPartner
      :visible="showPartnerModal"
      @select="onPartnerSelect"
      @close="showPartnerModal = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import ResPartner from './ResPartner.vue'
import type { ResPartner as ResPartnerType } from '@/types/ResPartner'

const props = defineProps<{
  modelValue?: number | null
  partnerName?: string | null
}>()
const emit = defineEmits(['update:modelValue', 'update:partnerName'])

const selectedPartner = ref<ResPartnerType | null>(null)
const showPartnerModal = ref(false)

// 外部传入id变化时处理
watch(
  () => props.modelValue,
  (id) => {
    if (!id) {
      selectedPartner.value = null
    } else if (!selectedPartner.value || selectedPartner.value.id !== id) {
      // ID变化时，先检查是否有name
      if (props.partnerName) {
        selectedPartner.value = {
          id: id,
          name: props.partnerName,
          x_wechat_id: '',
          x_manychat_id: '',
          x_studio_tg_chat_id: ''
        } as ResPartnerType
      } else {
        fetchPartnerById(id)
      }
    }
  },
  { immediate: true }
)

// 外部传入name变化时处理
watch(
  () => props.partnerName,
  (name) => {
    if (props.modelValue && name && (!selectedPartner.value || selectedPartner.value.name !== name)) {
      selectedPartner.value = {
        id: props.modelValue,
        name: name,
        x_wechat_id: '',
        x_manychat_id: '',
        x_studio_tg_chat_id: ''
      } as ResPartnerType
    }
  },
  { immediate: true }
)

async function fetchPartnerById(id: number) {
  try {
    // 尝试通过搜索API获取用户信息，因为单个ID查询可能不可用
    const url = `https://dvie1yqu31.execute-api.ap-southeast-1.amazonaws.com/pro/fient/res.partner?search=${id}`
    const res = await fetch(url)
    const data = await res.json()
    if (data && data.result && Array.isArray(data.result) && data.result.length > 0) {
      // 查找匹配的ID
      const partner = data.result.find((p: any) => p.id === id)
      if (partner) {
        selectedPartner.value = partner as ResPartnerType
      } else {
        selectedPartner.value = null
      }
    } else {
      selectedPartner.value = null
    }
  } catch {
    selectedPartner.value = null
  }
}

function onPartnerSelect(partner: ResPartnerType) {
  selectedPartner.value = partner
  emit('update:modelValue', partner.id)
  emit('update:partnerName', partner.name)
  showPartnerModal.value = false
}
</script>

<style scoped>
/* 可复用主表单样式 */
.custom-select-input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    max-width: 400px;
}
.custom-select-input {
    width: 100%;
    box-sizing: border-box;
    padding: 8px 32px 8px 8px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    background: #fff;
    font-size: 16px;
    outline: none;
    cursor: pointer;
    transition: border-color 0.2s;
    height: 38px;
}
.custom-select-input:focus {
    border-color: #409eff;
}
.custom-select-search {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    pointer-events: auto;
    cursor: pointer;
    user-select: none;
}
</style>
