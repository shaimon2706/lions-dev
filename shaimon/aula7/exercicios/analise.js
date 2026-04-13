const prompt = require('prompt-sync') ();


  let salario = parseFloat(prompt('digite seu salario liquido?'))

  let parcela = parseFloat(prompt('qual o valor da parcela?'))


  let limite = salario *0.3


if (parcela <= limite){
  
  let devedor = prompt(' seu nome tem restricao ?')
  
  if ( devedor == "nao") {
    console.log ('credito aprovado')
  } else {
console.log ('credito negado')
  }
}else {
    console.log('a parcela e igual ou menor aos limites de 30%')
}