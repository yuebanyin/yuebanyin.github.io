import type { Note } from './types'

export const notes: Note[] = [
  {
    id: 'benchmark-quality-gates',
    title: {
      'zh-CN': '双重门禁，验证交付是否有效',
      en: 'Two gates for a valid benchmark delivery',
    },
    topic: { 'zh-CN': 'AI Agent 评测', en: 'Agent evaluation' },
    excerpt: {
      'zh-CN':
        'Build 通过，只说明镜像能够生成；Sanity Check 还要验证案例能否执行、输出是否符合预期。两项都通过，才计入有效交付。',
      en: 'A successful build only proves the image can be created. Sanity checks verify that a case runs and produces the expected result. Both gates must pass for a valid delivery.',
    },
    materialType: {
      'zh-CN': '工作复盘 · 已脱敏',
      en: 'Work retrospective · sanitized',
    },
    sourceLabel: {
      'zh-CN': 'Core AI Training Team 工作总结',
      en: 'Core AI Training Team retrospective',
    },
    sourceUrl:
      'https://github.com/yuebanyin/engineering-notes/blob/main/docs/ai/Core_AI_Training_Team_%E5%B7%A5%E4%BD%9C%E6%80%BB%E7%BB%93%E4%B8%8E%E6%96%B9%E6%B3%95%E8%AE%BA.md',
    diagramSteps: [
      { 'zh-CN': '定义 Case', en: 'Define case' },
      { 'zh-CN': '构建环境', en: 'Build image' },
      { 'zh-CN': '执行校验', en: 'Run checks' },
      { 'zh-CN': '有效交付', en: 'Valid delivery' },
    ],
  },
  {
    id: 'llm-evaluation',
    title: {
      'zh-CN': '先定义决策，再选择评估方法',
      en: 'Define the decision before the metric',
    },
    topic: { 'zh-CN': 'LLM 评估', en: 'LLM evaluation' },
    excerpt: {
      'zh-CN':
        '先明确评测要支持什么决策，再组合规则检查、任务指标、人工复核或经校准的 LLM judge。保留失败样例与运行版本，平均分本身解释不了回归。',
      en: 'Start with the decision an evaluation must support, then combine rule checks, task metrics, human review, or a calibrated LLM judge. Keep failures and run versions; an average score alone cannot explain a regression.',
    },
    materialType: { 'zh-CN': '个人技术笔记', en: 'Personal engineering note' },
    sourceLabel: {
      'zh-CN': 'LLM 输出评估框架',
      en: 'LLM output evaluation framework',
    },
    sourceUrl:
      'https://github.com/yuebanyin/engineering-notes/blob/main/docs/ai/evaluation/llm-evaluation-framework.md',
    diagramSteps: [
      { 'zh-CN': '明确决策', en: 'Set decision' },
      { 'zh-CN': '版本化用例', en: 'Version cases' },
      { 'zh-CN': '匹配评估', en: 'Choose checks' },
      { 'zh-CN': '追踪回归', en: 'Track changes' },
    ],
  },
  {
    id: 'documentation-lifecycle',
    title: {
      'zh-CN': '让技术文档可追溯、可验证',
      en: 'Make technical docs traceable and testable',
    },
    topic: { 'zh-CN': '技术文档工程', en: 'Documentation engineering' },
    excerpt: {
      'zh-CN':
        '关键结论应能追溯到受控规格或测试证据；Build 检查结构，Content Sanity Check 验证事实与真实任务。自动检查与读者验证互补，谁也不能替代谁。',
      en: 'Key claims should trace back to controlled specifications or test evidence. Build checks validate structure; content sanity checks validate facts and real tasks. Neither replaces the other.',
    },
    materialType: {
      'zh-CN': '个人方法论样例',
      en: 'Personal methodology sample',
    },
    sourceLabel: {
      'zh-CN': '技术文档的全生命周期',
      en: 'Technical documentation lifecycle',
    },
    sourceUrl:
      'https://github.com/yuebanyin/engineering-notes/blob/main/docs/shared/engineering/technical-documentation-lifecycle.md',
    diagramSteps: [
      { 'zh-CN': '研发输入', en: 'Source input' },
      { 'zh-CN': '事实追溯', en: 'Trace facts' },
      { 'zh-CN': '读者验证', en: 'Test tasks' },
      { 'zh-CN': '版本发布', en: 'Release' },
    ],
  },
]
