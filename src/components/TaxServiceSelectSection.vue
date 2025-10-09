<template>
  <div>
    <FormKit
      name="x_t_service"
      label="财税业务"
      type="select"
      :options="taxServiceOptions"
      placeholder="请选择财税业务"
      v-model="serviceId"
      :disabled="!taxServiceOptions.length"
    />
    <FormKit
      name="x_t_service_type"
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
const taxServiceOptions = [
  { value: '1', label: '财务做账与申报' },
  { value: '2', label: '企业办理-注册&注销' },
  { value: '3', label: '申请资质/许可证' },
  { value: '4', label: '企业办理-变更' },
  { value: '5', label: '其他服务' }
]
// 二级菜单
const taxServiceTypeOptions = [
  { value: 't11', label: '财务账目', parent: '1' },
  { value: 't12', label: '月度申报', parent: '1' },
  { value: 't13', label: '年度申报', parent: '1' },
  { value: 't14', label: 'ACAR申报', parent: '1' },
  { value: 't15', label: '审计服务', parent: '1' },
  { value: 't21', label: '注册公司', parent: '2' },
  { value: 't22', label: '注册分店', parent: '2' },
  { value: 't23', label: '注册商标', parent: '2' },
  { value: 't24', label: '注销公司', parent: '2' },
  { value: 't25', label: '注销分店', parent: '2' },
  { value: 't26', label: '增加税证', parent: '2' },
  { value: 't27', label: '增加注册资金', parent: '2' },
  { value: 't31', label: '申请建筑资质', parent: '3' },
  { value: 't32', label: '申请矿产资质', parent: '3' },
  { value: 't33', label: '申请食品检测资质', parent: '3' },
  { value: 't34', label: '申请食品条形码资质', parent: '3' },
  { value: 't35', label: '申请医疗资质', parent: '3' },
  { value: 't36', label: '申请生产资质', parent: '3' },
  { value: 't41', label: '变更地址', parent: '4' },
  { value: 't42', label: '变更法人', parent: '4' },
  { value: 't43', label: '变更摘要（电话或邮箱）', parent: '4' },
  { value: 't44', label: '转让股份', parent: '4' },
  { value: 't45', label: '更新商务证/税务证', parent: '4' },
  { value: 't46', label: '变更税证', parent: '4' },
  { value: 't51', label: '代购 VAT 发票', parent: '5' },
  { value: 't52', label: '挂靠地址', parent: '5' },
  { value: 't53', label: '申请配额', parent: '5' },
  { value: 't54', label: '代对接政府', parent: '5' },
  { value: 't55', label: '其他服务', parent: '5' }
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
  return taxServiceTypeOptions.filter(opt => opt.parent === serviceId.value)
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
