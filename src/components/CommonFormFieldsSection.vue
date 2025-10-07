<template>
  <div>
    <FormKit
      name="x_deal_today"
      label="是否当日成交"
      type="select"
      placeholder="请选择"
      label-class="formkit-label"
      v-model="localData.x_deal_today"
    >
      <option value="1">是</option>
      <option value="2">否</option>
    </FormKit>

    <FormKit
      name="x_urgent"
      label="是否紧急"
      type="select"
      placeholder="请选择"
      label-class="formkit-label"
      v-model="localData.x_urgent"
    >
      <option value="1">是</option>
      <option value="2">否</option>
    </FormKit>

    <FormKit
      name="x_customer_level"
      label="客户等级"
      type="select"
      placeholder="请选择客户等级"
      label-class="formkit-label"
      v-model="localData.x_customer_level"
    >
      <option value="1">VIP</option>
      <option value="2">普通</option>
      <option value="3">咨询</option>
    </FormKit>

    <FormKit
      name="x_customer_feedback"
      label="客户反馈/建议"
      type="text"
      placeholder="请输入客户反馈或建议"
      label-class="formkit-label"
      v-model="localData.x_customer_feedback"
    />

    <FormKit
      name="x_remark"
      label="本次交易备注"
      type="text"
      placeholder="请输入本次交易备注"
      label-class="formkit-label"
      v-model="localData.x_remark"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'

interface CommonFields {
  x_deal_today?: string
  x_urgent?: string
  x_customer_level?: string
  x_customer_feedback?: string
  x_remark?: string
}

const props = defineProps<{
  modelValue?: CommonFields
}>()
const emit = defineEmits<{
  'update:modelValue': [value: CommonFields]
}>()

const localData = ref<CommonFields>({
  x_deal_today: props.modelValue?.x_deal_today || '',
  x_urgent: props.modelValue?.x_urgent || '',
  x_customer_level: props.modelValue?.x_customer_level || '',
  x_customer_feedback: props.modelValue?.x_customer_feedback || '',
  x_remark: props.modelValue?.x_remark || ''
})

// 标记是否为外部数据更新
const isExternalUpdate = ref(false)

// 监听内部数据变化，向外发出更新
watch(
  () => localData.value,
  (val) => {
    if (!isExternalUpdate.value) {
      emit('update:modelValue', { ...val })
    }
  },
  { deep: true }
)

// 监听外部数据变化，同步到内部
watch(
  () => props.modelValue,
  async (val) => {
    if (val) {
      isExternalUpdate.value = true
      
      if (val.x_deal_today !== undefined && val.x_deal_today !== localData.value.x_deal_today) {
        localData.value.x_deal_today = val.x_deal_today
      }
      if (val.x_urgent !== undefined && val.x_urgent !== localData.value.x_urgent) {
        localData.value.x_urgent = val.x_urgent
      }
      if (val.x_customer_level !== undefined && val.x_customer_level !== localData.value.x_customer_level) {
        localData.value.x_customer_level = val.x_customer_level
      }
      if (val.x_customer_feedback !== undefined && val.x_customer_feedback !== localData.value.x_customer_feedback) {
        localData.value.x_customer_feedback = val.x_customer_feedback
      }
      if (val.x_remark !== undefined && val.x_remark !== localData.value.x_remark) {
        localData.value.x_remark = val.x_remark
      }
      
      await nextTick()
      isExternalUpdate.value = false
    }
  },
  { immediate: true, deep: true }
)
</script>