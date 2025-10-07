<template>
    <div>
    <h1 class="crm-title">汽车部CRM表单</h1>
        <FormKit type="form" @submit="submitHandler" :actions="false">
            <FormKit name="id" label="商机ID" type="text" :placeholder="formData.id ? '商机ID' : '新建'" :disabled="true"
                v-model="idString" />
            
            <FormKit name="type" label="类型" type="select" validation="required" placeholder="请选择类型" value="opportunity"
                :disabled="true">
                <option value="lead">线索</option>
                <option value="opportunity">商机</option>
            </FormKit>

            <FormKit
                name="create_date"
                label="登记日期"
                type="text"
                :value="formData.create_date"
                :placeholder="formData.create_date ? formData.create_date : '无'"
                :disabled="true"
            />

            <FormKit
                name="write_date"
                label="最后修改日期"
                type="text"
                :value="formData.write_date"
                :placeholder="formData.write_date ? formData.write_date : '无'"
                :disabled="true"
            />

            <FormKit
                name="x_customer_service"
                label="客服"
                type="select"
                :options="customerServiceOptions"
                placeholder="请选择客服"
                v-model="selectedCustomerServiceId"
                :disabled="!customerServiceOptions.length"
            />

            <div class="formkit-outer" style="position:relative;">
                <label class="formkit-label">客户</label>
                <div class="custom-select-input-wrapper" style="position:relative;">
                    <input
                        class="custom-select-input"
                        type="text"
                        :value="selectedPartner ? selectedPartner.name : ''"
                        placeholder="请选择客户"
                        readonly
                        @click="showPartnerModal = true"
                        required
                    />
                    <span class="custom-select-search" @click="showPartnerModal = true">
                        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="9" cy="9" r="7" stroke="#888" stroke-width="2" />
                            <line x1="14.4142" y1="14" x2="18" y2="17.5858" stroke="#888" stroke-width="2" stroke-linecap="round" />
                        </svg>
                    </span>
                </div>
                <input type="hidden" name="partner_id" :value="selectedPartner ? selectedPartner.id : ''" />
                <ResPartner
                    :visible="showPartnerModal"
                    @select="onPartnerSelect"
                    @close="showPartnerModal = false"
                />
            </div>
            

            <FormKit name="name" label="商机名称" type="text" validation="required" placeholder="请输入商机名称"
                label-class="formkit-label" v-model="formData.name" />
            
            <FormKit
                name="x_customer_source"
                label="客户来源"
                type="select"
                :options="customerSourceOptions"
                placeholder="请选择客户来源"
                v-model="selectedCustomerSourceId"
                :disabled="!customerSourceOptions.length"
            />

            <FormKit
                name="x_v_service"
                label="汽车业务"
                type="select"
                :options="vehicleServiceOptions"
                placeholder="请选择汽车业务"
                v-model="selectedVehicleServiceId"
                :disabled="!vehicleServiceOptions.length"
            />

            <FormKit
                name="x_v_service_type"
                label="业务类型"
                type="select"
                :options="filteredVehicleServiceTypeOptions"
                placeholder="请选择业务类型"
                v-model="selectedVehicleServiceTypeId"
                :disabled="!filteredVehicleServiceTypeOptions.length || !selectedVehicleServiceId"
            />

            <FormKit name="x_v_bmy" label="品牌型号年份" type="text" placeholder="请输入品牌型号年份"
                label-class="formkit-label" v-model="formData.x_v_bmy" />

            <FormKit v-if="selectedVehicleServiceId === '1'" 
                name="x_v_duration" label="租赁时长" type="number" placeholder="请输入租赁时长"
                label-class="formkit-label" v-model="xVDurationString" />

            <FormKit
                v-if="selectedVehicleServiceId === '1'"
                name="x_v_location"
                label="用车地点"
                type="select"
                :options="vehicleLocationOptions"
                placeholder="请选择客人主要用车地点"
                label-class="formkit-label"
                v-model="formData.x_v_location"
            />

            <FormKit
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
                v-if="selectedVehicleServiceId === '2'"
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
                v-if="selectedVehicleServiceId === '1'"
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

            <FormKit
                name="x_deal_today"
                label="是否当日成交"
                type="select"
                placeholder="请选择"
                label-class="formkit-label"
                v-model="formData.x_deal_today"
            >
                <option value="1">是</option>
                <option value="2">否</option>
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
            <FormKit
                name="x_urgent"
                label="是否紧急"
                type="select"
                placeholder="请选择"
                label-class="formkit-label"
                v-model="formData.x_urgent"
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
                v-model="formData.x_customer_level"
            >
                <option value="1">VIP</option>
                <option value="2">普通</option>
                <option value="3">咨询</option>
            </FormKit>

            <FormKit
                name="x_status"
                label="对接状态"
                type="select"
                placeholder="请选择对接状态"
                label-class="formkit-label"
                v-model="formData.x_status"
            >
                <option value="1">跟进</option>
                <option value="2">失败</option>
                <option value="3">成交</option>
            </FormKit>

            <FormKit
                v-if="formData.x_status === '3'"
                name="x_deal_date"
                label="成交日期"
                type="date"
                placeholder="请选择成交日期"
                label-class="formkit-label"
                v-model="formData.x_deal_date"
            />
            <FormKit
                v-if="formData.x_status === '3'"
                name="x_deal_amount"
                label="成交金额"
                type="number"
                step="0.01"
                placeholder="请输入成交金额"
                label-class="formkit-label"
                v-model="xDealAmountString"
            />

            <FormKit
                v-if="formData.x_status === '3'"
                name="x_deal_commission"
                label="成交佣金"
                type="number"
                step="0.01"
                placeholder="请输入成交佣金"
                label-class="formkit-label"
                v-model="xDealCommissionString"
            />

            <FormKit
                v-if="formData.x_status === '1'"
                name="x_remind_date"
                label="提醒开始日期"
                type="date"
                placeholder="请选择提醒开始日期"
                label-class="formkit-label"
                v-model="formData.x_remind_date"
            />

            <FormKit
                v-if="formData.x_status === '1' || formData.x_status === '2'"
                name="x_est_budget"
                label="预估预算"
                type="number"
                step="0.01"
                placeholder="请输入预估预算"
                label-class="formkit-label"
                v-model="xEstBudgetString"
            />

            <FormKit
                v-if="formData.x_status === '1' || formData.x_status === '2'"
                name="x_est_commission"
                label="预估佣金"
                type="number"
                step="0.01"
                placeholder="请输入预估佣金"
                label-class="formkit-label"
                v-model="xEstCommissionString"
            />

            <FormKit
                name="x_customer_feedback"
                label="客户反馈/建议"
                type="text"
                placeholder="请输入客户反馈或建议"
                label-class="formkit-label"
                v-model="formData.x_customer_feedback"
            />

            <FormKit
                name="x_failure_cause"
                label="失败原因"
                type="text"
                placeholder="请输入失败原因"
                label-class="formkit-label"
                v-model="formData.x_failure_cause"
            />

            <FormKit
                name="x_remark"
                label="本次交易备注"
                type="text"
                placeholder="请输入本次交易备注"
                label-class="formkit-label"
                v-model="formData.x_remark"
            />

            <div style="margin-top: 24px; text-align: center; display: flex; justify-content: center; gap: 16px;">
                <button v-if="!formData.id" type="submit" class="formkit-submit custom-btn">提交</button>
                <button v-if="formData.id" type="button" class="custom-btn" @click="onSaveClick">保存</button>
            </div>
        </FormKit>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick, toRaw, watch } from 'vue'
