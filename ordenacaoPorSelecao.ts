/*
Exercícios
2.1 -> Lista, pois farei muitas inserções (O1) e poucas leituras (On)
2.2 -> Lista, pois não tenho necessidade de acesso aleatório e a deleção e inserção em lista é melhor que array
2.3 -> Um array, pois preciso acessar posições aleatórias com muita frequencia
2.4 -> Menos performático, pois se não tem espaço de memória para mais uma inserção, realoco todo mundo.
Quando preciso inserir novos usuários, por ter a necessidade de manter a ordem alfabética, preciso frequentenmente realocar todos
os elementos.
2.5 -> Para buscar é mais lento que o array puro e mais rápido que lista pura.
Para inserção é mais rápido que o array e mesmo tempo que lista pura.

Ordenação por seleção é um algorítimo bom mas não é muito rápido. Quicksort é mais rápido O(nlog n)
Tempo de execução: O(n^2).
Varro toda a lista pego o menor e jogo para outra, varro novamente a lista, pelo o menor e jogo para a outra.

Na lista os elementos estão espalhados e um elemento armazena o endereço do próximo
No array toso os elementos são armazenados um ao lado do outro

Função nativa do javascript para ordenação: sort, mas ordena strings
Se eu quiser ordenar números: arr.sort((a, b) => a - b); //crescente a - b; decrescente b - a
Para não alterar o original: toSorted

Em C#:
Array.Sort(arr); 
lista.Sort(); 
lista.Sort((a, b) => b.CompareTo(a)); 
lista.OrderBy(x => x).ToList(); 
lista.OrderByDescending(x => x).ToList();

*/


function buscaMenor(arr: any[]) {
    var menor = arr[0];
    var menor_indice = 0;

    console.log("menor", menor, "índice", menor_indice, "array", arr)

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < menor) {
            menor = arr[i];
            menor_indice = i;
        }
    }
    console.log("menor_indice", menor_indice)
    return menor_indice;
}

function ordenacaoPorSelecao(arr: any[]) {
    const novoArr = [];
    while (arr.length > 0) {
        const menor = buscaMenor(arr);
        novoArr.push(arr.splice(menor, 1)[0]);
    }
    return novoArr;
}

console.log(ordenacaoPorSelecao([5, 3, 6, 2, 10]))