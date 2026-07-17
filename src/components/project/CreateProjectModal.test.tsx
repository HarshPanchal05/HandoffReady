import { render,screen } from '@testing-library/react'
import { describe,expect,it } from 'vitest'
import { AppProvider } from '../../context/AppContext'
import { CreateProjectModal } from './CreateProjectModal'
describe('create project form',()=>{it('renders guided optional fields',()=>{render(<AppProvider><CreateProjectModal onClose={()=>undefined}/></AppProvider>);expect(screen.getByRole('heading',{name:'Create a handoff project'})).toBeInTheDocument();expect(screen.getByLabelText('Project name')).toBeInTheDocument();expect(screen.getByLabelText('Checklist template')).toBeInTheDocument()})})
