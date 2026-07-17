import { ArrowLeft, FileQuestion } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
export function NotFoundPage({compact=false}:{compact?:boolean}){return <div className={`not-found ${compact?'compact':''}`}><FileQuestion/><span>404</span><h1>That handoff is not here.</h1><p>The project or page may have moved, been archived, or only exists in another browser.</p><Link to="/dashboard"><Button><ArrowLeft/>Back to dashboard</Button></Link></div>}
