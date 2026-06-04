'use client'

import { addTodo } from '@/app/actions'
import { useRef } from 'react'

export function AddTodo() {
  const formRef = useRef<HTMLFormElement>(null)

  return (
    <form 
      className="add-todo-form"
      action={async (formData) => {
        await addTodo(formData)
        formRef.current?.reset()
      }} 
      ref={formRef}
    >
      <input 
        type="text" 
        name="name" 
        placeholder="What needs to be done?" 
        required 
        className="todo-input"
        autoComplete="off"
      />
      <button type="submit" className="add-button">
        Add
      </button>
    </form>
  )
}
