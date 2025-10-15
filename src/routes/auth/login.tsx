import React from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useNavigate, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/login')({
  component: RouteComponent,
})

function RouteComponent() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  function handleLogin(e?: React.FormEvent) {
    e?.preventDefault()
    login(true) // usa o MOCK_USER do AuthProvider
    navigate({ to: '/' }) // redireciona para home após login
  }

  if (isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-20 p-6 bg-white shadow rounded text-center">
        <h2 className="text-2xl font-semibold mb-4">Você já está logado</h2>
        <p className="text-gray-600">Use a navbar para sair.</p>
      </div>
    )
  }

  return (
    <main className="max-w-md mx-auto mt-20 p-6 bg-white shadow rounded">
      <h1 className="text-xl font-semibold mb-4 text-center">Login (mock)</h1>
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            defaultValue="caynnan@example.com"
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Senha</label>
          <input
            defaultValue="senha"
            type="password"
            className="w-full p-2 border rounded"
          />
        </div>
        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
        >
          Entrar
        </button>
      </form>
    </main>
  )
}
