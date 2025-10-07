<template>
    <FormKit
      name="x_customer_source"
      label="客户来源"
      type="select"
      placeholder="请选择客户来源"
      label-class="formkit-label"
      v-model="localData.x_customer_source"
    >
      <option value="1">新客户</option>
      <option value="2">老客户</option>
      <option value="3">老客户转介绍</option>
      <option value="4">中介</option>
    </FormKit>

    <FormKit
      name="x_status"
      label="对接状态"
      type="select"
      placeholder="请选择对接状态"
      label-class="formkit-label"
      v-model="localData.x_status"
    >
      <option value="1">跟进</option>
      <option value="2">失败</option>
      <option value="3">成交</option>
    </FormKit>

    <FormKit
      v-if="localData.x_status === '3'"
      name="x_deal_date"
      label="成交日期"
      type="date"
      placeholder="请选择成交日期"
      label-class="formkit-label"
      v-model="localData.x_deal_date"
    />
    
    <FormKit
      v-if="localData.x_status === '3'"
      name="x_deal_amount"
      label="成交金额"
      type="number"
      step="0.01"
      placeholder="请输入成交金额"
      label-class="formkit-label"
      v-model="localData.x_deal_amount"
    />

    <FormKit
      v-if="localData.x_status === '3'"
      name="x_deal_commission"
      label="成交佣金"
      type="number"
      step="0.01"
      placeholder="请输入成交佣金"
      label-class="formkit-label"
      v-model="localData.x_deal_commission"
    />

    <FormKit
      v-if="localData.x_status === '1'"
      name="x_remind_date"
      label="提醒开始日期"
      type="date"
      placeholder="请选择提醒开始日期"
      label-class="formkit-label"
      v-model="localData.x_remind_date"
    />

    <FormKit
      v-if="localData.x_status === '2'"
      name="x_failure_cause"
      label="失败原因"
      type="text"
      placeholder="请输入失败原因"
      label-class="formkit-label"
      v-model="localData.x_failure_cause"
    />

    <FormKit
      v-if="localData.x_status === '1' || localData.x_status === '2'"
      name="x_est_budget"
      label="预估预算"
      type="number"
      step="0.01"
      placeholder="请输入预估预算"
      label-class="formkit-label"
      v-model="localData.x_est_budget"
    />

    <FormKit
      v-if="localData.x_status === '1' || localData.x_status === '2'"
      name="x_est_commission"
      label="预估佣金"
      type="number"
      step="0.01"
      placeholder="请输入预估佣金"
      label-class="formkit-label"
      v-model="localData.x_est_commission"
    />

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
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'

interface CommonFields {
  x_customer_source?: string
  x_status?: string
  x_deal_date?: string
  x_deal_amount?: string
  x_deal_commission?: string
  x_remind_date?: string
  x_failure_cause?: string
  x_est_budget?: string
  x_est_commission?: string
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
  x_customer_source: props.modelValue?.x_customer_source || '',
  x_status: props.modelValue?.x_status || '',
  x_deal_date: props.modelValue?.x_deal_date || '',
  x_deal_amount: props.modelValue?.x_deal_amount || '',
  x_deal_commission: props.modelValue?.x_deal_commission || '',
  x_remind_date: props.modelValue?.x_remind_date || '',
  x_failure_cause: props.modelValue?.x_failure_cause || '',
  x_est_budget: props.modelValue?.x_est_budget || '',
  x_est_commission: props.modelValue?.x_est_commission || '',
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
      
      if (val.x_customer_source !== undefined && val.x_customer_source !== localData.value.x_customer_source) {
        localData.value.x_customer_source = val.x_customer_source
      }
      if (val.x_status !== undefined && val.x_status !== localData.value.x_status) {
        localData.value.x_status = val.x_status
      }
      if (val.x_deal_date !== undefined && val.x_deal_date !== localData.value.x_deal_date) {
        localData.value.x_deal_date = val.x_deal_date
      }
      if (val.x_deal_amount !== undefined && val.x_deal_amount !== localData.value.x_deal_amount) {
        localData.value.x_deal_amount = val.x_deal_amount
      }
      if (val.x_deal_commission !== undefined && val.x_deal_commission !== localData.value.x_deal_commission) {
        localData.value.x_deal_commission = val.x_deal_commission
      }
      if (val.x_remind_date !== undefined && val.x_remind_date !== localData.value.x_remind_date) {
        localData.value.x_remind_date = val.x_remind_date
      }
      if (val.x_failure_cause !== undefined && val.x_failure_cause !== localData.value.x_failure_cause) {
        localData.value.x_failure_cause = val.x_failure_cause
      }
      if (val.x_est_budget !== undefined && val.x_est_budget !== localData.value.x_est_budget) {
        localData.value.x_est_budget = val.x_est_budget
      }
      if (val.x_est_commission !== undefined && val.x_est_commission !== localData.value.x_est_commission) {
        localData.value.x_est_commission = val.x_est_commission
      }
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

<style scoped>
/* 强制设置 FormKit select 的文字颜色 */
:deep(.formkit-outer select) {
  color: #000 !important;
  font-weight: normal !important;
}

/* 确保选项文字颜色正常 */
:deep(.formkit-outer select option) {
  color: #000 !important;
  background: #fff !important;
}

/* 选中状态的选项样式 */
:deep(.formkit-outer select option:checked) {
  background-color: #409eff !important;
  color: #fff !important;
}

/* 针对已选择值的情况 */
:deep(.formkit-outer select:valid) {
  color: #000 !important;
}

/* 针对 FormKit 可能的内部类名 */
:deep(.formkit-input select) {
  color: #000 !important;
}

/* 更具体的选择器，覆盖可能的默认样式 */
:deep([data-type="select"] select) {
  color: #000 !important;
}
</style>