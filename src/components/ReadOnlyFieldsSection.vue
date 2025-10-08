<template>
  <div>
    <FormKit name="id" label="商机ID" type="text" :placeholder="formData.id ? '商机ID' : '新建'" :disabled="true" :value="idString" />
    <FormKit name="type" label="类型" type="select" validation="required" placeholder="请选择类型" v-model="formData.type" value="opportunity" :disabled="true">
      <option value="lead">线索</option>
      <option value="opportunity">商机</option>
    </FormKit>
    <FormKit name="create_date" label="登记日期" type="text" :value="formattedCreateDate" :placeholder="formattedCreateDate ? formattedCreateDate : '无'" :disabled="true" />
    <FormKit name="write_date" label="最后修改日期" type="text" :value="formattedWriteDate" :placeholder="formattedWriteDate ? formattedWriteDate : '无'" :disabled="true" />
  </div>
</template>

<script setup lang="ts">
import { toRefs, computed } from 'vue'
const props = defineProps<{ formData: any, idString: any }>()
const { formData, idString } = toRefs(props)

// 处理 'YYYY-MM-DD HH:mm:ss' 字符串为+7区时间
function toPlus7(str: string | undefined): string | undefined {
  if (!str) return str
  // 兼容 'YYYY-MM-DD HH:mm:ss' 格式
  const m = str.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})$/)
  if (m) {
    // 先转为UTC时间
    const utc = Date.UTC(
      Number(m[1]), Number(m[2]) - 1, Number(m[3]),
      Number(m[4]), Number(m[5]), Number(m[6])
    )
    // 加7小时
    const plus7 = utc + 7 * 3600 * 1000
    const d = new Date(plus7)
    const pad = (n: number) => n.toString().padStart(2, '0')
    return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`
  }
  return str
}

// 计算格式化后的时间
const formattedCreateDate = computed(() => toPlus7(formData.value.create_date as string))
const formattedWriteDate = computed(() => toPlus7(formData.value.write_date as string))
</script>
