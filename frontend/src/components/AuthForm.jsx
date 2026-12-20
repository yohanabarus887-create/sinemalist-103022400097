import { useState } from 'react'
import { request } from '../api.js'

export default function AuthForm({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  const isLogin = mode === 'login'

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setInfo('')
    setLoading(true)
    try {
      if (isLogin) {
        const data = await request('/auth/login', { method: 'POST', body: { username, password } })
        onLogin(data)
      } else {
        await request('/auth/register', { method: 'POST', body: { username, password } })
        setMode('login')
        setPassword('')
        setInfo('Akun berhasil dibuat. Silakan masuk.')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function gantiMode() {
    setMode(isLogin ? 'register' : 'login')
    setError('')
    setInfo('')
  }

  return (
    <form className="panel auth-card" onSubmit={handleSubmit}>
      <div className="brand">
        <span className="brand-logo" aria-hidden="true" />
        <div>
          <h1>SinemaList</h1>
          <p>{isLogin ? 'Masuk untuk melihat daftar tontonanmu.' : 'Buat akun baru.'}</p>
        </div>
      </div>

      <label>
        Username
        <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />
      </label>

      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={isLogin ? 'current-password' : 'new-password'}
          minLength={isLogin ? undefined : 6}
          required
        />
      </label>

      {error && <p className="alert">{error}</p>}
      {info && <p className="notice">{info}</p>}

      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? 'Memproses...' : isLogin ? 'Masuk' : 'Daftar'}
      </button>

      <p className="ganti-mode">
        {isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'}{' '}
        <button type="button" className="btn-link" onClick={gantiMode}>
          {isLogin ? 'Daftar' : 'Masuk'}
        </button>
      </p>
    </form>
  )
}
