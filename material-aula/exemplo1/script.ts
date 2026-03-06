let nome:string = 'Fiap';
let idade:number = 25;
let programador:boolean = true
console.log(nome);

console.log(idade);

console.log(programador);

function comunicado(nome:string):string{
    return `Olá, ${nome}. Bem vindo ao mundo Typescript`;

}

console.log(comunicado("caixa"));

//função com operadores 

function calcular(preco:number, quantidade:number):number{
    const total = preco * quantidade;
    return total
};

const resultado = calcular(50,10);
console.log(resultado);

//closures- quando uma função lembra do escopo onde foi criada. mesmo depois de ser executada. = memoria. ele lembra do que foi executado.

function contador(){
    let contagem = 0; //esta variavem está protegida dentro da função.
    return {
        incrementar:():number => {
            contagem++; // funcao interna que vai acessar a variavel externa
            return contagem
        }
    }
}

const resultContador = contador();
console.log(resultContador.incrementar())


//callback executa uma função de retorno
//void: é uma função que recebe uma string e não retorna nada

function usuario( nome:string, callback:(msg:string)=>void):void{
const mensagem = `Usuário ${nome} logado com sucesso`;
callback(mensagem);//executa a função enviada após o processamento.
};

//executando a função
usuario("Thor", ((resultado) => {
    console.log(resultado);
    
}));

//objetos e interfaces (molde)
//usamos interfaces para descrever a estrutura (contrato)


interface Carro{
    marca:string;
    ano:number;
    modelo:string;
}

const meuCarro: Carro = {
    marca:"Audi",
    ano: 2026,
    modelo:"Audi SX"

}

console.log(meuCarro);




//criar um projeto de uma livraria que cm os atributos (titulo, paginas, autor,disponivel)
//emostre o resultado mostrando a mensagem que 'cliente (nome) recebeu o (livro) do (autor)" usando a função e callback)

interface Livraria {
    titulo:string;
    paginas:number;
    autor:string;
    disponivel:boolean;
}


const livro: Livraria={
    titulo:'Entendendo Algoritimos';
    paginas: 214;
    autor: "Adria Y.";
    disponivel:true;
}


function venda( nome:string,  livro:string, autor:string, callback(msg:string)=>void):void{
const mensagem = `cliente ${nome} recebeu o ${livro} do ${autor}`;
callback(mensagem);
};

//executando a função
RegistroDeEntrega('Fernanda', livro.titulo, livro.autor,((resultado) => {
    
    console.log(resultado);
    
}));