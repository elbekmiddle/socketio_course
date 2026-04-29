import { WebSocket, WebSocketServer } from 'ws';
import Dotenv from "dotenv"

Dotenv.config()

const wss = new WebSocketServer({port: process.env.PORT })


wss.on('connection', (socket, request) => {
	const ip = request.socket.remoteAddress;

	socket.on('message', (rawData) => {
		const message = rawData.toString()
		console.log({rawData})

		wss.clients.forEach((client) => {
			if(client.readyState === WebSocket.OPEN) client.send(`server boradcast: ${message}`)
		})
	})
	socket.on('error', (error) => {
		console.log(`Error: ${err.message}: ${ip}`)
	})
	socket.on('close', () => {
		console.log('mijoz uzildi')
	})
})

console.log("WebSocket Server ishga tushdi ws://localhost:8080")