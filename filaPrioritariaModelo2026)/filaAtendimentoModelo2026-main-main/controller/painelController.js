window.onload = function() {
	// Quando a página carregar, executa a função abaixo
	function mostrarUltimoAtendimento() {
		// Função para mostrar o último atendimento no painel
		const painel = document.getElementById('ultimoAtendimento');
		// Busca os dados do ultimo atendimento no localSt
		const dados = localStorage.getItem('ultimoAtendimento');
		if (dados) {
			// Se houver dados, converte de texto para objeto
			const info = JSON.parse(dados);
			// Exibe o nome do cliente
			painel.innerHTML = `<div style='font-size:2em;font-weight:bold;margin-bottom:18px;'>Último atendimento</div><span style='font-size:3.5em;font-weight:bold;'>${info.nome}</span>`;
		} else {
			
			painel.innerHTML = 'Aguardando...';
	}
		// Fim  função mostrarUltimoAtendimento
	}
	// Mostra o último atendimento ao carregar a página
	mostrarUltimoAtendimento();
	// Atualiza o painel a cada 1 segundos para pegar novos atendimentos
	setInterval(mostrarUltimoAtendimento, 1000);
}
