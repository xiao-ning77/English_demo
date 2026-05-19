import api from './request'

export const questionApi = {
  generateListening: (data: any) => api.post('/questions/listening', data),
  generateReading: (data: any) => api.post('/questions/reading', data),
  submitAnswer: (data: any) => api.post('/questions/submit', data)
}
