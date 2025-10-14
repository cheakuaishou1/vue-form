<template>
    <div>
        <div class="nav-header">
            <router-link to="/" class="back-home-link">← 返回首页</router-link>
            <button v-if="formData.id" type="button" class="new-btn" @click="onNewClick">+ 新建</button>
        </div>
        <h1 class="crm-title">财税部CRM表单</h1>
        <FormKit type="form" @submit="submitHandler" :actions="false">
            <ReadOnlyFieldsSection :formData="formData" :idString="idString" />

            <CustomerServiceSection v-model="formData.x_customer_service" department="tax"/>

            <PartnerSelectSection 
                v-model="partnerIdForComponent" 
                v-model:partnerName="formData.partner_name"
            />
            

            <FormKit name="name" label="商机名称" type="text" validation="required" 
                label-class="formkit-label" v-model="computedName" :disabled="true" />

            <TaxServiceSelectSection
                v-model="taxServiceModel"
            />

            <CommonFormFieldsSection
                v-model="commonFieldsModel"
            />         

            <FormKit
                v-if="commonFieldsModel.x_status === '1' || commonFieldsModel.x_status === '2'"
                name="x_t_clarity"
                label="需求明确度"
                type="select"
                placeholder="请选择需求明确度"
                label-class="formkit-label"
                v-model="formData.x_t_clarity"
            >
                <option value="1">高</option>
                <option value="2">中</option>
                <option value="3">低</option>
            </FormKit>

            <FormKit
                v-if="commonFieldsModel.x_status === '1' || commonFieldsModel.x_status === '2'"
                name="x_t_activeness"
                label="互动频率"
                type="select"
                placeholder="请选择互动频率"
                label-class="formkit-label"
                v-model="formData.x_t_activeness"
            >
                <option value="1">高频</option>
                <option value="2">普通</option>
                <option value="3">被动</option>
            </FormKit>   
            
            <div style="margin-top: 24px; text-align: center; display: flex; justify-content: center; gap: 16px;">
                <button v-if="!formData.id" type="submit" class="formkit-submit custom-btn">提交</button>
                <button v-if="formData.id" type="button" class="custom-btn" @click="onSaveClick">保存</button>
            </div>
        </FormKit>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'

import type { CrmLead } from '@/types/CrmLead'
import { useCrmSubmit } from '@/composables/useCrmSubmit'
import { useCrmLead } from '@/composables/useCrmLead'
import PartnerSelectSection from './PartnerSelectSection.vue'
import CustomerServiceSection from './CustomerServiceSection.vue'
import ReadOnlyFieldsSection from './ReadOnlyFieldsSection.vue'
import CommonFormFieldsSection from './CommonFormFieldsSection.vue'
import TaxServiceSelectSection from './TaxServiceSelectSection.vue'

// 财税业务类型选项（用于获取label）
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

// 表单数据
const formData = ref<Partial<CrmLead>>({})

// 使用提交相关的 composable
const { submitHandler, onSaveClick, onNewClick } = useCrmSubmit(formData, 'tax')

// 使用数据获取相关的 composable
const { fetchLeadById, getQueryParam, watchRouteQuery } = useCrmLead(formData)

// 用于FormKit的id字段双向绑定（字符串类型）
const idString = computed({
    get: () => formData.value.id ? String(formData.value.id) : '',
    set: (v: string) => {
        // 只允许外部赋值为数字或空
        formData.value.id = v ? Number(v) : undefined
    }
})

// 处理 partner_id 的类型转换，适配 PartnerSelectSection 组件
const partnerIdForComponent = computed({
    get: () => {
        const partnerId = formData.value.partner_id
        if (Array.isArray(partnerId)) {
            return partnerId[0] || null
        }
        return partnerId || null
    },
    set: (value: number | null) => {
        formData.value.partner_id = value || undefined
    }
})


// 财税业务二级联动组件的v-model
const taxServiceModel = ref({
  serviceId: '',
  serviceTypeId: ''
})

// 通用字段组件的v-model
const commonFieldsModel = ref({
  x_customer_source: '',
  x_status: '',
  x_deal_date: '',
  x_deal_amount: '',
  x_deal_commission: '',
  x_remind_date: '',
  x_failure_cause: '',
  x_est_budget: '',
  expected_revenue: '',
  x_deal_today: '',
  x_urgent: '',
  x_remark: ''
})

// taxServiceModel <-> formData 双向同步
watch(
    () => taxServiceModel.value,
    (val) => {
        formData.value.x_t_service = val.serviceId
        formData.value.x_t_service_type = val.serviceTypeId
    },
    { deep: true }
)
watch(
    () => formData.value.x_t_service,
    (val) => {
        if (val !== taxServiceModel.value.serviceId) {
            taxServiceModel.value.serviceId = val || ''
        }
    },
    { immediate: true }
)
watch(
    () => formData.value.x_t_service_type,
    (val) => {
        if (val !== taxServiceModel.value.serviceTypeId) {
            taxServiceModel.value.serviceTypeId = val || ''
        }
    },
    { immediate: true }
)

