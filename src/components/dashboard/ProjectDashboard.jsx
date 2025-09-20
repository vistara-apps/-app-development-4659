import React from 'react'
import { ArrowLeft, ExternalLink, Users, Calendar } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'
import AnnotationList from '../annotations/AnnotationList'
import AnnotationTool from '../annotations/AnnotationTool'
import useStore from '../../store/useStore'

const ProjectDashboard = ({ project, onBack }) => {
  const { getProjectAnnotations } = useStore()
  const annotations = getProjectAnnotations(project.projectId)
  const stats = {
    total: annotations.length,
    resolved: annotations.filter(a => a.status === 'resolved').length,
    pending: annotations.filter(a => a.status === 'todo').length,
    inProgress: annotations.filter(a => a.status === 'in-progress').length
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-textPrimary">{project.name}</h1>
            <p className="text-textSecondary">{project.url}</p>
          </div>
        </div>
        
        <Button variant="outline" onClick={() => window.open(project.url, '_blank')}>
          <ExternalLink className="w-4 h-4 mr-2" />
          Visit Site
        </Button>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-textPrimary">{stats.total}</div>
          <div className="text-sm text-textSecondary">Total Annotations</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
          <div className="text-sm text-textSecondary">Pending</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
          <div className="text-sm text-textSecondary">In Progress</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{stats.resolved}</div>
          <div className="text-sm text-textSecondary">Resolved</div>
        </Card>
      </div>
      
      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Annotation Tool */}
        <div>
          <AnnotationTool projectId={project.projectId} />
        </div>
        
        {/* Annotations List */}
        <div>
          <h2 className="text-xl font-semibold text-textPrimary mb-4">Feedback Items</h2>
          <AnnotationList projectId={project.projectId} />
        </div>
      </div>
    </div>
  )
}

export default ProjectDashboard