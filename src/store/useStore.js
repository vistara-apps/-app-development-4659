import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'

const useStore = create((set, get) => ({
  // User state
  currentUser: {
    userId: 'user-1',
    name: 'John Doe',
    email: 'john@example.com',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
    subscriptionPlan: 'pro'
  },

  // Projects state
  projects: [
    {
      projectId: 'proj-1',
      name: 'Website Redesign',
      url: 'https://example.com',
      createdAt: new Date().toISOString(),
      userId: 'user-1'
    }
  ],

  // Annotations state
  annotations: [
    {
      annotationId: 'ann-1',
      projectId: 'proj-1',
      userId: 'user-1',
      elementSelector: '.hero-section',
      comment: 'The hero section needs more visual impact',
      type: 'text',
      coordinates: { x: 100, y: 50 },
      status: 'todo',
      createdAt: new Date().toISOString(),
      resolvedAt: null,
      assignedTo: 'user-2'
    }
  ],

  // Comment threads state
  commentThreads: [
    {
      threadId: 'thread-1',
      annotationId: 'ann-1',
      createdAt: new Date().toISOString()
    }
  ],

  // Comments state
  comments: [
    {
      commentId: 'comm-1',
      threadId: 'thread-1',
      userId: 'user-1',
      content: 'I agree, maybe we should add a larger background image?',
      createdAt: new Date().toISOString()
    }
  ],

  // UI state
  currentProject: null,
  isAnnotating: false,
  selectedAnnotation: null,

  // Actions
  createProject: (projectData) => set((state) => ({
    projects: [...state.projects, {
      projectId: uuidv4(),
      ...projectData,
      userId: state.currentUser.userId,
      createdAt: new Date().toISOString()
    }]
  })),

  setCurrentProject: (projectId) => set((state) => ({
    currentProject: state.projects.find(p => p.projectId === projectId)
  })),

  createAnnotation: (annotationData) => set((state) => ({
    annotations: [...state.annotations, {
      annotationId: uuidv4(),
      ...annotationData,
      userId: state.currentUser.userId,
      createdAt: new Date().toISOString(),
      status: 'todo'
    }]
  })),

  updateAnnotationStatus: (annotationId, status) => set((state) => ({
    annotations: state.annotations.map(ann => 
      ann.annotationId === annotationId 
        ? { ...ann, status, resolvedAt: status === 'resolved' ? new Date().toISOString() : null }
        : ann
    )
  })),

  assignAnnotation: (annotationId, userId) => set((state) => ({
    annotations: state.annotations.map(ann => 
      ann.annotationId === annotationId 
        ? { ...ann, assignedTo: userId }
        : ann
    )
  })),

  setSelectedAnnotation: (annotation) => set({ selectedAnnotation: annotation }),

  toggleAnnotating: () => set((state) => ({ isAnnotating: !state.isAnnotating })),

  addComment: (threadId, content) => set((state) => ({
    comments: [...state.comments, {
      commentId: uuidv4(),
      threadId,
      userId: state.currentUser.userId,
      content,
      createdAt: new Date().toISOString()
    }]
  })),

  getProjectAnnotations: (projectId) => {
    const state = get()
    return state.annotations.filter(ann => ann.projectId === projectId)
  },

  getThreadComments: (threadId) => {
    const state = get()
    return state.comments.filter(comm => comm.threadId === threadId)
  }
}))

export default useStore