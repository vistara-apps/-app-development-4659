import React from 'react'
import { ExternalLink, MessageSquare, Calendar } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import useStore from '../../store/useStore'

const ProjectCard = ({ project, onClick }) => {
  const { getProjectAnnotations } = useStore()
  const annotations = getProjectAnnotations(project.projectId)
  const resolvedCount = annotations.filter(ann => ann.status === 'resolved').length
  
  return (
    <Card className="p-6 cursor-pointer hover:shadow-lg transition-shadow" onClick={onClick}>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-textPrimary">{project.name}</h3>
        <Button variant="ghost" size="sm" onClick={(e) => {
          e.stopPropagation()
          window.open(project.url, '_blank')
        }}>
          <ExternalLink className="w-4 h-4" />
        </Button>
      </div>
      
      <p className="text-textSecondary text-sm mb-4 truncate">{project.url}</p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-textSecondary">
          <div className="flex items-center space-x-1">
            <MessageSquare className="w-4 h-4" />
            <span>{annotations.length} annotations</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{new Date(project.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
        
        <div className="text-sm text-textSecondary">
          {resolvedCount}/{annotations.length} resolved
        </div>
      </div>
    </Card>
  )
}

export default ProjectCard