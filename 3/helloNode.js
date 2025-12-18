    var fs = require("fs" );
// fs est le module du système de fichiers que nous verrons plus tard
// Lecture synchrone qui bloque le code pour terminer la tache de lecture
var data = fs.readFileSync('welcome.txt') ;
console.log(`Contenue du fichier texte : ${data.toString()}`) ;