import type { ChecklistCategory, Project } from '../types'

export const categoryScore = (category: ChecklistCategory) => {
  const applicable = category.items.filter(i => !i.notApplicable)
  return applicable.length ? Math.round(applicable.filter(i => i.completed).length / applicable.length * 100) : 100
}
export const readinessScore = (categories: ChecklistCategory[]) => {
  const totalWeight=categories.reduce((sum,c)=>sum+c.weight,0)
  return totalWeight ? Math.round(categories.reduce((sum,c)=>sum+categoryScore(c)*c.weight,0)/totalWeight) : 0
}
export const missingCritical = (categories: ChecklistCategory[]) => categories.flatMap(c => c.items).filter(i => i.priority === 'Critical' && !i.completed && !i.notApplicable)
export const readinessLabel = (score: number) => score >= 90 ? 'Ready' : score >= 75 ? 'Almost ready' : score >= 45 ? 'Needs attention' : 'Not ready'
export const approvalReady = (project: Project, threshold = 90) => readinessScore(project.checklist) >= threshold && missingCritical(project.checklist).length === 0 && ['Designer','Developer','Product manager','Accessibility reviewer'].every(role => project.approvals.some(a => a.role === role && a.status === 'Approved'))
export const projectStatus = (project: Project, threshold = 90) => { const score=readinessScore(project.checklist); return approvalReady(project,threshold)?'Ready':score>=75?'Almost ready':readinessLabel(score) }
