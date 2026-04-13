const prompt = require('prompt-sync')();

  let vendas = parseFloat(prompt("Digite o valor total de vendas no mes"));

if(vendas >=20000){
    console.log (vendas*0.05)

}
else if(vendas <20000){
    console.log(vendas*0.02)
}
