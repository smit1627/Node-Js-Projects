const express = require('express')
const app = express()
const port = 3000
const routes = require('./Route/route')
const cors = require('cors')

// Explicit CORS configuration to satisfy browser preflight
const corsOptions = {
	origin: [
		'http://localhost:5173',
		'http://127.0.0.1:5173'
	],
	methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization'],
	credentials: false,
	optionsSuccessStatus: 204
}
app.use(cors(corsOptions))
// Handle preflight without using wildcard path that breaks on Express 5
app.use((req, res, next) => {
	res.header('Access-Control-Allow-Origin', corsOptions.origin.includes(req.headers.origin) ? req.headers.origin : corsOptions.origin[0])
	res.header('Vary', 'Origin')
	res.header('Access-Control-Allow-Methods', corsOptions.methods.join(','))
	res.header('Access-Control-Allow-Headers', corsOptions.allowedHeaders.join(','))
	if (req.method === 'OPTIONS') {
		return res.sendStatus(corsOptions.optionsSuccessStatus)
	}
	next()
})

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => res.send('Hello World!'))
app.use('/', routes)


app.listen(port, () => console.log(`Example app listening on port ${port}!`))
