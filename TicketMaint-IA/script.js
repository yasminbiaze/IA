const chamados = [];

function mostrarTela(id){

    const telas = document.querySelectorAll('.tela');

    telas.forEach(tela => {
        tela.classList.remove('ativa');
    });

    document.getElementById(id).classList.add('ativa');
}

function abrirChamado(){

    const maquina = document.getElementById('maquina').value;
    const gravidade = document.getElementById('gravidade').value;
    const descricao = document.getElementById('descricao').value;

    if(maquina === '' || descricao === ''){
        alert('Preencha todos os campos');
        return;
    }

    const chamado = {
        maquina,
        gravidade,
        descricao,
        data:new Date().toLocaleString()
    };

    chamados.push(chamado);

    atualizarChamados();

    analisarIA();

    limparCampos();
}

function atualizarChamados(){

    const lista = document.getElementById('listaChamados');

    lista.innerHTML = '';

    chamados.forEach(chamado => {

        lista.innerHTML += `
        
        <div class="chamado">

            <h3>${chamado.maquina}</h3>

            <p>${chamado.descricao}</p>

            <span>${chamado.gravidade}</span>

            <br><br>

            <small>${chamado.data}</small>

        </div>
        
        `;
    });

    atualizarDashboard();
}

function atualizarDashboard(){

    document.getElementById('totalChamados').innerText = chamados.length;

    const altas = chamados.filter(c => c.gravidade === 'Alta');

    document.getElementById('altaPrioridade').innerText = altas.length;

    if(chamados.length > 0){

        document.getElementById('maquinaCritica').innerText =
        chamados[chamados.length - 1].maquina;
    }
}

function analisarIA(){

    const analise = document.getElementById('analiseIA');

    if(chamados.length === 0){

        analise.innerHTML = 'Nenhum chamado encontrado.';
        return;
    }

    const altas = chamados.filter(c => c.gravidade === 'Alta');

    let mensagem = `
    
    🤖 RELATÓRIO IA
    
    <br><br>

    Total de chamados: ${chamados.length}

    <br><br>

    Chamados críticos: ${altas.length}

    <br><br>
    
    `;

    if(altas.length >= 3){

        mensagem += `
        
        ⚠️ ALERTA:
        Muitas máquinas estão em estado crítico.

        <br><br>

        Recomendação:
        Priorizar manutenção preventiva imediatamente.
        
        `;
    }
    else{

        mensagem += `
        
        ✅ Sistema operando normalmente.

        <br><br>

        IA recomenda continuar monitoramento.
        
        `;
    }

    analise.innerHTML = mensagem;
}

function limparCampos(){

    document.getElementById('maquina').value = '';
    document.getElementById('descricao').value = '';
}

function gerarPDF(){

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(20);

    doc.text('Relatório TicketMaint IA', 20, 20);

    let y = 40;

    chamados.forEach((c, index) => {

        doc.setFontSize(14);

        doc.text(
            `${index + 1}. Máquina: ${c.maquina}`,
            20,
            y
        );

        y += 10;

        doc.text(
            `Gravidade: ${c.gravidade}`,
            20,
            y
        );

        y += 10;

        doc.text(
            `Problema: ${c.descricao}`,
            20,
            y
        );

        y += 20;
    });

    doc.save('relatorio-ticketmaint.pdf');
}

