import React from 'react'
import { MessageSquare, Plus, Settings } from 'lucide-react'
import Button from '../ui/Button'
import Avatar from '../ui/Avatar'
import useStore from '../../store/useStore'

const Header = ({ onCreateProject }) => {
  const { currentUser } = useStore()
  
  return (
    <header className="bg-surface/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-textPrimary">Pixel Pundit</h1>
            </div>
            <p className="text-textSecondary hidden sm:block">Annotate and conquer: Visual feedback, streamlined.</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="primary" onClick={onCreateProject} className="hidden sm:flex">
              <Plus className="w-4 h-4 mr-2" />
              New Project
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
            <Avatar 
              src={currentUser.avatarUrl} 
              alt={currentUser.name}
              size="lg"
            />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header