const prompt = require('prompt-sync')();

let gostadecafe = (prompt('voce gosta de cafe?'))

if (gostadecafe === 'sim') {

    (gostadecafe = true)
 } else {
    (gostadecafe = false)

 }
 if (gostadecafe) {
    console.log('gosta de cafe')
 } else {
console.log('voce nao gosta de cafe')
 }