import { customerServiceOptions } from '@/data/customerServiceOptions'
import { vehicleServiceOptions, vehicleServiceTypeOptions } from '@/data/vehicleServiceOptions'
// 客户来源选项（与Odoo selection字段保持一致）
const customerSourceOptions = [
    { value: '1', label: '新客户' },
    { value: '2', label: '老客户' },
    { value: '3', label: '老客户转介绍' },
    { value: '4', label: '中介' }
]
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
import type { CrmLead } from '@/types/CrmLead'
import type { ResPartner as ResPartnerType } from '@/types/ResPartner'
import ResPartner from './ResPartner.vue'

// 表单数据，模拟ID是否有值
// 允许x_customer_service为[number, string]类型
type CrmLeadWithArray = Omit<CrmLead, 'x_customer_service'> & { x_customer_service?: [number, string] }
const formData = ref<Partial<CrmLeadWithArray>>({})
// 用于FormKit的id字段双向绑定（字符串类型）
const idString = computed({
    get: () => formData.value.id ? String(formData.value.id) : '',
    set: (v: string) => {
        // 只允许外部赋值为数字或空
        formData.value.id = v ? Number(v) : undefined
    }
})

// 客服选择相关
const selectedCustomerServiceId = ref<number | undefined>(undefined)
// 客户来源选择相关
const selectedCustomerSourceId = ref<string | undefined>(undefined)
// 一级菜单选中值
const selectedVehicleServiceId = ref<string | undefined>(undefined)
// 二级菜单选中值
const selectedVehicleServiceTypeId = ref<string | undefined>(undefined)
// 二级菜单联动过滤
const filteredVehicleServiceTypeOptions = computed(() => {
    if (!selectedVehicleServiceId.value) return []
    return vehicleServiceTypeOptions.filter(opt => opt.parent === selectedVehicleServiceId.value)
})
// 客服双向同步
watch(
    () => formData.value.x_customer_service,
    (xcs) => {
        const arr = xcs ? Object.values(xcs) : []
        if (arr.length === 2 && typeof arr[0] === 'number') {
            selectedCustomerServiceId.value = arr[0]
        } else {
            selectedCustomerServiceId.value = undefined
        }
    },
    { immediate: true }
)
watch(
    selectedCustomerServiceId,
    (val) => {
        if (val === undefined) {
            formData.value.x_customer_service = undefined
            return
        }
        const found = (customerServiceOptions as Array<{ value: number, label: string }>).find((opt) => opt.value === val)
        if (found) {
            formData.value.x_customer_service = [found.value, found.label]
        } else {
            formData.value.x_customer_service = undefined
        }
    }
)
// 客户来源双向同步
watch(
    () => formData.value.x_customer_source,
    (val) => {
        selectedCustomerSourceId.value = val as string | undefined
    },
    { immediate: true }
)
watch(
    selectedCustomerSourceId,
    (val) => {
        formData.value.x_customer_source = val
    }
)
// 一级菜单 <-> formData
watch(
    () => formData.value.x_v_service,
    (val) => {
        selectedVehicleServiceId.value = val as string | undefined
    },
    { immediate: true }
)
let lastVServiceInit = true
watch(
    selectedVehicleServiceId,
    (val, oldVal) => {
        formData.value.x_v_service = val
        // 仅在用户主动切换时清空二级菜单（即不是初始化或回填时）
        if (!lastVServiceInit && val !== oldVal) {
            selectedVehicleServiceTypeId.value = undefined
        }
        lastVServiceInit = false
    },
    { immediate: true }
)
// 二级菜单 <-> formData
watch(
    () => formData.value.x_v_service_type,
    (val) => {
        // 保证类型为字符串，且 undefined/null 时不赋值
        if (val === undefined || val === null) {
            selectedVehicleServiceTypeId.value = undefined
        } else {
            selectedVehicleServiceTypeId.value = String(val)
        }
    },
    { immediate: true }
)
watch(
    selectedVehicleServiceTypeId,
    (val) => {
        formData.value.x_v_service_type = val
    }
)

