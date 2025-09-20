import React, { useState } from 'react'
import { Pen, MessageSquare, Check, X } from 'lucide-react'
import Button from '../ui/Button'
import Input from '../ui/Input'
import useStore from '../../store/useStore'

const AnnotationTool = ({ projectId }) => {
  const [isActive, setIsActive] = useState(false)
  const [newAnnotation, setNewAnnotation] = useState({ x: 0, y: 0, comment: '', visible: false })
  const { createAnnotation, isAnnotating, toggleAnnotating } = useStore()
  
  const handleCanvasClick = (e) => {
    if (!isAnnotating) return
    
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    setNewAnnotation({
      x,
      y,
      comment: '',
      visible: true
    })
  }
  
  const handleSaveAnnotation = () => {
    if (newAnnotation.comment.trim()) {
      createAnnotation({
        projectId,
        comment: newAnnotation.comment,
        type: 'text',
        coordinates: { x: newAnnotation.x, y: newAnnotation.y },
        elementSelector: `.annotation-${Date.now()}`
      })
      
      setNewAnnotation({ x: 0, y: 0, comment: '', visible: false })
      toggleAnnotating()
    }
  }
  
  const handleCancelAnnotation = () => {
    setNewAnnotation({ x: 0, y: 0, comment: '', visible: false })
    toggleAnnotating()
  }
  
  return (
    <div className="relative">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-xl font-semibold text-textPrimary">Project Preview</h2>
        <Button 
          variant={isAnnotating ? "accent" : "primary"}
          onClick={toggleAnnotating}
        >
          <Pen className="w-4 h-4 mr-2" />
          {isAnnotating ? 'Annotating...' : 'Start Annotating'}
        </Button>
      </div>
      
      <div 
        className="relative bg-white rounded-lg shadow-lg border border-gray-200 min-h-96 cursor-crosshair"
        onClick={handleCanvasClick}
        style={{ cursor: isAnnotating ? 'crosshair' : 'default' }}
      >
        {/* Simulated website preview */}
        <div className="p-8">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg mb-6">
            <h1 className="text-3xl font-bold mb-2">Welcome to Our Website</h1>
            <p className="text-lg">This is a sample website preview for annotation.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-100 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Feature One</h3>
              <p className="text-textSecondary">Description of the first feature that needs feedback.</p>
            </div>
            <div className="bg-gray-100 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Feature Two</h3>
              <p className="text-textSecondary">Description of the second feature that needs feedback.</p>
            </div>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Content Section</h3>
            <p className="text-textSecondary mb-4">This is where the main content would appear. Users can click anywhere to add annotations.</p>
            <div className="flex space-x-4">
              <div className="bg-primary text-white px-4 py-2 rounded">Button One</div>
              <div className="bg-accent text-white px-4 py-2 rounded">Button Two</div>
            </div>
          </div>
        </div>
        
        {/* Annotation marker */}
        {newAnnotation.visible && (
          <div 
            className="absolute z-10"
            style={{ left: newAnnotation.x, top: newAnnotation.y }}
          >
            <div className="bg-yellow-400 w-4 h-4 rounded-full border-2 border-yellow-600"></div>
            <div className="absolute top-6 left-0 bg-white rounded-lg shadow-lg border border-gray-200 p-3 w-64">
              <Input
                value={newAnnotation.comment}
                onChange={(e) => setNewAnnotation(prev => ({ ...prev, comment: e.target.value }))}
                placeholder="Add your feedback..."
                className="mb-2"
                autoFocus
              />
              <div className="flex justify-end space-x-2">
                <Button size="sm" variant="outline" onClick={handleCancelAnnotation}>
                  <X className="w-3 h-3" />
                </Button>
                <Button size="sm" variant="primary" onClick={handleSaveAnnotation}>
                  <Check className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AnnotationTool