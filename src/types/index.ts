export type Priority = 'Critical' | 'High' | 'Medium' | 'Low'
export type ItemStatus = 'Not started' | 'In progress' | 'Blocked' | 'Ready for review' | 'Approved'
export interface ProjectMember { id: string; name: string; role: string; initials: string; colour: string; email?: string }
export interface Comment { id: string; author: string; content: string; timestamp: string; resolved: boolean; reply?: string }
export interface ChecklistItem { id: string; category: string; title: string; completed: boolean; notApplicable: boolean; priority: Priority; assignee?: string; dueDate?: string; notes?: string; evidence?: string; linkedScreen?: string; status: ItemStatus; comments: Comment[]; updatedAt: string; custom?: boolean }
export interface ChecklistCategory { id: string; name: string; weight: number; items: ChecklistItem[] }
export interface ScreenAnnotation { id: string; x: number; y: number; title: string; note: string; severity: Priority; category: string; resolved: boolean; linkedItem?: string }
export interface DesignScreen { id: string; name: string; device: string; width: number; height: number; version: string; designLink?: string; description: string; status: string; notes: string; flow: string; image?: string; annotations: ScreenAnnotation[]; final: boolean }
export interface DesignToken { id: string; group: string; name: string; value: string; description: string; usage: string; cssVariable: string; status: string; notes?: string }
export interface Asset { id: string; name: string; category: string; fileType: string; dimensions?: string; fileSize?: string; version: string; usage: string; sourceLink?: string; exported: boolean; optimized: boolean; final: boolean; licence: string; notes: string }
export interface DeveloperNote { id: string; title: string; category: string; description: string; codeExample?: string; linkedScreen?: string; linkedItem?: string; priority: Priority; status: ItemStatus }
export interface Approval { id: string; name: string; role: string; status: 'Pending' | 'Approved' | 'Changes requested'; date?: string; note?: string }
export interface ActivityLogEntry { id: string; action: string; detail: string; timestamp: string; actor: string }
export interface Project { id: string; name: string; client: string; description: string; platform: string; type: string; devices: string[]; designTool: string; repositoryUrl?: string; figmaUrl?: string; developerContact?: string; designer: string; dueDate?: string; priority: Priority; notes: string; status: string; archived: boolean; updatedAt: string; createdAt: string; checklist: ChecklistCategory[]; members: ProjectMember[]; screens: DesignScreen[]; tokens: DesignToken[]; assets: Asset[]; developerNotes: DeveloperNote[]; approvals: Approval[]; activity: ActivityLogEntry[]; comments: Comment[] }
export interface AppSettings { theme: 'light' | 'dark'; threshold: number; template: string; dateFormat: string; reducedMotion: boolean; density: 'comfortable' | 'compact' }
export interface Notification { id: string; title: string; detail: string; type: string; read: boolean; timestamp: string }
