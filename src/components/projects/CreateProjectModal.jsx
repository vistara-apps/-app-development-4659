import React, { useState } from 'react'
import { X } from 'lucide-react'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Card from '../ui/Card'
import useStore from '../../store/useStore'

const CreateProjectModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', url: '' })
  const [errors, setErrors] = useState({})
  const { createProject } = useStore()
  
  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    
    if (!formData.name.trim()) newErrors.name = 'Project name is required'
    if (!formData.url.trim()) newErrors.url = 'URL is required'
    else if (!formData.url.startsWith('http')) newErrors.url = 'URL must start with http:// or https://'
    
    setErrors(newErrors)
    
    if (Object.keys(newErrors).length === 0) {
      createProject(formData)
      setFormData({ name: '', url: '' })
      onClose()
    }
  }
  
  if (!isOpen) return null
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-textPrimary">Create New Project</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Project Name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter project name"
              error={errors.name}
            />
            
            <Input
              label="Website URL"
              value={formData.url}
              onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
              placeholder="https://example.com"
              error={errors.url}
            />
            
            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Create Project
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  )
}

export default CreateProjectModal