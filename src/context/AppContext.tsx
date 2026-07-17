import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { initialNotifications, initialProjects } from '../data/demo'
import type { AppSettings, ChecklistItem, DesignToken, Notification, Project } from '../types'
import { AppStore } from './AppStore'

const defaultSettings:AppSettings={theme:'light',threshold:90,template:'Responsive website',dateFormat:'DD MMM YYYY',reducedMotion:false,density:'comfortable'}
const read = <T,>(key:string,fallback:T):T => { try { const value=localStorage.getItem(key); return value?JSON.parse(value) as T:fallback } catch { return fallback } }
export function AppProvider({children}:{children:ReactNode}) {
  const [projects,setProjects]=useState<Project[]>(()=>read('handoffready-projects',initialProjects))
  const [settings,setSettingsState]=useState<AppSettings>(()=>read('handoffready-settings',defaultSettings))
  const [notifications]=useState<Notification[]>(()=>read('handoffready-notifications',initialNotifications))
  useEffect(()=>{try{localStorage.setItem('handoffready-projects',JSON.stringify(projects))}catch{/* quota recovery remains available through settings */}},[projects])
  useEffect(()=>{localStorage.setItem('handoffready-settings',JSON.stringify(settings));document.documentElement.dataset.theme=settings.theme;document.documentElement.dataset.density=settings.density},[settings])
  const updateProject=useCallback((id:string,fn:(p:Project)=>Project)=>setProjects(ps=>ps.map(p=>p.id===id?{...fn(p),updatedAt:new Date().toISOString()}:p)),[])
  const addProject=useCallback((project:Project)=>setProjects(p=>[project,...p]),[])
  const deleteProject=useCallback((id:string)=>setProjects(p=>p.filter(x=>x.id!==id)),[])
  const duplicateProject=useCallback((id:string)=>setProjects(ps=>{const source=ps.find(p=>p.id===id);return source?[{...structuredClone(source),id:crypto.randomUUID(),name:`${source.name} copy`,createdAt:new Date().toISOString()},...ps]:ps}),[])
  const resetDemo=useCallback(()=>setProjects(initialProjects),[])
  const setSettings=useCallback((s:AppSettings)=>setSettingsState(s),[])
  const toggleItem=useCallback((pid:string,itemId:string)=>updateProject(pid,p=>({
    ...p,
    checklist:p.checklist.map(c=>({...c,items:c.items.map((i:ChecklistItem)=>i.id===itemId?{
      ...i,completed:!i.completed,status:!i.completed?'Approved':'Not started',updatedAt:new Date().toISOString()
    }:i)}))
  })),[updateProject])
  const addToken=useCallback((pid:string,token:DesignToken)=>updateProject(pid,p=>({...p,tokens:[...p.tokens,token]})),[updateProject])
  const value=useMemo(()=>({projects,settings,notifications,updateProject,addProject,deleteProject,duplicateProject,resetDemo,setSettings,toggleItem,addToken}),[projects,settings,notifications,updateProject,addProject,deleteProject,duplicateProject,resetDemo,setSettings,toggleItem,addToken])
  return <AppStore.Provider value={value}>{children}</AppStore.Provider>
}
