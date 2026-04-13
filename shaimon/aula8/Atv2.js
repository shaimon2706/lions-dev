const prompt = require('prompt-sync')()

   let prova1 = parseFloat(prompt('digite a nota da prova 1'))
   let prova2 = parseFloat(prompt('digite a nota da prova 2'))
   let notas = []

 notas.push(prova1)
 notas.push(prova2)

   let media = (notas[0]+ notas[1])/2

console.log(`resultado da media: ${media}`)