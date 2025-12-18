//Importation du module requis 
var http = require("http");

http.createServer(function (request, response) {
    // En-tête de la réponse HTTP avec le statut 200 (OK) et le type de contenu "text/html" 
   response.writeHead(200, {'Content-Type' : 'text/html'}) ;
   
   // Envoi du corps de la réponse sous la forme "Hello World" ;
   response.end('<h1>Hello Everybody</h1>') ;
}).listen(3000) ;

// La console imprimera le message
console.log('Server running at http://127.0.0.1:3000/');