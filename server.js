import http from 'node:http'

const server  = http.createServer((req, res)=>{
    const {url, method} = req
    res.setHeader('Content-Type','text/html')
    if(url=='/folder'){
        res.write('<h1>nome</h1>')
    }
    if(url=='/pass'){
        res.write('<h1>data</h1>')
    }
 
        res.end()
        console.log(req)
})

server.listen(3030)