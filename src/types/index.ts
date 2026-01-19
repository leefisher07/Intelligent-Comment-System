export type SchoolStage = "kindergarten" | "primary" | "middle"

export interface StyleOption {
  value: string
  label: string
  tooltip: string
}

export interface Student {
  id: number
  name: string
  gender: string
  tags: string[]
  comment: string
  isGenerating?: boolean
  customStyle?: string
  showGenderSelect?: boolean
}

export const stylesByStage: Record<SchoolStage, StyleOption[]> = {
  kindergarten: [
    {
      value: "lively-horse",
      label: "活泼小马 (马年限定)",
      tooltip: "结合2026马年元素，把孩子比作可爱的'小马驹'，活泼充满童趣。",
    },
    {
      value: "warm-gentle",
      label: "亲切温柔 (标准版)",
      tooltip: "像妈妈一样的口吻，语气柔和，充满爱意和包容。",
    },
    {
      value: "detail-narrative",
      label: "细节叙事",
      tooltip: "侧重描述生活细节和具体画面，不会空洞地表扬。",
    },
  ],
  primary: [
    {
      value: "dragon-horse",
      label: "龙马精神",
      tooltip: "引用'一马当先'、'龙马精神'等成语，充满能量地给予评语。",
    },
    {
      value: "enthusiastic",
      label: "热情鼓励",
      tooltip: "阳光积极，多用感叹句，侧重挖掘优点和自信心。",
    },
    {
      value: "poetic",
      label: "诗意文采",
      tooltip: "引用恰当的古诗文或名言，评语内容优美典雅。",
    },
  ],
  middle: [
    {
      value: "galloping",
      label: "策马扬鞭",
      tooltip: "引用'以梦为马'意象，鼓励学生在青春旷野全力奔跑。",
    },
    {
      value: "friendly-mentor",
      label: "亦师亦友",
      tooltip: "平等对话，尊重个性，像与学生一样真诚交流。",
    },
    {
      value: "rigorous",
      label: "严谨治学",
      tooltip: "干练客观，侧重评价学习态度和思维能力，直击要害。",
    },
  ],
}