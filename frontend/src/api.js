// Alamat backend diambil dari environment variable saat build (VITE_API_URL).
// Untuk development nilainya ada di frontend/.env.development.
function alamatApi(nilai = '') {
  const bersih = nilai.trim().replace(/\/+$/, '')
  if (bersih === '') return ''
  return /^https?:\/\//.test(bersih) ? bersih : `https://${bersih}`
}

const API_URL = alamatApi(import.meta.env.VITE_API_URL)

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

export async function request(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Tidak bisa terhubung ke server SinemaList. Pastikan backend sudah berjalan.', 0)
  }

  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const message = Array.isArray(data?.message) ? data.message.join(', ') : data?.message
    throw new ApiError(message ?? `Permintaan gagal (${res.status})`, res.status)
  }
  return data
}
