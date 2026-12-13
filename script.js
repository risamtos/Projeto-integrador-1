
'use strict';

// Formata valores monetários no padrão brasileiro.
const moeda = valor => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const obter = id => document.getElementById(id);

function mostrarResultado(elemento, conteudo, erro = false) {
  elemento.classList.toggle('erro', erro);
  elemento.innerHTML = conteudo;
}

// 1. Calculadora de descontos
obter('formDesconto').addEventListener('submit', evento => {
  evento.preventDefault();
  const preco = Number(obter('precoOriginal').value);
  const percentual = Number(obter('percentualDesconto').value);
  const resultado = obter('resultadoDesconto');
  if (!Number.isFinite(preco) || preco <= 0 || !Number.isFinite(percentual) || percentual < 0 || percentual > 100) {
    mostrarResultado(resultado, 'Informe um preço maior que zero e um desconto entre 0% e 100%.', true);
    return;
  }}
  const economia = preco * percentual / 100;
  const precoFinal = preco - economia;
  mostrarResultado(resultado, `<div class="linha"><span>Preço original:</span><strong>${moeda(preco)}</strong></div><div class="linha"><span>Desconto (${percentual}%):</span><strong>${moeda(economia)}</strong></div><div class="linha destaque"><span>Preço final:</span><strong>${moeda(precoFinal)}</strong></div>`);
});

// 2. Calculadora de parcelas sem juros
obter('formParcelas').addEventListener('submit', evento => {
  evento.preventDefault();
  const total = Number(obter('valorCompra').value);
  const quantidade = Number(obter('quantidadeParcelas').value);
  const resultado = obter('resultadoParcelas');
  if (!Number.isFinite(total) || total <= 0 || !Number.isInteger(quantidade) || quantidade <= 0) {
    mostrarResultado(resultado, 'Informe um valor maior que zero e uma quantidade inteira de parcelas.', true);
    return;
  }
  mostrarResultado(resultado, `<div class="linha"><span>Valor total:</span><strong>${moeda(total)}</strong></div><div class="linha"><span>Quantidade:</span><strong>${quantidade}x</strong></div><div class="linha destaque"><span>Valor de cada parcela:</span><strong>${moeda(total / quantidade)}</strong></div>`);
});

// 3. Simulador de investimentos. O aporte ocorre ao final de cada mês.
obter('formInvestimento').addEventListener('submit', evento => {
  evento.preventDefault();
  const inicial = Number(obter('investimentoInicial').value);
  const aporte = Number(obter('aporteMensal').value);
  const taxa = Number(obter('taxaMensal').value);
  const meses = Number(obter('periodoMeses').value);
  const resultado = obter('resultadoInvestimento');
  if (![inicial, aporte, taxa].every(Number.isFinite) || inicial < 0 || aporte < 0 || taxa < 0 || !Number.isInteger(meses) || meses <= 0 || (inicial === 0 && aporte === 0)) {
    mostrarResultado(resultado, 'Informe valores válidos, período inteiro maior que zero e pelo menos um valor investido.', true);
    return;
  }
  let saldo = inicial;
  let totalAportado = inicial;
  for (let mes = 1; mes <= meses; mes++) {
    saldo *= 1 + taxa / 100;
    saldo += aporte;
    totalAportado += aporte;
  }
  const rendimento = saldo - totalAportado;
  mostrarResultado(resultado, `<div class="linha"><span>Saldo final:</span><strong>${moeda(saldo)}</strong></div><div class="linha"><span>Total investido:</span><strong>${moeda(totalAportado)}</strong></div><div class="linha destaque"><span>Rendimento obtido:</span><strong>${moeda(rendimento)}</strong></div><small>Simulação com taxa constante de ${taxa}% ao mês durante ${meses} meses.</small>`);
});

// 4. Divisor de despesas: array de objetos { descricao, valor }.
const despesas = [];
const listaDespesas = obter('listaDespesas');
const resultadoDespesas = obter('resultadoDespesas');

function calcularTotal(lista) {
  return lista.reduce((total, despesa) => total + despesa.valor, 0);
}

function atualizarDespesas() {
  listaDespesas.innerHTML = '';
  if (despesas.length === 0) {
    const itemVazio = document.createElement('li');
    itemVazio.className = 'vazio';
    itemVazio.textContent = 'Nenhuma despesa adicionada.';
    listaDespesas.appendChild(itemVazio);
  } else {
    despesas.forEach((despesa, indice) => {
      const item = document.createElement('li');
      const informacao = document.createElement('div');
      informacao.className = 'despesa-info';
      const descricao = document.createElement('span');
      descricao.textContent = despesa.descricao;
      const valor = document.createElement('span');
      valor.textContent = moeda(despesa.valor);
      informacao.append(descricao, valor);
      const botaoRemover = document.createElement('button');
      botaoRemover.type = 'button';
      botaoRemover.className = 'remover';
      botaoRemover.textContent = 'Remover';
      botaoRemover.setAttribute('aria-label', `Remover ${despesa.descricao}`);
      botaoRemover.addEventListener('click', () => {
        despesas.splice(indice, 1);
        atualizarDespesas();
      });
      item.append(informacao, botaoRemover);
      listaDespesas.appendChild(item);
    });
  }
  calcularDivisao();
}

function calcularDivisao() {
  const pessoas = Number(obter('numeroPessoas').value);
  if (!Number.isInteger(pessoas) || pessoas <= 0) {
    mostrarResultado(resultadoDespesas, 'Informe uma quantidade inteira de pessoas maior que zero.', true);
    return;
  }
  const total = calcularTotal(despesas);
  if (despesas.length === 0) {
    mostrarResultado(resultadoDespesas, 'Adicione despesas para calcular a divisão.');
    return;
  }
  mostrarResultado(resultadoDespesas, `<div class="linha"><span>Total das despesas:</span><strong>${moeda(total)}</strong></div><div class="linha"><span>Quantidade de pessoas:</span><strong>${pessoas}</strong></div><div class="linha destaque"><span>Valor por pessoa:</span><strong>${moeda(total / pessoas)}</strong></div>`);
}

obter('formDespesa').addEventListener('submit', evento => {
  evento.preventDefault();
  const descricao = obter('descricaoDespesa').value.trim();
  const valor = Number(obter('valorDespesa').value);
  if (!descricao || !Number.isFinite(valor) || valor <= 0) {
    mostrarResultado(resultadoDespesas, 'Informe uma descrição e um valor maior que zero.', true);
    return;
  }
  despesas.push({ descricao, valor });
  obter('formDespesa').reset();
  obter('descricaoDespesa').focus();
  atualizarDespesas();
});

obter('numeroPessoas').addEventListener('input', calcularDivisao);
atualizarDespesas();

  if (botao) {
    botao.addEventListener("click", abrirMenuEntrega1);
  }
});
