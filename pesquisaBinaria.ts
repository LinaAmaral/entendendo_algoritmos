function pesquisaBinaria(lista: number[], item: number) {
    var baixo = 0;
    var alto = lista.length - 1; //4

    while (baixo <= alto) { //0<=4 3<=6
        const meio = Math.floor((baixo + alto) / 2); //2
        const chute = lista[meio]; //5;

        console.log("meio:", meio, "chute: ", chute, 'item', item)

        if (chute == item) return meio; //5 ==7
        if (chute > item) {
            alto = meio - 1;
            console.log("alto: ", alto)
        } else {
            baixo = meio + 1;
            console.log('baixo: ', baixo) //baixo = 6
        }
    }
    return null;
}

const minhaLista = [1, 3, 5, 7, 9];
//console.log(pesquisaBinaria(minhaLista, 3)); //1
console.log(pesquisaBinaria(minhaLista, 7)); //3

/*
Busca binária: coloco em ordem; pego o elemento do meio e vejo se é maior ou menor do que eu procuro
Se for maior pego a metade inferior e divido no meio novamente
Se for menor pego a metade superior e divido no meio novamente
Tempo máximo de execução: log₂ n, onde n é o número de elementos na lista - O(log₂ n)
Pesquisa simples levaria O(n)
log₂ 100 = x (dois empurra n pra cima -> 100=2^n )

Exercícios
1.1 -> log2 128 = 7
1.2 -> log2 256 = 8 se eu duplico a lista 
1.3 -> O(log2 n) tamanho da lista
1.4 -> O(n) porque o telefone não está em ordem, preciso procurar na lista inteira
1.5 -> O(n)
1.6 -> voltar aqui depois do capítulo 4

Não existe um método nativo do javascript que faça busca binária, tenho que implementar. Os
métodos find, findIndex e includes faz buscar linear. Se precisar ordenar usar o Sort.
No C# existe o BinarySearch (lembrar de ordenar) retornar valor negativo se não encontrar

*/
