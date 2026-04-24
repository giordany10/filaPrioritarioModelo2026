class Atendimento {
    constructor(nome, cpf, dataNascimento) {
        this.nome = nome;
        this.cpf = cpf;
        this.dataNascimento = dataNascimento;
        this.data = obterDataAtual();
        this.hora = obterHoraAtual();
    }
}
