const prompt = require('prompt-sync')();

    let valor = parseFloat(prompt(' Digite o valor da hora normal.'))
    let extra = parseFloat(prompt(' Digite a quantidade de horas extras no mes.'))
    let ValorHoraExtra = valor * 1.5;
    let total = ValorHoraExtra * extra;


console.log(`O valor a receber de horas extras este mês é: R$${total}`) 

