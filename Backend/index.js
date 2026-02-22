import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import cors from 'cors'
import chatbotRoutes from './Routes/chatbot.routes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(express.json())
app.use(cors())

// Debug logger
app.use((req, res, next) => {
  console.log(`👉 ${req.method} ${req.url}`)
  next()
})

// Database
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Database connected'))
  .catch((error) => console.log(error))

// Routes
app.get('/', (req, res) => res.send('ChatBot Backend is running'))
app.use('/api/v1/chatbot', chatbotRoutes)

// 404 Catch
app.use((req, res) => {
  console.log(`❌ Route not found: ${req.method} ${req.url}`)
  res.status(404).json({ message: `Route ${req.url} not found` })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
})