// x_v_duration 字段双向绑定字符串转换
const xVDurationString = computed({
    get: () => formData.value.x_v_duration !== undefined && formData.value.x_v_duration !== null ? String(formData.value.x_v_duration) : '',
    set: (v: string) => {
        formData.value.x_v_duration = v ? Number(v) : undefined
    }
})

// x_est_budget 字段双向绑定字符串转换
const xEstBudgetString = computed({
    get: () => formData.value.x_est_budget !== undefined && formData.value.x_est_budget !== null ? String(formData.value.x_est_budget) : '',
    set: (v: string) => {
        formData.value.x_est_budget = v ? Number(v) : undefined
    }
})
// x_est_commission 字段双向绑定字符串转换
const xEstCommissionString = computed({
    get: () => formData.value.x_est_commission !== undefined && formData.value.x_est_commission !== null ? String(formData.value.x_est_commission) : '',
    set: (v: string) => {
        formData.value.x_est_commission = v ? Number(v) : undefined
    }
})
// x_deal_amount 字段双向绑定字符串转换
const xDealAmountString = computed({
    get: () => formData.value.x_deal_amount !== undefined && formData.value.x_deal_amount !== null ? String(formData.value.x_deal_amount) : '',
    set: (v: string) => {
        formData.value.x_deal_amount = v ? Number(v) : undefined
    }
})
// x_deal_commission 字段双向绑定字符串转换
const xDealCommissionString = computed({
    get: () => formData.value.x_deal_commission !== undefined && formData.value.x_deal_commission !== null ? String(formData.value.x_deal_commission) : '',
    set: (v: string) => {
        formData.value.x_deal_commission = v ? Number(v) : undefined
    }
})

// customerServiceOptions 已从独立数据文件导入

const selectedPartner = ref<ResPartnerType | null>(null)
const showPartnerModal = ref(false)

// 解析URL参数
function getQueryParam(name: string): string | null {
    const params = new URLSearchParams(window.location.search)
    return params.get(name)
}

