// CrmLead 类型：包含所有 x_ 开头自定义字段，必填字段 name、type，以及所有有存储属性的标准字段
export interface CrmLead {
 // 必填字段
  /** 商机名称，必填 */
  name: string;
  /** 类型，必填 */
  type: 'lead' | 'opportunity';

  /** ID */
  id?: number;

  // 标准字段（有存储属性）
  /** 已启用 */
  active?: boolean;
  /** 城市 */
  city?: string;
  /** 颜色索引 */
  color?: number;
  /** 公司 */
  company_id?: number | [number, string];
  /** 联系人姓名 */
  contact_name?: string;
  /** 国家/地区 */
  country_id?: number | [number, string];
  /** 创建日期 */
  create_date?: string;
  /** 创建人 */
  create_uid?: number | [number, string];
  /** 最后操作 */
  date_automation_last?: string;
  /** 关闭日期 */
  date_closed?: string;
  /** 转化日期 */
  date_conversion?: string;
  /** 预期结束 */
  date_deadline?: string;
  /** 最后阶段更新 */
  date_last_stage_update?: string;
  /** 指派日期 */
  date_open?: string;
  /** 待关闭天数 */
  day_close?: number;
  /** 待分配天数 */
  day_open?: number;
  /** 超出年休 */
  days_exceeding_closing?: number;
  /** 日期转换 */
  days_to_convert?: number;
  /** 备注 */
  description?: string;
  /** 潜在的重复线索计数 */
  duplicate_lead_count?: number;
  /** 电子邮件抄送 */
  email_cc?: string;
  /** 电子邮箱域名标准 */
  email_domain_criterion?: string;
  /** 电子邮件 */
  email_from?: string;
  /** 规范化电子邮件 */
  email_normalized?: string;
  /** 电子邮件质量 */
  email_state?: string;
  /** 源事件 */
  event_id?: number | [number, string];
  /** 注册规则 */
  event_lead_rule_id?: number | [number, string];
  /** 预估佣金 */
  expected_revenue?: number;
  /** 工作岗位 */
  function?: string;
  /** 语言 */
  lang_id?: number | [number, string];
  /** 属性 */
  lead_properties?: any;
  /** 丢失原因 */
  lost_reason_id?: number | [number, string];
  /** Medium */
  medium_id?: number | [number, string];
  /** 退回 */
  message_bounce?: number;
  /** 手机号码 */
  mobile?: string;
  /** 订单 */
  order_ids?: number[];
  /** 客户 */
  partner_id?: number | [number, string];
  /** 公司名称 */
  partner_name?: string;
  /** 电话号码 */
  phone?: string;
  /** 已净化号码 */
  phone_sanitized?: string;
  /** 电话号码质量 */
  phone_state?: string;
  /** 优先级 */
  priority?: string;
  /** 概率 */
  probability?: number;
  /** 按比例分配的收入 */
  prorated_revenue?: number;
  /** 循环计划 */
  recurring_plan?: number;
  /** 经常性收入 */
  recurring_revenue?: number;
  /** 预期 MRR */
  recurring_revenue_monthly?: number;
  /** 按比例分配的 MRR */
  recurring_revenue_monthly_prorated?: number;
  /** 按比例分配的经常性收入 */
  recurring_revenue_prorated?: number;
  /** 推荐人 */
  referred?: string;
  /** 源注册 */
  registration_ids?: number[];
  /** Reveal ID */
  reveal_id?: string;
  /** Source */
  source_id?: number | [number, string];
  /** 阶段 */
  stage_id?: number | [number, string];
  /** 省/州 */
  state_id?: number | [number, string];
  /** 街道 */
  street?: string;
  /** 街道2 */
  street2?: string;
  /** 标签 */
  tag_ids?: number[];
  /** 销售团队 */
  team_id?: number | [number, string];
  /** 标题 */
  title?: number | [number, string];
  /** 销售人员 */
  user_id?: number | [number, string];
  /** 网络访问者 */
  visitor_ids?: number[];
  /** 网站 */
  website?: string;
  /** 赢得 */
  won_status?: string;
  /** 最后更新日期 */
  write_date?: string;
  /** 最后更新人 */
  write_uid?: number | [number, string];
  /** 邮编 */
  zip?: string;

  // 以下为所有 x_ 开头的自定义字段
  /** 是否垫付 */
  x_advance_payment?: string;
  /** 是否购买保险 */
  x_buy_insurance?: string;
  /** 联系方式 */
  x_contact?: string;
  /** 商机日期 */
  x_crm_date?: string;
  /** 客户建议 */
  x_customer_feedback?: string;
  /** 客户等级 */
  x_customer_level?: string;
  /** 客服 */
  x_customer_service?: number | [number, string];
  /** 客户来源 */
  x_customer_source?: string;
  /** 成交金额 */
  x_deal_amount?: number;
  /** 成交佣金 */
  x_deal_commission?: number;
  /** 成交日期 */
  x_deal_date?: string;
  /** 是否当日成交 */
  x_deal_today?: string;
  /** 新销售人员 */
  x_employee_id?: number | [number, string];
  /** 预估预算 */
  x_est_budget?: number;
  /** 预估佣金 */
  x_est_commission?: number;
  /** 是否加急 */
  x_expedited?: string;
  /** 失败原因 */
  x_failure_cause?: string;
  /** L 互动频率 */
  x_l_activeness?: string;
  /** 证照业务 */
  x_l_service?: string;
  /** L 业务类型 */
  x_l_service_type?: string;
  /** 匹配度 */
  x_matching?: string;
  /** 多项办理 */
  x_multiple_service?: string;
  /** 备注 */
  x_remark?: string;
  /** 提醒日期 */
  x_remind_date?: string;
  /** 对接状态 */
  x_status?: string;
  /** T 互动频率 */
  x_t_activeness?: string;
  /** 财税明确度 */
  x_t_clarity?: string;
  /** 财税业务 */
  x_t_service?: string;
  /** T 业务类型 */
  x_t_service_type?: string;
  /** 是否紧急 */
  x_urgent?: string;
  /** V 互动频率 */
  x_v_activeness?: string;
  /** 品牌型号年份 */
  x_v_bmy?: string;
  /** 租车明确度 */
  x_v_clarity?: string;
  /** 租赁时长 */
  x_v_duration?: number;
  /** 用车地点 */
  x_v_location?: string;
  /** 汽车业务 */
  x_v_service?: string;
  /** V 业务类型 */
  x_v_service_type?: string;
}
