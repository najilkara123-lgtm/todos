import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { TodoItem } from '@/components/TodoItem'
import { AddTodo } from '@/components/AddTodo'

export default async function Page() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { data: todos } = await supabase.from('todos').select().order('id', { ascending: true })

  return (
    <div className="page-container">
      <div className="glass-panel">
        <h1 className="title">Tasks</h1>
        <AddTodo />
        <div className="todo-list">
          {todos?.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
          {(!todos || todos.length === 0) && (
            <p className="empty-state">You're all caught up!</p>
          )}
        </div>
      </div>
    </div>
  )
}
