<template>
  <div>
    <FormKit
      name="x_v_service"
      label="汽车业务"
      type="select"
      :options="vehicleServiceOptions"
      placeholder="请选择汽车业务"
      v-model="serviceId"
      :disabled="!vehicleServiceOptions.length"
    />
    <FormKit
      name="x_v_service_type"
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
const vehicleServiceOptions = [
  { value: '1', label: '租车' },
  { value: '2', label: '售车' },
  { value: '3', label: '租车售后' },
  { value: '4', label: '其它' }
]
// 二级菜单
const vehicleServiceTypeOptions = [
  { value: 'zc1', label: '日租', parent: '1' },
  { value: 'zc2', label: '月租', parent: '1' },
  { value: 'zc3', label: '包车', parent: '1' },
  { value: 'zc4', label: '租车售后', parent: '1' },
  { value: 'sc1', label: '全款购车', parent: '2' },
  { value: 'sc2', label: '分期购车', parent: '2' },
  { value: 'sc3', label: '以租代购', parent: '2' },
  { value: 'sh1', label: '交租金', parent: '3' },
  { value: 'sh2', label: '维修保养', parent: '3' },
  { value: 'sh3', label: '续租/换车/退车', parent: '3' },
  { value: 'qt1', label: '年检', parent: '4' },
  { value: 'qt2', label: '过户', parent: '4' },
  { value: 'qt3', label: '路税', parent: '4' },
  { value: 'qt4', label: '保险', parent: '4' },
  { value: 'qt5', label: '其他汽车资料办理', parent: '4' },
  { value: 'qt6', label: '维修保养', parent: '4' },
  { value: 'qt7', label: '美容装饰', parent: '4' },
  { value: 'qt8', label: '其他', parent: '4' }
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
  return vehicleServiceTypeOptions.filter(opt => opt.parent === serviceId.value)
})

// 监听一级变化，只在用户操作时自动清空二级
watch(serviceId, (val, oldVal) => {
  console.log('serviceId watch triggered:', { val, oldVal, isExternalUpdate: isExternalUpdate.value })
  if (val !== oldVal && !isExternalUpdate.value) {
    // 只有用户主动选择时才清空二级菜单
    console.log('Clearing serviceTypeId due to user selection')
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
  console.log('VehicleServiceSelectSection props.modelValue changed:', val)
  if (val) {
    // 标记为外部更新，避免自动清空二级菜单
    isExternalUpdate.value = true
    
    if (val.serviceId !== undefined && val.serviceId !== serviceId.value) {
      console.log('Setting serviceId from', serviceId.value, 'to', val.serviceId)
      serviceId.value = val.serviceId
    }
    if (val.serviceTypeId !== undefined && val.serviceTypeId !== serviceTypeId.value) {
      console.log('Setting serviceTypeId from', serviceTypeId.value, 'to', val.serviceTypeId)
      serviceTypeId.value = val.serviceTypeId
    }
    
    // 等待下一个事件循环再重置标记，确保所有watch都执行完毕
    await nextTick()
    isExternalUpdate.value = false
  }
}, { immediate: true, deep: true })
</script>
