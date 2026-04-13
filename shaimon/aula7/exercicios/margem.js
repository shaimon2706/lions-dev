const prompt = require('prompt-sync')();

let custo = parseFloat(prompt('custo de producao'))
let venda = parseFloat(prompt('custo de venda'))
let lucro = venda - custo

if (lucro<500){
    console.log('atencao: margem de lucro perigosamente baixa')

}else {
    console.log('margem de lucro saudavel '+lucro)
}

