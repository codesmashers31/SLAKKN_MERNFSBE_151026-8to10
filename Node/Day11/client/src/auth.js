import axios from 'axios'

export const auth = axios.create({ baseURL: '/api/auth', timeout: 10000 })

export function errorMessage(error) {
  return error.response?.data?.msg || 'Could not reach the server. Please try again.'
}
