import api from './request'

export const examApi = {
  start: (data: any) => api.post('/exam/start', data),
  saveProgress: (data: any) => api.post('/exam/save-progress', data),
  submit: (data: any) => api.post('/exam/submit', data),
  resume: (examId: string) => api.get(`/exam/${examId}/resume`)
}
