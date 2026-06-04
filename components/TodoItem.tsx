'use client'

import { toggleTodo } from '@/app/actions'
import { useTransition } from 'react'

export function TodoItem({ todo }: { todo: any }) {
  const [isPending, startTransition] = useTransition()

  return (
    <div className={`todo-item ${todo.is_complete ? 'completed' : ''} ${isPending ? 'pending' : ''}`}>
      <label className="todo-label">
        <input 
          type="checkbox" 
          checked={!!todo.is_complete}
          onChange={(e) => {
            startTransition(() => {
              toggleTodo(todo.id, e.target.checked)
            })
          }}
        />
        <span className="checkmark"></span>
        <span className="todo-text">{todo.name}</span>
      </label>
    </div>
  )
}
