export const featured = '编辑精选';
export const article = '设计文章';
export const skill = '设计Skill';
const other = '其他';
export const tagOrder = [featured, article, skill, 'Agent 交互', '原型与研究', '视觉与系统', '设计交付', other];

const topicAliases = {
  '对话设计': 'Agent 交互',
  '用户研究': '原型与研究',
  '原型设计': '原型与研究',
  '动效': '视觉与系统',
  '视觉设计': '视觉与系统',
  '设计系统': '视觉与系统',
  '前端实现': '设计交付',
  '设计工作流': '设计交付',
  '设计审查': '设计交付',
  '无障碍': '设计交付'
};

export function tagsFor(entry) {
  const tags = new Set(entry.tags.map(tag => topicAliases[tag] ?? tag));
  const type = entry.type === 'skills' ? skill : article;
  tags.delete(article);
  tags.delete(skill);
  if (type === skill || !tags.has(other)) tags.add(type);
  return tagOrder.filter(tag => tags.has(tag));
}
