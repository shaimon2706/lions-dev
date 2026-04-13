const prompt = require('prompt-sync')()
   
    let listaDeTarefas =[]

console.log(`voce tem ${listaDeTarefas.length} tarefas na sua lista`)
console.log(listaDeTarefas)

    let tarefa1 = prompt ('tarefa1:')
    let tarefa2 = prompt('tarefa2:')
    let tarefa3 = prompt('tarefa3:')

       listaDeTarefas.push(tarefa1,tarefa2,tarefa3)
console.log(`voce tem ${listaDeTarefas.length}tarefas em sua lista`)
       console.log(listaDeTarefas)

       listaDeTarefas.pop()
console.log(`voce tem ${listaDeTarefas.length}tarefas em sua lista`)
       console.log(listaDeTarefas)