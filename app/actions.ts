'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'

export async function addTodo(formData: FormData) {
  const name = formData.get('name') as string
  if (!name) return

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  await supabase.from('todos').insert({ name, is_complete: false })
  revalidatePath('/')
}

export async function toggleTodo(id: number, is_complete: boolean) {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  await supabase.from('todos').update({ is_complete }).eq('id', id)
  revalidatePath('/')
}
