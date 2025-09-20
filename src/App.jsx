import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/layout/Header'
import ProjectCard from './components/projects/ProjectCard'
import CreateProjectModal from './components/projects/CreateProjectModal'
import ProjectDashboard from './components/dashboard/ProjectDashboard'
import AnnotationPanel from './components/annotations/AnnotationPanel'
import Card from './components/ui/Card'
import Button from './components/ui/Button'
import { Plus, FolderOpen } from 'lucide-react'
import useStore from './store/useStore'

function App() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [currentView, setCurrentView] = useState('projects') // 'projects' | 'dashboard'
  const { projects, currentProject, setCurrentProject } = useStore()
  
  const handleProjectClick = (project) => {
    setCurrentProject(project.projectId)
    setCurrentView('dashboard')
  }
  
  const handleBackToProjects = () => {
    setCurrentView('projects')
    setCurrentProject(null)
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Header onCreateProject={() => setShowCreateModal(true)} />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {currentView === 'projects' ? (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-textPrimary">Your Projects</h1>
                <p className="text-lg text-textSecondary max-w-2xl mx-auto">
                  Manage visual feedback and collaborate with your team on web projects
                </p>
              </div>
              
              {projects.length === 0 ? (
                <Card className="p-12 text-center max-w-md mx-auto">
                  <FolderOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-textPrimary mb-2">No projects yet</h3>
                  <p className="text-textSecondary mb-6">Create your first project to start collecting visual feedback</p>
                  <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Project
                  </Button>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects.map((project) => (
                    <motion.div
                      key={project.projectId}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <ProjectCard 
                        project={project} 
                        onClick={() => handleProjectClick(project)}
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {currentProject && (
                <ProjectDashboard 
                  project={currentProject} 
                  onBack={handleBackToProjects}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      <CreateProjectModal 
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
      
      <AnnotationPanel />
    </div>
  )
}

export default App