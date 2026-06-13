
import express from 'express'
import cors from 'cors'
import http from 'http'
import { Server } from 'socket.io'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (_, res) => {
  res.json({
    message: 'Coffee House API Running'
  })
})

const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: '*',
  },
})

io.on('connection', (socket) => {
  console.log('connected:', socket.id)

  socket.on('disconnect', () => {
    console.log('disconnected')
  })
})

server.listen(4000, () => {
  console.log('server started')
})
