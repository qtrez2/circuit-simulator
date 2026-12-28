const http = require("http");
const { readFile } = require("node:fs/promises");
const path = require("path");

function getMimeType(filePath) {
  const ext = path.extname(filePath);
  switch (ext) {
    case '.js':
      return 'application/javascript';
    case '.css':
      return 'text/css';
    case '.html':
      return 'text/html';
    case '.svg':
        return 'image/svg+xml';
    default:
      return 'application/octet-stream';
  }
}

const server = http.createServer((req,res)=>{
    
    let resourceurl = req.url;
    
    if(req.url == '/'){
        resourceurl = '/index.html';
    }
    
    const resourcepath = path.join(__dirname, resourceurl);
    
    let mimeType = getMimeType(resourcepath);
    
    readFile(resourcepath)
    .then((content)=>{
        
        res.writeHead(200, {'Content-Type': mimeType});
        res.end(content);
        
    })
    .catch((err)=>{
    
        console.log("Brak pliku" + resourceurl + " na serwerze");
        
        res.writeHead(404);
        res.end("Brak pliku" + resourceurl + " na serwerze")
        
    })
    
    //res.writeHead(200, {'Content-Type': 'text/html'});

});

server.listen(3000, ()=>{

    console.log("Server is running on port 3000");    
    
})
