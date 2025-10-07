// 一级菜单：汽车业务
export const vehicleServiceOptions = [
  { value: '1', label: '租车' },
  { value: '2', label: '售车' },
  { value: '3', label: '租车售后' },
  { value: '4', label: '其它' }
]

// 二级菜单：业务类型
export const vehicleServiceTypeOptions = [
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
