const filaNormal = new FilaEncadeada(5);
const filaPrioritaria = new FilaEncadeada(5);
let contadorPrioridade = 0;

function adicionarElemento() {
  const nomeInput = document.getElementById("txtnovoNome");
  const cpfInput = document.getElementById("txtnovoCpf");
  const dataInput = document.getElementById("txtnovaData");

  const nome = nomeInput.value.trim();
  const cpf = cpfInput.value.trim();
  const dataNascimento = dataInput.value;

  if (!nome || !cpf || !dataNascimento) {
    alert("Preencha nome, CPF e data de nascimento!");
    return;
  }

  try {
    // Format date from yyyy-mm-dd to dd/mm/yyyy
    const [ano, mes, dia] = dataNascimento.split('-');
    const dataNascimentoFormatted = `${dia}/${mes}/${ano}`;
    const idade = calcularIdade(dataNascimentoFormatted);
    const novoAtendimento = new Atendimento(nome, cpf, dataNascimentoFormatted);
    let fila = idade >= 60 ? filaPrioritaria : filaNormal;

    if (fila.enqueue(novoAtendimento)) {
      mostrarFila();
      nomeInput.value = "";
      cpfInput.value = "";
      dataInput.value = "";
      alert(`${nome} adicionado à fila ${idade >= 60 ? 'Prioritária' : 'Normal'}!`);
    } else {
      alert("Fila cheia!");
    }
  } catch (error) {
    console.error("Erro ao adicionar elemento:", error);
    alert("Erro ao adicionar elemento. Verifique os dados.");
  }
}

function mostrarFila() {
  const filaElemento = document.getElementById("listFila");
  filaElemento.innerHTML = "";

  // Fila Prioritária
  if (!filaPrioritaria.isEmpty()) {
    const Prioritaria = document.createElement("h3");
    Prioritaria.textContent = "Fila Prioritária";
    filaElemento.appendChild(Prioritaria);
    const ulPrioritaria = document.createElement("ul");
    for (let item of filaPrioritaria) {
      const listItem = document.createElement("li");
      listItem.textContent = `Nome: ${item.nome} | CPF: ${item.cpf} | Data Nascimento: ${item.dataNascimento} | Data: ${item.data} | Hora: ${item.hora}`;
      ulPrioritaria.appendChild(listItem);
    }
    filaElemento.appendChild(ulPrioritaria);
  }

  // Fila Normal
  if (!filaNormal.isEmpty()) {
    const Normal = document.createElement("h3");
    Normal.textContent = "Fila Normal";
    filaElemento.appendChild(Normal);
    const ulNormal = document.createElement("ul");
    for (let item of filaNormal) {
      const listItem = document.createElement("li");
      listItem.textContent = `Nome: ${item.nome} | CPF: ${item.cpf} | Data Nascimento: ${item.dataNascimento} | Data: ${item.data} | Hora: ${item.hora}`;
      ulNormal.appendChild(listItem);
    }
    filaElemento.appendChild(ulNormal);
  }
}

function buscarElemento(){
  const buscaNome = document.getElementById("txtnovoNome").value.trim();
  const buscaCpf = document.getElementById("txtnovoCpf").value.trim();
  let encontrado = false;
  
  for(let item of filaPrioritaria){
    if((buscaNome && item.nome === buscaNome) || (buscaCpf && item.cpf === buscaCpf)){
      alert(`Encontrado: Nome: ${item.nome} | CPF: ${item.cpf} | Data Nascimento: ${item.dataNascimento} | Data: ${item.data} | Hora: ${item.hora}`);
      encontrado = true;
      break;
    }
  }
  
  if(!encontrado){
    for(let item of filaNormal){
      if((buscaNome && item.nome === buscaNome) || (buscaCpf && item.cpf === buscaCpf)){
        alert(`Encontrado: Nome: ${item.nome} | CPF: ${item.cpf} | Data Nascimento: ${item.dataNascimento} | Data: ${item.data} | Hora: ${item.hora}`);
        encontrado = true;
        break;
      }
    }
  }
  if(!encontrado)
    alert("Pessoa não está na fila");

}// fim funcao busca

function atenderFila() {
  let itemRemovido = null;
  if (!filaPrioritaria.isEmpty()) {
    contadorPrioridade++;
    if (contadorPrioridade % 4 === 0 && !filaNormal.isEmpty()) {
      
      itemRemovido = filaNormal.dequeue();
    } else {
      
      itemRemovido = filaPrioritaria.dequeue();
    }
  } else if (!filaNormal.isEmpty()) {
    
    itemRemovido = filaNormal.dequeue();
  }

  if (itemRemovido !== null) {
    // Registra o horário de saída
    const horaSaida = obterHoraAtual();
    // Calcula o tempo que o item ficou na fila
    const tempoFila = calcularDiferencaHoras(itemRemovido.hora, horaSaida);
    // Atualiza a exibição da fila
    mostrarFila();
    // Mostra um alerta com os dados do atendimento removido
    alert(`Atendido: Nome: ${itemRemovido.nome} | CPF: ${itemRemovido.cpf} | Data Nascimento: ${itemRemovido.dataNascimento}\nEntrada: ${itemRemovido.data} ${itemRemovido.hora}\nSaída: ${horaSaida}\nTempo na fila: ${tempoFila}`);
    // Salva no localStorage para o painel
    localStorage.setItem('ultimoAtendimento', JSON.stringify({
      nome: itemRemovido.nome,
      cpf: itemRemovido.cpf,
      dataNascimento: itemRemovido.dataNascimento,
      data: itemRemovido.data,
      horaEntrada: itemRemovido.hora,
      horaSaida: horaSaida,
      tempoFila: tempoFila
    }));
  } else {
    alert("As filas estão vazias!");
  }
}
