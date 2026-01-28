/**
 * Excel 模板下载工具
 *
 * 功能：
 * - 根据当前学段生成对应的 Excel 模板
 * - 包含示例数据和填写说明
 * - 自动设置列宽和样式
 */

import * as XLSX from 'xlsx'

// 学段类型
type SchoolStage = 'kindergarten' | 'primary' | 'middle'

// 学段对应的中文名称
const stageNames: Record<SchoolStage, string> = {
  kindergarten: '幼儿园',
  primary: '小学',
  middle: '初中'
}

// 各学段的示例数据
const templateData: Record<SchoolStage, {
  name: string
  gender: string
  tags: string
  style: string
}> = {
  kindergarten: {
    name: '小红',
    gender: '女',
    tags: '活泼、懂事',
    style: '活泼小马'
  },
  primary: {
    name: '小明',
    gender: '男',
    tags: '认真、积极',
    style: '龙马精神'
  },
  middle: {
    name: '小华',
    gender: '女',
    tags: '自律、踏实',
    style: '策马扬鞭'
  }
}

/**
 * 下载 Excel 模板
 * @param stage 学段
 */
export function downloadTemplate(stage: SchoolStage): void {
  const data = templateData[stage]
  const stageName = stageNames[stage]

  // 创建工作表数据
  const wsData = [
    ['姓名', '性别', '表现/性格标签', '评语风格'],
    [data.name, data.gender, data.tags, data.style],
    [],
    ['填写说明：', '', '', ''],
    ['1. 姓名：填写学生真实姓名', '', '', ''],
    ['2. 性别：填写"男"或"女"', '', '', ''],
    ['3. 表现/性格标签：用顿号"、"分隔多个标签，如"活泼、认真、善良"', '', '', ''],
    ['4. 评语风格：从系统提供的风格中选择一个', '', '', ''],
    ['5. 可以复制第2行，添加更多学生数据', '', '', '']
  ]

  // 创建工作表
  const ws = XLSX.utils.aoa_to_sheet(wsData)

  // 设置列宽
  ws['!cols'] = [
    { wch: 12 },  // 姓名列
    { wch: 8 },   // 性别列
    { wch: 35 },  // 标签列
    { wch: 15 }   // 风格列
  ]

  // 设置行高（可选）
  ws['!rows'] = [
    { hpx: 25 },  // 表头行
    { hpx: 22 },  // 数据行
    { hpx: 10 },  // 空行
    { hpx: 20 },  // 说明标题
    { hpx: 18 },  // 说明1
    { hpx: 18 },  // 说明2
    { hpx: 18 },  // 说明3
    { hpx: 18 },  // 说明4
    { hpx: 18 }   // 说明5
  ]

  // 创建工作簿
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, '学生评语模板')

  // 生成文件名
  const timestamp = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  const fileName = `学生评语导入模板_${stageName}_${timestamp}.xlsx`

  // 下载文件
  XLSX.writeFile(wb, fileName)
}
