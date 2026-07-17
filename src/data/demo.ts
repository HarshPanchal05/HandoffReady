import { createDefaultChecklist } from './checklist'
import type { Notification, Project } from '../types'

const today = new Date().toISOString()
export const demoProject: Project = {
  id:'community-mobile', name:'Community Management Mobile App', client:'Neighbourhood Labs', description:'A trusted space for residents to share updates, organize events, and manage local services.', platform:'Mobile', type:'Mobile app', devices:['iPhone','Android'], designTool:'Figma', figmaUrl:'https://figma.com/example', repositoryUrl:'https://github.com/example/community', developerContact:'Alex Chen', designer:'Maya Patel', dueDate:'2026-08-02', priority:'High', notes:'MVP handoff for engineering review.', status:'Almost ready', archived:false, updatedAt:today, createdAt:'2026-06-10T09:00:00.000Z', checklist:createDefaultChecklist(118),
  members:[{id:'m1',name:'Maya Patel',role:'Designer',initials:'MP',colour:'#6456d9'},{id:'m2',name:'Alex Chen',role:'Developer',initials:'AC',colour:'#167d65'},{id:'m3',name:'Priya Rao',role:'Product manager',initials:'PR',colour:'#c76923'}],
  screens:[
    ['Home feed','Mobile','Feed'],['Event details','Mobile','Events'],['Create event','Mobile','Events'],['Neighbour profile','Mobile','Community'],['Messages','Mobile','Messaging'],['Service request','Mobile','Services'],['Empty feed','Mobile','States'],['Network error','Mobile','States']
  ].map((s,i)=>({id:`screen-${i}`,name:s[0],device:s[1],width:390,height:844,version:'1.4',description:`Final ${s[0].toLowerCase()} design`,status:i<6?'Ready':'Review',notes:i===7?'Retry treatment needs confirmation.':'',flow:s[2],final:i<6,annotations:i%3===0?[{id:`ann-${i}`,x:62,y:30,title:i===0?'Sticky filter behaviour':'Confirm empty state copy',note:'Document the interaction and fallback behaviour.',severity:i===0?'High':'Medium',category:i===0?'Behaviour':'Content',resolved:i>0}]:[]})),
  tokens:[
    {id:'t1',group:'Colours',name:'brand-primary',value:'#6456D9',description:'Primary brand violet',usage:'Primary actions and active states',cssVariable:'--color-brand-primary',status:'Approved'},
    {id:'t2',group:'Colours',name:'surface-subtle',value:'#F5F5F8',description:'Quiet page surface',usage:'App background',cssVariable:'--color-surface-subtle',status:'Approved'},
    {id:'t3',group:'Typography',name:'text-body',value:'16px / 1.5 Inter',description:'Default body style',usage:'Body copy',cssVariable:'--text-body',status:'Approved'},
    {id:'t4',group:'Spacing',name:'space-4',value:'16px',description:'Base spacing step',usage:'Card padding and gaps',cssVariable:'--space-4',status:'Approved'},
    {id:'t5',group:'Border radius',name:'radius-card',value:'16px',description:'Container radius',usage:'Cards and modals',cssVariable:'--radius-card',status:'Review'},
    {id:'t6',group:'Motion',name:'motion-standard',value:'220ms cubic-bezier(.2,.8,.2,1)',description:'Standard transition',usage:'Drawers and state changes',cssVariable:'--motion-standard',status:'Review'}
  ],
  assets:[{id:'a1',name:'community-icons.svg',category:'Icon',fileType:'SVG',dimensions:'24×24',fileSize:'48 KB',version:'2.0',usage:'Navigation and actions',exported:true,optimized:true,final:true,licence:'Owned',notes:''},{id:'a2',name:'empty-community.webp',category:'Illustration',fileType:'WEBP',dimensions:'1200×800',fileSize:'184 KB',version:'1.1',usage:'First-use empty state',exported:true,optimized:true,final:true,licence:'Owned',notes:''},{id:'a3',name:'event-placeholder.jpg',category:'Photograph',fileType:'JPG',dimensions:'1600×900',fileSize:'420 KB',version:'0.8',usage:'Event fallback',exported:false,optimized:false,final:false,licence:'Review',notes:'Final licence pending.'}],
  developerNotes:[{id:'n1',title:'Feed refresh',category:'Interaction rules',description:'Pull to refresh shows the compact spinner after a 12px drag threshold.',codeExample:'refreshThreshold: 12',priority:'Medium',status:'Approved'},{id:'n2',title:'Navigation breakpoint',category:'Responsive rules',description:'Switch to the wide navigation treatment at 768px.',codeExample:'@media (min-width: 768px)',priority:'High',status:'Ready for review'},{id:'n3',title:'Motion timing',category:'Animation',description:'Use 220ms for sheet transitions and respect reduced-motion preferences.',codeExample:'transition: transform 220ms ease-out;',priority:'Medium',status:'Approved'}],
  approvals:[{id:'ap1',name:'Maya Patel',role:'Designer',status:'Approved',date:'2026-07-14'},{id:'ap2',name:'Alex Chen',role:'Developer',status:'Changes requested',date:'2026-07-15',note:'Missing payment failure state.'},{id:'ap3',name:'Priya Rao',role:'Product manager',status:'Approved',date:'2026-07-14'},{id:'ap4',name:'Jordan Lee',role:'Accessibility reviewer',status:'Pending'}],
  activity:[{id:'l1',action:'Item completed',detail:'Touch targets verified',timestamp:today,actor:'Maya Patel'},{id:'l2',action:'Comment added',detail:'Requested the offline recovery state',timestamp:today,actor:'Alex Chen'},{id:'l3',action:'Asset marked final',detail:'community-icons.svg',timestamp:today,actor:'Maya Patel'}], comments:[{id:'c1',author:'Alex Chen',content:'Can we confirm the offline recovery path before handoff?',timestamp:today,resolved:false}]
}
export const initialProjects: Project[] = [demoProject]
export const initialNotifications: Notification[] = [
  {id:'no1',title:'Approval changes requested',detail:'Alex requested changes on Community Management Mobile App.',type:'approval',read:false,timestamp:today},
  {id:'no2',title:'Missing final asset',detail:'event-placeholder.jpg still needs a final export.',type:'asset',read:false,timestamp:today},
  {id:'no3',title:'Critical item due soon',detail:'Accessibility review remains incomplete.',type:'critical',read:true,timestamp:today}
]
