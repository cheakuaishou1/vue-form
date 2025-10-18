<template>
  <FormKit
    name="x_customer_service"
    label="客服"
    type="select"
    :options="filteredOptions"
    placeholder="请选择客服"
    :disabled="!filteredOptions.length"
    :model-value="displayValue"
    @update:model-value="handleUpdate"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'

// 客服静态选项列表，直接定义在组件内部
const customerServiceOptions = [
  { value: 1, label: 'ANTONY LIU（刘德冬）' },
  { value: 15, label: 'BUT MLOB' },
  { value: 88, label: 'CHAN PANHA' },
  { value: 59, label: 'CHAN SEYHA（小焕）' },
  { value: 70, label: 'CHEA SA（玉莎）' },
  { value: 85, label: 'CHHEN OUDOM（小龙）' },
  { value: 9, label: 'CHHOUR CHANSREYPICH （蔡姐）' },
  { value: 31, label: 'CHUM SOKCHAN（詹淑莲）' },
  { value: 91, label: 'Chhorng' },
  { value: 42, label: 'DOME SOVANNA （金娜）' },
  { value: 48, label: 'EANG SREYNOCH （秀娜）' },
  { value: 74, label: 'HENG CHANTHOEUN' },
  { value: 39, label: 'HENG LIDA（丽达）' },
  { value: 64, label: 'HUY TOKLA（张美珍）' },
  { value: 87, label: 'KHATH TOLA' },
  { value: 21, label: 'KHOV KIMENG（许金英）' },
  { value: 80, label: 'KHOV KIMKHENG（金卿）' },
  { value: 72, label: 'KIMSEURN RAKSMEY（妍光）' },
  { value: 60, label: 'KOK VENG RUN（小伦）' },
  { value: 68, label: 'KRY SEMINH（世明）' },
  { value: 6, label: 'LANG CHANSOPHEA（小梁）' },
  { value: 55, label: 'LAO HKICHSEAM（阿梅）' },
  { value: 63, label: 'LEOM MUYHEAK（美叶）' },
  { value: 56, label: 'ME SEANGHONG（小红）' },
  { value: 76, label: 'MEAM DANIN' },
  { value: 61, label: 'MOM TOLA' },
  { value: 20, label: 'NOV VORNTOLA' },
  { value: 25, label: 'OENG SUY SEANG（Xiang）' },
  { value: 14, label: 'OM LYTA' },
  { value: 73, label: 'OU CHETTRA（吴金大）' },
  { value: 45, label: 'PHANN SREYNUON' },
  { value: 46, label: 'PHY VOUCHNAI' },
  { value: 7, label: 'POHN SOKAM（天助）' },
  { value: 2, label: 'POV KEOMONYROTH 小高' },
  { value: 90, label: 'Pat' },
  { value: 49, label: 'Phlong Chantha' },
  { value: 82, label: 'SARAT LEAKANA' },
  { value: 58, label: 'SENG SOKTHEA' },
  { value: 12, label: 'SOY REAKSMEY' },
  { value: 62, label: 'TE MEYNY（美妮）' },
  { value: 3, label: 'TUN THEANY（小永）' },
  { value: 54, label: 'Tai Huyty（小吴）' },
  { value: 71, label: 'VON KOLAP' },
  { value: 83, label: 'VONG SAO' },
  { value: 65, label: 'YAN ROTHA' },
  { value: 96, label: 'UM DARAPUT' },
  { value: 100, label: 'MON SIEVMEY' }
]

// 定义 props 和 emits 来支持 v-model
const props = defineProps<{
  modelValue?: number | [number, string]
  // 可选：通过ID数组过滤显示的客服选项
  allowedIds?: number[]
  // 可选：通过部门名称过滤（如果客服有部门标识）
  department?: 'vehicle' | 'tax' | 'license' | 'all'
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number | undefined]
}>()

// 根据过滤条件计算可用的客服选项
const filteredOptions = computed(() => {
  // 如果指定了allowedIds，只显示这些ID的客服
  if (props.allowedIds && props.allowedIds.length > 0) {
    return customerServiceOptions.filter(option => props.allowedIds!.includes(option.value))
  }
  
  // 如果指定了部门，可以根据部门过滤（需要你补充具体的部门逻辑）
  if (props.department && props.department !== 'all') {
    // 这里可以根据实际需求定义各部门对应的客服ID
    const departmentMapping: Record<string, number[]> = {
      vehicle: [3, 21], // 汽车部客服IDs
      tax: [64, 55], // 财税部客服IDs  
      license: [48, 65, 96, 100] // 证照部客服IDs
    }
    
    const allowedIds = departmentMapping[props.department] || []
    return customerServiceOptions.filter(option => allowedIds.includes(option.value))
  }
  
  // 默认显示所有客服
  return customerServiceOptions
})

// 计算显示值：如果是数组则取第一个元素，否则直接使用
const displayValue = computed(() => {
  if (Array.isArray(props.modelValue)) {
    return props.modelValue[0]
  }
  return props.modelValue
})

// 处理值变化
function handleUpdate(value: unknown) {
  emit('update:modelValue', typeof value === 'number' ? value : undefined)
}
</script>
