import axios from 'axios'

// Authentication interceptors are added when the approved session contract is implemented.
export const api = axios.create({ baseURL: '/api' })
