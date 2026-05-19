import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { errorHandler } from './middlewares/errorMiddleware'
import questionRoutes from './routes/questionRoutes'
import examRoutes from './routes/examRoutes'
import skillRoutes from './routes/skillRoutes'
import reportRoutes from './routes/reportRoutes'
import videoRoutes from './routes/videoRoutes'
import userRoutes from './routes/userRoutes'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 8080

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
  res.json({ message: '托业英语学习应用API服务运行中' })
})

app.use('/api/v1/questions', questionRoutes)
app.use('/api/v1/exam', examRoutes)
app.use('/api/v1/skills', skillRoutes)
app.use('/api/v1/reports', reportRoutes)
app.use('/api/v1/videos', videoRoutes)
app.use('/api/v1/users', userRoutes)

app.use(errorHandler)

app.listen(Number(PORT), () => {
  console.log(`服务器运行在端口 ${PORT}`)
  console.log(`环境: ${process.env.NODE_ENV}`)
  console.log(`访问地址: http://localhost:${PORT}`)
})

export default app
