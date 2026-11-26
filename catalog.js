const github = 'https://github.com/';
const figma = 'https://www.figma.com/blog/';

const skills = [
  ['Frontend Design', 'anthropics/skills/tree/main/skills/frontend-design', '200.2k',
    '从产品场景和受众出发确定视觉方向，再将字体、色彩、布局与动效落实到可运行的前端。',
    ['前端实现', '视觉设计']],
  ['UI UX Pro Max', 'nextlevelbuilder/ui-ux-pro-max-skill', '153.9k',
    '根据产品类型检索 UI 风格、配色、字体组合和 UX 规则，生成可供后续页面复用的设计系统建议。',
    ['设计系统', '前端实现', '无障碍']],
  ['Design Taste Frontend', 'leonxlnx/taste-skill', '121.4k',
    '用布局差异、动效强度和信息密度约束前端生成，让设计复核可以聚焦层级、留白与交互细节。',
    ['前端实现', '视觉设计', '动效']],
  ['Impeccable', 'pbakaus/impeccable', '116.6k',
    '提供面向设计迭代的 Agent 指令，对现有产品界面做诊断和打磨，覆盖排版、配色、动效与响应式表现。',
    ['设计审查', '视觉设计', '动效']],
  ['Web Design Guidelines', 'vercel-labs/agent-skills/tree/main/skills/web-design-guidelines', '34.9k',
    '按 Web 界面规范审查 UI 代码，定位键盘操作、焦点、表单、动效偏好和可访问性问题。',
    ['设计审查', '无障碍', '前端实现']],
  ['AI Design Skills', 'elayadesign/ai-design-skills', '16.6k',
    '把数字产品界面设计中的布局、色彩、排版和组件判断整理成可交给 Agent 的设计指引。',
    ['设计系统', '视觉设计']]
];

const articles = [
  ['Figma Agent 进入 FigJam 和 Slides', 'introducing-figma-agent-in-figjam-and-slides/', '2026-11-23',
    '从访谈记录、逐字稿和设计材料出发，在 FigJam 组织研究信息，或在 Slides 里生成供团队继续编辑的叙事草稿。',
    ['Agent 交互', '设计工作流', '用户研究']],
  ['从设计上下文到实现计划', 'workflow-lab-specs-and-the-figma-agent/', '2026-11-20',
    '用 Figma Specs 把地图交互标注、技术约束和设计系统要求汇在一起，再交给 Agent 生成便于工程团队接手的计划。',
    ['Agent 交互', '设计工作流', '设计系统']],
  ['在 Figma 画布上验证交互原型', 'workflow-lab-build-with-code-on-the-canvas-using-the-figma-agent-and-code-layers/', '2026-11-04',
    '以外卖地址选择为例，把现有界面变成可操作的代码图层，将几个方案放在同一画布比较后再迭代。',
    ['原型设计', 'Agent 交互', '设计工作流']]
];

const roundup = 'https://quaily.com/wincyfu/p/futalk-weekly-152';
const wechat = [
  ['闪购 Agent 如何回应用户情绪', 'WwVX78Nj_qxdW9jZkAnKaw',
    '以点餐与投诉为例，给 Agent 定义情绪回应策略，再用固定题目和多项指标比较不同回复版本。',
    ['Agent 交互', '对话设计', '设计审查']],
  ['AI 辅助 UI 设计：先验证关键页面', 'OtbpX83fFzjFXC7UI3G1AA',
    '以健康管理等项目说明如何提供需求与视觉参考、确认关键页面，以及复查生成界面的流程和异常反馈。',
    ['前端实现', '设计系统', '设计工作流']],
  ['Claude 设计负责人谈原型与判断', 'Ypkm1pcFSk5OUkNueCpQXw',
    '讨论在 AI 产品中如何用可操作的原型快速试错，以及设计师如何判断该继续打磨哪些方案。',
    ['原型设计', '设计工作流', 'Agent 交互']],
  ['Grok Bot 团队的人机分工', 'nLmUowjYnlruLxh2GK4oqg',
    '介绍团队怎样逐步开放 Agent 的操作权限，将反馈整理等工作交给 Agent，并保留人的产品判断。',
    ['Agent 交互', '设计工作流']],
  ['复杂原型的 HTML 与 Figma 双轨迭代', 'Ac4EV_zWntnNGFT-bUC7iw',
    '以采购申请为例，用 HTML 验证计算和提交规则，用 Figma 推敲界面布局，并明确各版本的验证范围。',
    ['原型设计', '设计工作流', '前端实现']]
];

const earlierWechat = [
  ['2026-11-10', '151', '同一个作品集，三种 AI 设计输入', '8W5l24TE_K6EK4--5avbOA',
    '通过同一个作品集的三版界面对比，观察不同设计规范怎样改变 AI 生成的排版、配色和组件。',
    ['视觉设计', '设计系统']],
  ['2026-11-10', '151', '把 Figma 交付规则写进 Agent Skill', '3qObgTz3obVH01LVx0tKcg',
    '用 Figma MCP 读取画板结构，把组件复用、样式约束与验收步骤交给项目级 Skill。',
    ['前端实现', '设计工作流', '设计系统']],
  ['2026-11-03', '150', '让 AI 按准则检查产品体验', '3NPxFJwcV4yH4Fnjsw43Xg',
    '阿里云团队先确定产品、用户和任务，再让 Agent 结合专家准则与虚拟用户视角执行体验走查。',
    ['设计审查', '用户研究', '设计工作流']],
  ['2026-11-03', '150', 'Shopify 如何用草图和 AI 验证交互', '75z2xNQpFt3QORQ1oHYwrg',
    '用 Figma 草图给 AI 说明交互意图，把难描述的动效拆成关键帧，再用控件调试原型手感。',
    ['原型设计', '动效', '设计工作流']],
  ['2026-11-03', '150', '把设计经验写成可复用的 Skill', 'oq1z8rHZbxZw9srnoOOLyw',
    '围绕 AI Design Skills 讨论怎样把产品设计经验转成 Agent 可以重复应用的设计规则。',
    ['设计系统', '设计工作流']]
];

export const entries = [
  {
    type: 'articles',
    source: '微信公众号',
    title: '当AI攻克黎曼猜想，高知精英开始率先放弃了解这个世界',
    date: '2026-11-23',
    description: '文章以 AI 参与数学证明为引子，讨论信息过载与主动回避新闻的现象，并追问当算法能处理更多信息时，人该如何分配注意力和行动力。',
    tags: ['编辑精选', '其他'],
    url: 'https://mp.weixin.qq.com/s/TSBn6dd9krpoJJa8mJxWUA'
  },
  ...earlierWechat.map(([date, edition, title, path, description, tags]) =>
    ({type: 'articles', source: '微信公众号', title, date, description, tags,
      url: 'https://mp.weixin.qq.com/s/' + path,
      roundup: 'https://quaily.com/wincyfu/p/futalk-weekly-' + edition})),
  ...wechat.map(([title, path, description, tags]) =>
    ({type: 'articles', source: '微信公众号', title, date: '2026-11-17', description, tags,
      url: 'https://mp.weixin.qq.com/s/' + path, roundup})),
  ...articles.map(([title, path, date, description, tags]) =>
    ({type: 'articles', source: 'Figma 官方', title, date, description, tags, url: figma + path})),
  ...skills.map(([title, path, stars, description, tags]) =>
    ({type: 'skills', source: 'GitHub', title, date: '2026-11-25', stars, description, tags, url: github + path}))
].sort((a, b) => b.date.localeCompare(a.date));
