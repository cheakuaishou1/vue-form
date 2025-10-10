import type { Ref } from 'vue'
import { nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { CrmLead } from '@/types/CrmLead'

export function useCrmLead(formData: Ref<Partial<CrmLead>>) {
  const route = useRoute()
  
  /**
   * 根据ID获取商机详情并填充表单
   */
  async function fetchLeadById(id: string) {
    try {
      const res = await fetch(`https://dvie1yqu31.execute-api.ap-southeast-1.amazonaws.com/pro/fient/crm.lead/${id}`)
      const data = await res.json()
      
      if (data && data.result && data.result.length > 0) {
        const lead = data.result[0]
        
        // 批量填充主表单字段
        Object.assign(formData.value, lead)
        
        // 处理特殊字段 - 在 Object.assign 之后处理，避免被覆盖
        // partner_id 处理
        if (Array.isArray(lead.partner_id) && lead.partner_id.length >= 2) {
          formData.value.partner_id = lead.partner_id[0] // 只保留ID
          formData.value.partner_name = lead.partner_id[1] // 单独设置name
        } else if (typeof lead.partner_id === 'number') {
          formData.value.partner_id = lead.partner_id
          formData.value.partner_name = undefined
        } else {
          formData.value.partner_id = undefined
          formData.value.partner_name = undefined
        }
        
        // x_v_bmy为undefined或空字符串时转为空字符串，避免前端显示false
        if (formData.value.x_v_bmy === undefined || formData.value.x_v_bmy === null) {
          formData.value.x_v_bmy = ''
        }
        
        // 批量处理为false时转为空字符串
        const fieldsToProcess = ['x_customer_feedback', 'x_remark', 'x_failure_cause', 'partner_name']
        fieldsToProcess.forEach(key => {
          if (typeof (formData.value as any)[key] === 'boolean' && (formData.value as any)[key] === false) {
            (formData.value as any)[key] = ''
          }
        })
        
        // x_customer_service 字段处理
        // Odoo返回[x, y]数组，FormKit select只认id，需转为number类型id
        if (Array.isArray(formData.value.x_customer_service) && formData.value.x_customer_service.length > 0) {
          formData.value.x_customer_service = Number(formData.value.x_customer_service[0])
        } else if (typeof formData.value.x_customer_service === 'string') {
          formData.value.x_customer_service = Number(formData.value.x_customer_service)
        }
        
        // 数据回填后，等待watch触发
        await nextTick()
      }
    } catch (e) {
      // 可选：错误提示
      console.error('获取商机详情失败:', e)
    }
  }

  /**
   * 解析URL参数 - 使用Vue Router的route对象
   */
  function getQueryParam(name: string): string | null {
    const value = route.query[name]
    return Array.isArray(value) ? value[0] || null : value || null
  }

  /**
   * 监听路由查询参数变化，自动加载数据
   */
  function watchRouteQuery() {
    watch(
      () => route.query.id,
      (newId, oldId) => {
        if (newId && newId !== oldId) {
          // 当ID参数变化时，自动加载数据
          fetchLeadById(newId as string)
        } else if (!newId && oldId) {
          // 当ID参数被移除时，清空表单数据
          Object.keys(formData.value).forEach(key => {
            delete (formData.value as any)[key]
          })
          // 设置默认值
          formData.value.type = 'opportunity'
          
          // 检查是否有客服预设参数
          const xcs = getQueryParam('x_customer_service')
          if (xcs) {
            const xcsNum = Number(xcs)
            if (!isNaN(xcsNum) && xcsNum > 0) {
              formData.value.x_customer_service = xcsNum
            }
          }
        }
      },
      { immediate: true }
    )
  }

  return {
    fetchLeadById,
    getQueryParam,
    watchRouteQuery
  }
}