// 根据ID获取详情并填充表单
async function fetchLeadById(id: string) {
    try {
        const res = await fetch(`https://dvie1yqu31.execute-api.ap-southeast-1.amazonaws.com/pro/fient/crm.lead/${id}`)
        const data = await res.json()
        if (data && data.result && data.result.length > 0) {
            const lead = data.result[0]
            // 批量填充主表单字段
            Object.assign(formData.value, lead)
            // create_date 和 write_date 转为+7区时间
            // 处理 'YYYY-MM-DD HH:mm:ss' 字符串为+7区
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
            formData.value.create_date = toPlus7(formData.value.create_date as string)
            formData.value.write_date = toPlus7(formData.value.write_date as string)
            // x_v_bmy为undefined或空字符串时转为空字符串，避免前端显示false
            if (formData.value.x_v_bmy === undefined || formData.value.x_v_bmy === null) {
                formData.value.x_v_bmy = ''
            }
            // x_customer_feedback/x_remark为布尔false时转为空字符串，避免前端显示false
            if (typeof formData.value.x_customer_feedback === 'boolean' && formData.value.x_customer_feedback === false) {
                formData.value.x_customer_feedback = ''
            }
            if (typeof formData.value.x_remark === 'boolean' && formData.value.x_remark === false) {
                formData.value.x_remark = ''
            }
            if (typeof formData.value.x_failure_cause === 'boolean' && formData.value.x_failure_cause === false) {
                formData.value.x_failure_cause = ''
            }
            // 数据回填后，等待watch触发再调试输出
            await nextTick()
            // 手动同步二级菜单v-model，确保回显
            if (formData.value.x_v_service_type) {
                selectedVehicleServiceTypeId.value = String(formData.value.x_v_service_type)
            }
            // partner_id 处理
            if (Array.isArray(lead.partner_id) && lead.partner_id.length >= 2) {
                selectedPartner.value = {
                    id: lead.partner_id[0],
                    name: lead.partner_id[1],
                    // 其它字段可选填充
                } as ResPartnerType
            } else {
                selectedPartner.value = null
            }
            // x_customer_service 只赋值formData，并强制触发v-model响应
            const xcs = formData.value.x_customer_service
            const arr = xcs ? Object.values(xcs) : []
            if (arr.length === 2 && typeof arr[0] === 'number') {
                await nextTick()
                selectedCustomerServiceId.value = arr[0]
            } else {
                await nextTick()
                selectedCustomerServiceId.value = undefined
            }
            // 其它字段可按需补充
        }
    } catch (e) {
        // 可选：错误提示
        // alert('获取详情失败')
    }
}

onMounted(() => {
    const id = getQueryParam('id')
    const xcs = getQueryParam('x_customer_service')
    if (id) {
        // 有id时，完全以后端数据为准，忽略x_customer_service参数
        fetchLeadById(id)
    } else if (xcs) {
        // 仅有x_customer_service参数时，确保options已初始化再赋值
        nextTick(() => {
            const xcsNum = Number(xcs)
            const found = (customerServiceOptions as Array<{ value: number | string, label: string }>).find(opt => Number(opt.value) === xcsNum)
            if (found) {
                formData.value.x_customer_service = [Number(found.value), found.label]
            } else {
                formData.value.x_customer_service = undefined
            }
        })
    }
    // ...existing code...
})

function onPartnerSelect(partner: ResPartnerType) {
    selectedPartner.value = partner
    showPartnerModal.value = false
}
// 样式：下拉列表
// ...existing code...

/* 合并下拉样式到主 <style scoped> 块 */

