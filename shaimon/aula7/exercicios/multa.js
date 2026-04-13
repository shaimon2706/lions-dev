const prompt = require('prompt-sync')();

   let ValorOriginal = parseFloat(prompt('informe o valor original do condominio'))
   let atraso = parseFloat(prompt('informe a quantidade de dias em atraso'))
   let vencimento = prompt('O vencimento original caiu em um feriado ou fim de semana')

if(vencimento =='nao'&& atraso >0){
    console.log (ValorOriginal*0.02)
}
else if(vencimento =='nao'&& atraso ==0){
    console.log(ValorOriginal)
}
 