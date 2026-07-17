import { useParams } from 'react-router-dom'
import { useApp } from '../context/AppStore'
export const useProject=()=>{const{projectId}=useParams();const app=useApp();return {project:app.projects.find(p=>p.id===projectId),projectId,app}}
