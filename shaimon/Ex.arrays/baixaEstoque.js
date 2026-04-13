const prompt = require('prompt-sync')();

  let estoquesTamanhos = [10, 15, 8]
   let vendidasP = prompt('quantas camisas foram vendidas hj')

   estoquesTamanhos[0]-= vendidasP

   if (estoquesTamanhos[0]>5){
    console.log(`estoque atualizado, quantidade restante: ${estoquesTamanhos[0]}`)
   
  }else{
    console.log('estoque critico')
   }