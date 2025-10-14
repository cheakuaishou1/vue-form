import type { Ref } from 'vue'
import { useRouter } from 'vue-router'
import type { CrmLead } from '@/types/CrmLead'

export function useCrmSubmit(formData: Ref<Partial<CrmLead>>, department?: string) {
  const router = useRouter()
  
  /**
   * 清理数据，移除空字符串的日期字段和只读字段
   */
  function cleanPayload(data: Record<string, any>) {
    const cleaned: Record<string, any> = {}
    
    // 日期字段列表
    const dateFields = ['x_remind_date', 'x_deal_date']
    
    // 只读字段列表（创建和保存时都不应包含）
    const readOnlyFields = ['id', 'create_date', 'write_date']
    
    // Many2one字段列表（需要从[id, name]格式转换为id）
    const many2oneFields = [
      'stage_id', 'user_id', 'team_id', 'partner_id', 'company_id', 
      'campaign_id', 'medium_id', 'source_id', 'country_id', 'state_id',
      'title', 'lang_id', 'create_uid', 'write_uid', 'lost_reason_id',
      'activity_type_id', 'activity_user_id', 'event_id', 'event_lead_rule_id',
      'x_customer_service', 'x_employee_id'
    ]
    
    for (const [key, value] of Object.entries(data)) {
      // 跳过只读字段
      if (readOnlyFields.includes(key)) {
        continue
      }
      
      // 跳过 undefined 和 null
      if (value === undefined || value === null) {
        continue
      }
      
      // 日期字段：跳过空字符串
      if (dateFields.includes(key) && value === '') {
        continue
      }
      
      // Many2one字段：如果是数组格式[id, name]，只取id；如果是false，跳过
      if (many2oneFields.includes(key)) {
        if (Array.isArray(value) && value.length >= 1) {
          cleaned[key] = value[0] // 只取ID部分
        } else if (value !== false) {
          cleaned[key] = value // 保持原值（如果是单个ID）
        }
        // 如果是false，跳过不包含
        continue
      }
      
      // 其他字段：包含空字符串（某些字段可能需要空字符串）
      cleaned[key] = value
    }
    
    return cleaned
  }

  /**
   * 提交新建商机
   */
  async function submitHandler(data: CrmLead) {
    // 只在ID为空时才提交
    if (!formData.value.id) {
      try {
        // 构建要提交的数据，包含所有表单字段
        const payload: Record<string, any> = { ...formData.value }

        // 清理数据，移除可能导致错误的空值
        const cleanedPayload = cleanPayload(payload)

        const res = await fetch('https://dvie1yqu31.execute-api.ap-southeast-1.amazonaws.com/pro/fient/crm.lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(cleanedPayload)
        })
        const result = await res.json()
        if (result && result.result) {
          formData.value.id = result.result
          alert('创建成功，ID为：' + result.result)
          // 使用Vue Router进行重定向，保持当前路由并添加id参数
          router.push({
            path: router.currentRoute.value.path,
            query: { ...router.currentRoute.value.query, id: result.result }
          })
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

  /**
   * 保存现有商机
   */
  async function onSaveClick() {
    if (!formData.value.id) {
      alert('请先创建商机，或通过ID参数加载后再保存！')
      return
    }

    // 构建要提交的数据，过滤掉 undefined 的字段
    const patchData: Record<string, any> = { ...formData.value }

    // 清理数据，移除可能导致错误的空值
    const cleanedPatchData = cleanPayload(patchData)

    try {
      const res = await fetch(`https://dvie1yqu31.execute-api.ap-southeast-1.amazonaws.com/pro/fient/crm.lead/${formData.value.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanedPatchData)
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

  /**
   * 新建商机 - 清空表单并跳转到无ID的页面
   */
  function onNewClick() {
    // 清空表单数据
    Object.keys(formData.value).forEach(key => {
      delete (formData.value as any)[key]
    })
    
    // 设置默认值
    formData.value.type = 'opportunity'
    
    // 根据部门设置对应的 team_id
    if (department === 'vehicle') {
      formData.value.team_id = 1
    } else if (department === 'tax') {
      formData.value.team_id = 7
    } else if (department === 'license') {
      formData.value.team_id = 8
    }
    
    // 跳转到当前路径但不带ID参数，保留其他查询参数（如x_customer_service）
    const currentQuery = { ...router.currentRoute.value.query }
    delete currentQuery.id
    
    router.push({
      path: router.currentRoute.value.path,
      query: currentQuery
    })
  }

  return {
    submitHandler,
    onSaveClick,
    onNewClick
  }
}