const http = require('node:http')
const fs = require('node:fs')
const { Pool } = require('pg')

const db = new Pool({ connectionString: CONNECTION_STRING='postgres://postgres:219219@localhost:5432/demo_2027' })
const page = fs.readFileSync(__dirname + '/index.html')
const page2 = fs.readFileSync(__dirname + '/secondpage.html')

http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    return res.end(page)
  }
  if (req.method === 'GET' && req.url === '/1') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    return res.end(page2)
  }

  if (req.method === 'GET' && req.url === '/users') {
    try {
      const result = await db.query('SELECT * FROM users')
      res.writeHead(200, { 'Content-Type': 'application/json' })
      return res.end(JSON.stringify(result.rows))
    } catch (error) {
      console.error(error.message)
      res.writeHead(500)
      return res.end('Ошибка запроса к базе')
    }
  }

  res.writeHead(404)
  res.end()
}).listen(3000, () => console.log('http://localhost:3000'))
