const prompt = require('prompt-sync') ();

let distancia = parseFloat(prompt('digite a distancia percorrida'))
let consumo = parseFloat(prompt('qual foi a quantidade de combustivel consumido? (em litros). R:'))
let media = distancia / consumo // media em km/l


if (media<=10){
    console.log('Alerta: veiculo consumindo muito combustivel. necessario agendar revisao mecanica.')


}else{
    console.log('consumo dentro do esperado media ' + media)
}

