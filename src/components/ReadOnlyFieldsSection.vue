<template>
  <div>
    <FormKit name="id" label="商机ID" type="text" :placeholder="formData.id ? '商机ID' : '新建'" :disabled="true" v-model="idString" />
    <FormKit name="type" label="类型" type="select" validation="required" placeholder="请选择类型" value="opportunity" :disabled="true">
      <option value="lead">线索</option>
      <option value="opportunity">商机</option>
    </FormKit>
    <FormKit name="create_date" label="登记日期" type="text" :value="formData.create_date" :placeholder="formData.create_date ? formData.create_date : '无'" :disabled="true" />
    <FormKit name="write_date" label="最后修改日期" type="text" :value="formData.write_date" :placeholder="formData.write_date ? formData.write_date : '无'" :disabled="true" />
  </div>
</template>

<script setup lang="ts">
import { toRefs } from 'vue'
const props = defineProps<{ formData: any, idString: any }>()
const { formData, idString } = toRefs(props)
</script>
