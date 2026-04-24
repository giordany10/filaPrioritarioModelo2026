class FilaEncadeada {
  #inicio;
  #fim;
  #qtd;
  

  constructor() {
    this.#inicio = null;
    this.#fim = null;
    this.#qtd = 0;
    
  }


  isEmpty() {
    return this.#inicio===null;
  }

  enqueue(NovoElemento) {
     const novoNo= new No(NovoElemento);
     if(this.isEmpty())//se tiver vazio o inicio aponta para o novoNo
       this.#inicio=novoNo;
     else
       this.#fim.proximo=novoNo;

     this.#fim=novoNo;
     this.#qtd++;
     console.log(`Adicionado: ${NovoElemento}`);
     console.log(`Quantidade: ${this.#qtd}`);

     return true;

  }

  dequeue() {
    if (!this.isEmpty()) {
      let removido = this.#inicio.dado;
      this.#inicio=this.#inicio.proximo;
      this.#qtd--;
      console.log(`Removido:${removido}`);
      console.log(`Quantidade:${this.qtd}`);

      return removido;
    }
    return null;
  }


  //last
  toString() {
    let resultado = "";
    let aux = this.#inicio;
    while(aux!=null){
      resultado+=aux.dado +" | ";
      aux=aux.proximo; // fixo andando na fila

    }
    return resultado;
  }

  [Symbol.iterator]() { //percorrer daods
    let aux=this.#inicio;
    return {
      next() {
        if(aux!=null){
          const value=aux.dado;
          aux=aux.proximo;
          return { value, done: false };
        } else {
          return { done: true };
        }
      },
    };
  }
} // fim classe
