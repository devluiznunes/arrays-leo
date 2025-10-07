//Luiz Gustavo Soares Nunes - 202510012

//Primeira questão

const numeros = [10, 5, 8, 90, 3];

let maior = numeros[0];
let menor = numeros[0];

for (let i = 1; i < numeros.length; i++) {
  if (numeros[i] > maior) {
    maior = numeros[i];
  }
  if (numeros[i] < menor) {
    menor = numeros[i];
  }
}

console.log(`Maior: ${maior}`);
console.log(`Menor: ${menor}`);

//Segunda questão

let listaCompras = ['maçã', 'banana', 'leite'];

listaCompras.push('pão');       // adiciona no final
listaCompras.unshift('ovo');    // adiciona no início
console.log(listaCompras);

listaCompras.pop();             // remove do final
listaCompras.shift();           // remove do início
console.log(listaCompras);

// Terceira questão

const matriz = [
  [5, 1, 7],
  [4, 7, 6],
  [4, 8, 0]
];

for(let i = 0; i < matriz.length; i++) {
  for(let j = 0; j < matriz[i].length; j++) {
    console.log(matriz[i][j]);
  }
}

//Quarta questão

const alunos = [
  { nome: 'Pedro', nota: 10 },
  { nome: 'Maria', nota: 6 },
  { nome: 'Luiz', nota: 9 },
  { nome: 'Marcelo', nota: 5 }
];

for (let i = 0; i < alunos.length; i++) {
  if (alunos[i].nota > 7) {
    console.log(alunos[i]);
  }
}

//Quinta questão

const misto = [10, 'texto', false, true, { nome: 'objeto' }, [1, 2]];

for (const elemento of misto) {
  console.log(elemento);
}