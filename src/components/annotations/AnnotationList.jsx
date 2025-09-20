import React from 'react'
import { MessageSquare, User, Clock } from 'lucide-react'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Avatar from '../ui/Avatar'
import useStore from '../../store/useStore'

const AnnotationList = ({ projectId }) => {
  const { getProjectAnnotations, updateAnnotationStatus, setSelectedAnnotation, currentUser } = useStore()
  const annotations = getProjectAnnotations(projectId)
  
  const getStatusColor = (status) => {
    const colors = {
      'todo': 'todo',
      'in-progress': 'in-progress', 
      'resolved': 'resolved',
      'wont-fix': 'wont-fix'
    }
    return colors[status] || 'default'
  }
  
  const getStatusLabel = (status) => {
    const labels = {
      'todo': 'To Do',
      'in-progress': 'In Progress',
      'resolved': 'Resolved', 
      'wont-fix': "Won't Fix"
    }
    return labels[status] || status
  }
  
  if (annotations.length === 0) {
    return (
      <Card className="p-8 text-center">
        <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-textPrimary mb-2">No annotations yet</h3>
        <p className="text-textSecondary">Start annotating to provide feedback on this project.</p>
      </Card>
    )
  }
  
  return (
    <div className="space-y-4">
      {annotations.map((annotation) => (
        <Card key={annotation.annotationId} className="p-4">
          <div className="flex justify-between items-start mb-3">
            <div className="flex-1">
              <p className="text-textPrimary font-medium mb-1">{annotation.comment}</p>
              <div className="flex items-center space-x-4 text-sm text-textSecondary">
                <div className="flex items-center space-x-1">
                  <User className="w-3 h-3" />
                  <span>{annotation.userId === currentUser.userId ? 'You' : 'Team Member'}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{new Date(annotation.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            <Badge variant={getStatusColor(annotation.status)}>
              {getStatusLabel(annotation.status)}
            </Badge>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex space-x-2">
              {annotation.status !== 'resolved' && (
                <>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => updateAnnotationStatus(annotation.annotationId, 'in-progress')}
                  >
                    Start Work
                  </Button>
                  <Button 
                    size="sm" 
                    variant="accent"
                    onClick={() => updateAnnotationStatus(annotation.annotationId, 'resolved')}
                  >
                    Mark Resolved
                  </Button>
                </>
              )}
            </div>
            
            <Button 
              size="sm" 
              variant="ghost"
              onClick={() => setSelectedAnnotation(annotation)}
            >
              <MessageSquare className="w-4 h-4 mr-1" />
              Discuss
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}

export default AnnotationList