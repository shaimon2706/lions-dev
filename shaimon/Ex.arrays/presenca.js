const prompt = require('prompt-sync')();

let listaAlunos = ['Joao','Carlos']
let terc =prompt('digite o nome do terceiro aluno: ')

listaAlunos.push(terc)

if (listaAlunos.length == 3){
    console.log(`turma formada com sucesso! alunos ${listaAlunos}`)
}
