import React, { useState } from 'react'
import { X, Send } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Input from '../ui/Input'
import useStore from '../../store/useStore'

const AnnotationPanel = () => {
  const { selectedAnnotation, setSelectedAnnotation, commentThreads, getThreadComments, addComment } = useStore()
  const [newComment, setNewComment] = useState('')
  
  if (!selectedAnnotation) return null
  
  const thread = commentThreads.find(t => t.annotationId === selectedAnnotation.annotationId)
  const comments = thread ? getThreadComments(thread.threadId) : []
  
  const handleAddComment = (e) => {
    e.preventDefault()
    if (newComment.trim() && thread) {
      addComment(thread.threadId, newComment.trim())
      setNewComment('')
    }
  }
  
  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-surface border-l border-gray-200 shadow-lg z-30 flex flex-col">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="font-semibold text-textPrimary">Annotation Discussion</h3>
        <Button variant="ghost" size="sm" onClick={() => setSelectedAnnotation(null)}>
          <X className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="p-4 border-b border-gray-200">
        <p className="text-textPrimary font-medium">{selectedAnnotation.comment}</p>
        <p className="text-sm text-textSecondary mt-1">
          Created {new Date(selectedAnnotation.createdAt).toLocaleDateString()}
        </p>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-3">
          {comments.map((comment) => (
            <div key={comment.commentId} className="bg-gray-50 rounded-lg p-3">
              <p className="text-textPrimary">{comment.content}</p>
              <p className="text-xs text-textSecondary mt-1">
                {new Date(comment.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="p-4 border-t border-gray-200">
        <form onSubmit={handleAddComment} className="flex space-x-2">
          <Input
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="flex-1"
          />
          <Button type="submit" size="sm" disabled={!newComment.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}

export default AnnotationPanel