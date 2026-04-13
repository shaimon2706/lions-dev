const prompt = require('prompt-sync')();

let horas = parseFloat(prompt('digite as horas!    '))
let ong = prompt('vc e uma ong!    ')
let custo = horas*45

if (ong == 'sim'&& custo>=5000){
    console.log ('vc tem desconto')
    custo = custo*0.9

    console.log (custo)
}else{
    console.log ('vc não tem desconto')
    console.log (custo)

}