<template>
  <div>
    <FormKit
      name="x_l_service"
      label="证照业务"
      type="select"
      :options="licenseServiceOptions"
      placeholder="请选择证照业务"
      v-model="serviceId"
      :disabled="!licenseServiceOptions.length"
    />
    <FormKit
      name="x_l_service_type"
      label="业务类型"
      type="select"
      :options="filteredTypeOptions"
      placeholder="请选择业务类型"
      v-model="serviceTypeId"
      :disabled="!filteredTypeOptions.length || !serviceId"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'

// 一级菜单
const licenseServiceOptions = [
  { value: '1', label: '签证' },
  { value: '2', label: '劳工证' },
  { value: '3', label: '驾照' },
  { value: '4', label: '护照' },
  { value: '5', label: '其他服务' }
]
// 二级菜单
const licenseServiceTypeOptions = [
  { value: 'l11', label: '柬签证续期1个月', parent: '1' },
  { value: 'l12', label: '柬签证续期3个月', parent: '1' },
  { value: 'l13', label: '柬签证续期6个月', parent: '1' },
  { value: 'l14', label: '柬签证续期12个月', parent: '1' },
  { value: 'l15', label: '柬商务签（落地签/E-visa/保关）', parent: '1' },
  { value: 'l16', label: '旅游转商务签', parent: '1' },
  { value: 'l17', label: '中国护照申请其他国家签证', parent: '1' },
  { value: 'l21', label: '劳工证办理', parent: '2' },
  { value: 'l31', label: '中换柬', parent: '3' },
  { value: 'l32', label: '续中', parent: '3' },
  { value: 'l33', label: '续柬', parent: '3' },
  { value: 'l34', label: '考柬驾照', parent: '3' },
  { value: 'l41', label: '护照丢失/损坏补办新', parent: '4' },
  { value: 'l42', label: '护照效期到期补办新', parent: '4' },
  { value: 'l43', label: '旅行证补办', parent: '4' },
  { value: 'l51', label: '工作证明/邀请函/劳动合同', parent: '5' },
  { value: 'l52', label: '无犯罪证明', parent: '5' },
  { value: 'l53', label: '结婚证', parent: '5' },
  { value: 'l54', label: '外交部 & 大使馆资料认证', parent: '5' }
]

const props = defineProps<{
  modelValue?: { serviceId?: string, serviceTypeId?: string }
}>()
const emit = defineEmits(['update:modelValue'])

const serviceId = ref(props.modelValue?.serviceId || '')
const serviceTypeId = ref(props.modelValue?.serviceTypeId || '')

// 标记是否为外部数据更新（用于区分用户操作和数据回填）
const isExternalUpdate = ref(false)

// 联动过滤二级菜单
const filteredTypeOptions = computed(() => {
  if (!serviceId.value) return []
  return licenseServiceTypeOptions.filter(opt => opt.parent === serviceId.value)
})

// 监听一级变化，只在用户操作时自动清空二级
watch(serviceId, (val, oldVal) => {
  if (val !== oldVal && !isExternalUpdate.value) {
    // 只有用户主动选择时才清空二级菜单
    serviceTypeId.value = ''
  }
  emit('update:modelValue', { serviceId: val, serviceTypeId: serviceTypeId.value })
})
// 监听二级变化
watch(serviceTypeId, (val) => {
  emit('update:modelValue', { serviceId: serviceId.value, serviceTypeId: val })
})
// 外部v-model变化时同步内部
watch(() => props.modelValue, async (val) => {
  if (val) {
    // 标记为外部更新，避免自动清空二级菜单
    isExternalUpdate.value = true
    if (val.serviceId !== undefined && val.serviceId !== serviceId.value) {
      serviceId.value = val.serviceId
    }
    if (val.serviceTypeId !== undefined && val.serviceTypeId !== serviceTypeId.value) {
      serviceTypeId.value = val.serviceTypeId
    }
    // 等待下一个事件循环再重置标记，确保所有watch都执行完毕
    await nextTick()
    isExternalUpdate.value = false
  }
}, { immediate: true, deep: true })
</script>