async function submitHandler(data: CrmLead) {
    // 合并客户ID到data
    if (selectedPartner.value) {
        data.partner_id = selectedPartner.value.id
    }
    // 只在ID为空时才提交
    if (!formData.value.id) {
        try {
            const payload = {
                name: data.name,
                type: data.type,
                partner_id: data.partner_id
            }
            const res = await fetch('https://dvie1yqu31.execute-api.ap-southeast-1.amazonaws.com/pro/fient/crm.lead', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })
            const result = await res.json()
            if (result && result.result) {
                formData.value.id = result.result
                // 可选：弹窗提示
                alert('创建成功，ID为：' + result.result)
            } else {
                alert('创建失败，未返回ID')
            }
        } catch (e) {
            alert('提交失败：' + (e instanceof Error ? e.message : e))
        }
    } else {
        alert('已有ID，不能重复创建！')
    }
}
async function onSaveClick() {
    if (!formData.value.id) {
        alert('请先创建商机，或通过ID参数加载后再保存！')
        return
    }
    // 只提交页面实际字段
    const patchData: Record<string, any> = {}
    // 只包含页面字段
    if (formData.value.name !== undefined) patchData.name = formData.value.name
    if (formData.value.type !== undefined) patchData.type = formData.value.type
    if (formData.value.x_customer_service !== undefined) patchData.x_customer_service = formData.value.x_customer_service
    if (formData.value.x_customer_source !== undefined) patchData.x_customer_source = formData.value.x_customer_source
    if (formData.value.x_v_service !== undefined) patchData.x_v_service = formData.value.x_v_service
    if (formData.value.x_v_service_type !== undefined) patchData.x_v_service_type = formData.value.x_v_service_type
    if (formData.value.x_v_bmy !== undefined) patchData.x_v_bmy = formData.value.x_v_bmy
    if (formData.value.x_v_duration !== undefined) patchData.x_v_duration = formData.value.x_v_duration
    if (formData.value.x_v_location !== undefined) patchData.x_v_location = formData.value.x_v_location
    if (formData.value.x_v_clarity !== undefined) patchData.x_v_clarity = formData.value.x_v_clarity
    if (formData.value.x_v_activeness !== undefined) patchData.x_v_activeness = formData.value.x_v_activeness
    if (formData.value.x_matching !== undefined) patchData.x_matching = formData.value.x_matching
    if (formData.value.x_deal_today !== undefined) patchData.x_deal_today = formData.value.x_deal_today
    if (formData.value.x_buy_insurance !== undefined) patchData.x_buy_insurance = formData.value.x_buy_insurance
    if (formData.value.x_urgent !== undefined) patchData.x_urgent = formData.value.x_urgent
    if (formData.value.x_customer_level !== undefined) patchData.x_customer_level = formData.value.x_customer_level
    if (formData.value.x_customer_feedback !== undefined) patchData.x_customer_feedback = formData.value.x_customer_feedback
    if (formData.value.x_remark !== undefined) patchData.x_remark = formData.value.x_remark
    if (formData.value.x_status !== undefined) patchData.x_status = formData.value.x_status
    if (formData.value.x_remind_date !== undefined) patchData.x_remind_date = formData.value.x_remind_date
    if (formData.value.x_est_budget !== undefined) patchData.x_est_budget = formData.value.x_est_budget
    if (formData.value.x_est_commission !== undefined) patchData.x_est_commission = formData.value.x_est_commission
    if (formData.value.x_failure_cause !== undefined) patchData.x_failure_cause = formData.value.x_failure_cause
    if (formData.value.x_deal_date !== undefined) patchData.x_deal_date = formData.value.x_deal_date
    if (formData.value.x_deal_amount !== undefined) patchData.x_deal_amount = formData.value.x_deal_amount
    if (formData.value.x_deal_commission !== undefined) patchData.x_deal_commission = formData.value.x_deal_commission
    // ...可根据需要继续添加其它字段...

    // 客户ID处理
    if (selectedPartner.value) {
        patchData.partner_id = selectedPartner.value.id
    }
    try {
        const res = await fetch(`https://dvie1yqu31.execute-api.ap-southeast-1.amazonaws.com/pro/fient/crm.lead/${formData.value.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(patchData)
        })
        const result = await res.json()
        if (result && result.result === true) {
            alert('保存成功！')
        } else if (result && result.error && result.error.data && result.error.data.message) {
            alert('保存失败：' + result.error.data.message)
        } else {
            alert('保存失败，未知错误')
        }
    } catch (e) {
        alert('保存失败：' + (e instanceof Error ? e.message : e))
    }
}
</script>

<style scoped>
.custom-select-input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    max-width: 400px;
}

.custom-select-input {
    width: 100%;
    box-sizing: border-box;
    padding: 8px 32px 8px 8px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    background: #fff;
    font-size: 16px;
    outline: none;
    cursor: pointer;
    transition: border-color 0.2s;
    height: 38px;
}

.custom-select-input:focus {
    border-color: #409eff;
}

.custom-select-search {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    pointer-events: auto;
    cursor: pointer;
    user-select: none;
}

/* 自定义按钮样式，可根据需要调整 */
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



.crm-title {
    text-align: left;
    width: 100%;
    margin: 24px 0 16px 0;
    font-size: 2rem;
    font-weight: bold;
}

.partner-dropdown {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    z-index: 10;
    background: #fff;
    border: 1px solid #d1d5db;
    border-radius: 0 0 6px 6px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    max-height: 220px;
    overflow-y: auto;
    margin: 0;
    padding: 0;
    list-style: none;
}
.partner-dropdown-item {
    padding: 8px 12px;
    cursor: pointer;
    font-size: 15px;
    transition: background 0.15s;
}
.partner-dropdown-item:hover {
    background: #f5f5f5;
}

</style>
