const prompt = require('prompt-sync')();
  
  let distancia = parseFloat(prompt('Informe a distancia em km ate o cliente (km); '))
  let urgente = (prompt(" a entrega e considerada de risco ou urgente?"))
  let freteBase = 20+(1.5*distancia);

if (distancia > 100 || urgente == "sim"){
    freteBase += 15;
}
   console.log("o custo total do frete e: R$: "+freteBase)