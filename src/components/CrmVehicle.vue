<template>
    <div>
        <div class="nav-header">
            <router-link to="/" class="back-home-link">← 返回首页</router-link>
            <button v-if="formData.id" type="button" class="new-btn" @click="onNewClick">+ 新建</button>
        </div>
        <h1 class="crm-title">汽车部CRM表单</h1>
        <FormKit type="form" @submit="submitHandler" :actions="false">
            <ReadOnlyFieldsSection :formData="formData" :idString="idString" />

            <CustomerServiceSection v-model="formData.x_customer_service" department="vehicle" />

            <PartnerSelectSection 
                v-model="partnerIdForComponent" 
                v-model:partnerName="formData.partner_name"
            />
            

            <FormKit name="name" label="商机名称" type="text" validation="required" 
                label-class="formkit-label" v-model="computedName" :disabled="true" />
            
            <VehicleServiceSelectSection
                v-model="vehicleServiceModel"
            />

            <FormKit name="x_v_bmy" label="品牌型号年份" type="text" placeholder="请输入品牌型号年份"
                label-class="formkit-label" v-model="formData.x_v_bmy" />

            <FormKit v-if="vehicleServiceModel.serviceId === '1'" 
                name="x_v_duration" label="租赁时长" type="number" placeholder="请输入租赁时长"
                label-class="formkit-label" v-model="xVDurationString" />

            <FormKit
                v-if="vehicleServiceModel.serviceId === '1'"
                name="x_v_location"
                label="用车地点"
                type="select"
                :options="vehicleLocationOptions"
                placeholder="请选择客人主要用车地点"
                label-class="formkit-label"
                v-model="formData.x_v_location"
            />

            <FormKit
                v-if="vehicleServiceModel.serviceId === '2' && (commonFieldsModel.x_status === '1' || commonFieldsModel.x_status === '2')"
                name="x_matching"
                label="预算匹配度"
                type="select"
                placeholder="请选择预算匹配度"
                label-class="formkit-label"
                v-model="formData.x_matching"
            >
                <option value="1">高</option>
                <option value="2">中</option>
                <option value="3">低</option>
            </FormKit>


            <FormKit
                name="x_buy_insurance"
                label="是否需要购买保险"
                type="select"
                placeholder="请选择"
                label-class="formkit-label"
                v-model="formData.x_buy_insurance"
            >
                <option value="1">是</option>
                <option value="2">否</option>
            </FormKit>

            <CommonFormFieldsSection
                v-model="commonFieldsModel"
            />    
            
            <FormKit
                v-if="(vehicleServiceModel.serviceId === '1' || vehicleServiceModel.serviceId === '2') && (commonFieldsModel.x_status === '1' || commonFieldsModel.x_status === '2')"
                name="x_v_clarity"
                label="需求明确度"
                type="select"
                placeholder="请选择需求明确度"
                label-class="formkit-label"
                v-model="formData.x_v_clarity"
            >
                <option value="1">高</option>
                <option value="2">中</option>
                <option value="3">低</option>
            </FormKit>

            <FormKit
                v-if="vehicleServiceModel.serviceId === '1' && (commonFieldsModel.x_status === '1' || commonFieldsModel.x_status === '2')"
                name="x_v_activeness"
                label="互动频率"
                type="select"
                placeholder="请选择互动频率"
                label-class="formkit-label"
                v-model="formData.x_v_activeness"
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
import { ref, computed, onMounted, nextTick, toRaw, watch } from 'vue'
// import { customerServiceOptions } from '@/data/customerServiceOptions'
// import { vehicleServiceOptions, vehicleServiceTypeOptions } from '@/data/vehicleServiceOptions' // 不再需要，已移至组件内部

// 用车地点选项（与Odoo selection字段保持一致）
const vehicleLocationOptions = [
  { value: '1', label: '金边' },
  { value: '2', label: '西港' },
  { value: '3', label: '财通' },
  { value: '4', label: '木牌' },
  { value: '5', label: '干拉' },
  { value: '6', label: '特本克蒙' },
  { value: '7', label: '边境' },
]

// 汽车业务类型选项（用于获取label）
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
import type { CrmLead } from '@/types/CrmLead'
import { useCrmSubmit } from '@/composables/useCrmSubmit'
import { useCrmLead } from '@/composables/useCrmLead'
import PartnerSelectSection from './PartnerSelectSection.vue'
import CustomerServiceSection from './CustomerServiceSection.vue'
import ReadOnlyFieldsSection from './ReadOnlyFieldsSection.vue'
import VehicleServiceSelectSection from './VehicleServiceSelectSection.vue'
import CommonFormFieldsSection from './CommonFormFieldsSection.vue'

// 表单数据
const formData = ref<Partial<CrmLead>>({})

// 使用提交相关的 composable
const { submitHandler, onSaveClick, onNewClick } = useCrmSubmit(formData, 'vehicle')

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


// 汽车业务二级联动组件的v-model
const vehicleServiceModel = ref({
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
// 旧的汽车业务相关变量已移至 VehicleServiceSelectSection 组件内部
// 客服字段已由<FormKit name="x_customer_service" />自动管理，无需watch
// 客户来源字段现在由 CommonFormFieldsSection 组件管理

// vehicleServiceModel <-> formData 双向同步
watch(
    () => vehicleServiceModel.value,
    (val) => {
        formData.value.x_v_service = val.serviceId
        formData.value.x_v_service_type = val.serviceTypeId
    },
    { deep: true }
)
watch(
    () => formData.value.x_v_service,
    (val) => {
        if (val !== vehicleServiceModel.value.serviceId) {
            vehicleServiceModel.value.serviceId = val || ''
        }
    },
    { immediate: true }
)
watch(
    () => formData.value.x_v_service_type,
    (val) => {
        if (val !== vehicleServiceModel.value.serviceTypeId) {
            vehicleServiceModel.value.serviceTypeId = val || ''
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
// 汽车业务相关的watch逻辑已移至上方的 vehicleServiceModel 同步逻辑

// x_v_duration 字段双向绑定字符串转换
const xVDurationString = computed({
    get: () => formData.value.x_v_duration !== undefined && formData.value.x_v_duration !== null ? String(formData.value.x_v_duration) : '',
    set: (v: string) => {
        formData.value.x_v_duration = v ? Number(v) : undefined
    }
})

// 计算商机名称：partnerName - serviceTypeLabel - 品牌型号年份
const computedName = computed({
    get: () => {
        const parts = []
        
        // 获取客户名称
        if (formData.value.partner_name) {
            parts.push(formData.value.partner_name)
        }
        
        // 获取业务类型label
        if (formData.value.x_v_service_type) {
            const serviceType = vehicleServiceTypeOptions.find(opt => opt.value === formData.value.x_v_service_type)
            if (serviceType) {
                parts.push(serviceType.label)
            }
        }
        
        // 获取品牌型号年份
        if (formData.value.x_v_bmy) {
            parts.push(formData.value.x_v_bmy)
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
    
    // 汽车部固定设置 team_id 为 1
    formData.value.team_id = 1
})

</script>

<style scoped>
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