// commonFieldsModel <-> formData 双向同步
watch(
    () => commonFieldsModel.value,
    (val) => {
        formData.value.x_customer_source = val.x_customer_source
        formData.value.x_status = val.x_status
        formData.value.x_deal_date = val.x_deal_date
        // 数值字段需要转换为number类型
        formData.value.x_deal_amount = val.x_deal_amount ? Number(val.x_deal_amount) : undefined
        formData.value.x_deal_commission = val.x_deal_commission ? Number(val.x_deal_commission) : undefined
        formData.value.x_remind_date = val.x_remind_date
        formData.value.x_failure_cause = val.x_failure_cause
        formData.value.x_est_budget = val.x_est_budget ? Number(val.x_est_budget) : undefined
        formData.value.expected_revenue = val.expected_revenue ? Number(val.expected_revenue) : undefined
        formData.value.x_deal_today = val.x_deal_today
        formData.value.x_urgent = val.x_urgent
        formData.value.x_remark = val.x_remark
    },
    { deep: true }
)
watch(
    () => ({
        x_customer_source: formData.value.x_customer_source,
        x_status: formData.value.x_status,
        x_deal_date: formData.value.x_deal_date,
        // 数值字段从number转为string
        x_deal_amount: formData.value.x_deal_amount !== undefined && formData.value.x_deal_amount !== null ? String(formData.value.x_deal_amount) : '',
        x_deal_commission: formData.value.x_deal_commission !== undefined && formData.value.x_deal_commission !== null ? String(formData.value.x_deal_commission) : '',
        x_remind_date: formData.value.x_remind_date,
        x_failure_cause: formData.value.x_failure_cause,
        x_est_budget: formData.value.x_est_budget !== undefined && formData.value.x_est_budget !== null ? String(formData.value.x_est_budget) : '',
        expected_revenue: formData.value.expected_revenue !== undefined && formData.value.expected_revenue !== null ? String(formData.value.expected_revenue) : '',
        x_deal_today: formData.value.x_deal_today,
        x_urgent: formData.value.x_urgent,
        x_remark: formData.value.x_remark
    }),
    (val) => {
        Object.assign(commonFieldsModel.value, val)
    },
    { immediate: true, deep: true }
)

// 计算商机名称：partnerName - serviceTypeLabel
const computedName = computed({
    get: () => {
        const parts = []
        
        // 获取客户名称
        if (formData.value.partner_name) {
            parts.push(formData.value.partner_name)
        }
        
        // 获取业务类型label
        if (formData.value.x_t_service_type) {
            const serviceType = taxServiceTypeOptions.find(opt => opt.value === formData.value.x_t_service_type)
            if (serviceType) {
                parts.push(serviceType.label)
            }
        }
        
        const name = parts.join(' - ')
        // 同时更新formData中的name字段
        formData.value.name = name
        return name
    },
    set: () => {
        // 计算字段不允许直接设置
    }
})

// 启用路由查询参数监听
watchRouteQuery()

onMounted(() => {
    const id = getQueryParam('id')
    if (id) {
        fetchLeadById(id)
    } else {
        // 新建时设置默认值
        formData.value.type = 'opportunity'
        
        // 支持通过url参数x_customer_service设置客服字段默认值
        const xcs = getQueryParam('x_customer_service')
        if (xcs) {
            const xcsNum = Number(xcs)
            // 只要是有效数字就设置，不限制特定ID列表
            if (!isNaN(xcsNum) && xcsNum > 0) {
                formData.value.x_customer_service = xcsNum
            }
        }
    }
    
    // 财税部固定设置 team_id 为 7
    formData.value.team_id = 7
})

</script>

<style scoped>
/* 自定义按钮样式 */
.custom-btn {
    background: #409eff;
    color: #fff;
    border: none;
    border-radius: 4px;
    padding: 8px 32px;
    font-size: 16px;
    cursor: pointer;
    transition: background 0.2s;
}

.custom-btn:hover {
    background: #3076c9;
}

.nav-header {
    margin-bottom: 20px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 16px;
}

.new-btn {
    background-color: #28a745;
    color: white;
    border: none;
    padding: 6px 12px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    transition: background-color 0.2s;
    white-space: nowrap;
}

.new-btn:hover {
    background-color: #218838;
}

/* 移动端适配 */
@media (max-width: 768px) {
    .nav-header {
        flex-wrap: wrap;
        gap: 8px;
    }
    
    .new-btn {
        font-size: 12px;
        padding: 4px 8px;
    }
}

.back-home-link {
    color: #409eff;
    text-decoration: none;
    font-size: 16px;
    display: inline-flex;
    align-items: center;
    transition: color 0.2s;
}

.back-home-link:hover {
    color: #66b1ff;
}

.crm-title {
    text-align: left;
    width: 100%;
    margin: 24px 0 16px 0;
    font-size: 2rem;
    font-weight: bold;
}
</style>
