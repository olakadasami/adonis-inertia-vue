<script setup lang="ts">
import { Head, Link, useForm } from '@inertiajs/vue3'
import type Todo from '#models/todo'
import { route } from '../../js/utils/route'
import type { AdonisRoutes } from '../../js/types/route'

const props = defineProps<{ todos: Todo[]; routes: AdonisRoutes }>()

const form = useForm({ title: '' })
const submit = () => {
  if (!form.title.trim()) return
  // form.post(route('todos.store', props.routes), { onSuccess: () => (form.title = '') })
  form.post(route('todos.store', props.routes), { onSuccess: () => (form.title = '') })
}

const toggle = (id: number) => {
  form.patch(route('todos.toggle', props.routes, { id }), { preserveScroll: true })
  // form.patch(`/todos/${id}/toggle`, { preserveScroll: true })
}

const destroyTodo = (id: number) => {
  form.delete(route('todos.destroy', props.routes, { id }), { preserveScroll: true })
  form.delete(`/todos/${id}`, { preserveScroll: true })
}
</script>

<template>
  <Head title="Todos" />
  <div class="min-h-screen grid place-items-center">
    <div class="max-w-xl mx-auto p-6">
      <h1 class="text-2xl text-center font-bold mb-4">Todo List</h1>

      <form @submit.prevent="submit" class="flex gap-2 mb-6">
        <input
          v-model="form.title"
          placeholder="Add a new task..."
          class="flex-1 rounded-lg border px-3 py-2 outline-none focus:ring"
        />
        <button
          type="submit"
          class="rounded-lg px-4 py-2 bg-blue-600 text-white disabled:opacity-50"
          :disabled="form.processing"
        >
          Add
        </button>
      </form>

      <ul class="space-y-2">
        <li
          v-for="t in props.todos"
          :key="t.id"
          class="flex items-center justify-between rounded-lg bg-white p-3 shadow"
        >
          <label class="flex items-center gap-3">
            <input type="checkbox" :checked="t.completed" @change="toggle(t.id)" />
            <span :class="t.completed ? 'line-through text-gray-400' : ''">{{ t.title }}</span>
          </label>
          <button @click="destroyTodo(t.id)" class="text-red-600">Delete</button>
        </li>
      </ul>

      <p v-if="props.todos.length === 0" class="text-gray-500">No todos yet. Add one above ✨</p>

      <footer class="mt-8 text-xs text-gray-400">
        <Link href="/">Home</Link>
      </footer>
    </div>
  </div>
</template>
