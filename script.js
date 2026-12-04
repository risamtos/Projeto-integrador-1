// ==========================================
// 1. FUNÇÕES DE CÁLCULO (REAPROVEITADAS)
// ==========================================

function calcularDesconto(precoOriginal, percentualDesconto) {
  const valorEconomizado = precoOriginal * (percentualDesconto / 100);
  const precoFinal = precoOriginal - valorEconomizado;

  return {
    precoOriginal,
    percentualDesconto,
    valorEconomizado,
    precoFinal
  };
}

function calcularParcelamento(valorTotal, quantidadeParcelas) {
  const valorParcela = valorTotal / quantidadeParcelas;

  return {
    valorTotal,
    quantidadeParcelas,
    valorParcela
  };
}

function simularInvestimento(investimentoInicial, aporteMensal, taxaMensalPercentual, periodoMeses) {
  const taxaDecimal = taxaMensalPercentual / 100;
  let saldo = investimentoInicial;

  // Estrutura de repetição "for" conforme solicitado na Etapa 1
  for (let mes = 1; mes <= periodoMeses; mes++) {
    saldo = saldo + saldo * taxaDecimal;
    saldo = saldo + aporteMensal;
  }

  const totalInvestido = investimentoInicial + aporteMensal * periodoMeses;
  const rendimentoObtido = saldo - totalInvestido;

  return {
    investimentoInicial,
    aporteMensal,
    taxaMensalPercentual,
    periodoMeses,
    saldoFinal: saldo,
    totalInvestido,
    rendimentoObtido
  };
}

function calcularTotalDespesas(listaDespesas) {
  let total = 0;
  for (let i = 0; i < listaDespesas.length; i++) {
    total += listaDespesas[i].valor;
  }
  return total;
}

function calcularDivisaoDespesas(listaDespesas, quantidadePessoas) {
  const totalDespesas = calcularTotalDespesas(listaDespesas);
  const valorPorPessoa = totalDespesas / quantidadePessoas;

  return {
    totalDespesas,
    quantidadePessoas,
    valorPorPessoa,
    itens: [...listaDespesas]
  };
}

// ==========================================
// 2. UTILITÁRIOS DE FORMATAÇÃO E VALIDAÇÃO
// ==========================================

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function mostrarErro(elementoErro, mensagem, inputs = []) {
  elementoErro.textContent = mensagem;
  elementoErro.classList.add("visible");
  inputs.forEach((input) => input.classList.add("input-invalid"));
}

function limparErro(elementoErro, inputs = []) {
  elementoErro.textContent = "";
  elementoErro.classList.remove("visible");
  inputs.forEach((input) => input.classList.remove("input-invalid"));
}

// ==========================================
// 3. SELEÇÃO DE ELEMENTOS DO DOM
// ==========================================

const secoes = {
  inicio: document.getElementById("sec-inicio"),
  ferramentas: document.getElementById("sec-ferramentas"),
  sobre: document.getElementById("sec-sobre")
};

const workspaces = {
  descontos: document.getElementById("tool-descontos"),
  parcelas: document.getElementById("tool-parcelas"),
  investimentos: document.getElementById("tool-investimentos"),
  despesas: document.getElementById("tool-despesas")
};

const navButtons = document.querySelectorAll("[data-nav]");
const openToolButtons = document.querySelectorAll("[data-open-tool]");
const chipButtons = document.querySelectorAll(".chip-btn");
const btnVoltarFerramentas = document.getElementById("btn-voltar-ferramentas");

// Formulários e áreas de resultado
const formDesconto = document.getElementById("form-desconto");
const inputPrecoOriginal = document.getElementById("preco-original");
const inputPercentualDesconto = document.getElementById("percentual-desconto");
const erroDesconto = document.getElementById("erro-desconto");
const resultadoDesconto = document.getElementById("resultado-desconto");

const formParcelas = document.getElementById("form-parcelas");
const inputValorTotalCompra = document.getElementById("valor-total-compra");
const inputQuantidadeParcelas = document.getElementById("quantidade-parcelas");
const erroParcelas = document.getElementById("erro-parcelas");
const resultadoParcelas = document.getElementById("resultado-parcelas");

const formInvestimentos = document.getElementById("form-investimentos");
const inputInvestimentoInicial = document.getElementById("investimento-inicial");
const inputAporteMensal = document.getElementById("aporte-mensal");
const inputTaxaMensal = document.getElementById("taxa-mensal");
const inputPeriodoMeses = document.getElementById("periodo-meses");
const erroInvestimentos = document.getElementById("erro-investimentos");
const resultadoInvestimentos = document.getElementById("resultado-investimentos");

// Divisor de despesas
const formAdicionarDespesa = document.getElementById("form-adicionar-despesa");
const inputDescricaoDespesa = document.getElementById("descricao-despesa");
const inputValorDespesa = document.getElementById("valor-despesa");
const erroDespesas = document.getElementById("erro-despesas");
const listaDespesasEl = document.getElementById("lista-despesas");
const contadorDespesasEl = document.getElementById("contador-despesas");
const formDividirDespesas = document.getElementById("form-dividir-despesas");
const inputQuantidadePessoas = document.getElementById("quantidade-pessoas");
const resultadoDespesas = document.getElementById("resultado-despesas");

// Estado das despesas (Array de Objetos)
let despesas = [];
let proximoIdDespesa = 1;
let jaCalculouDivisao = false;

// ==========================================
// 4. NAVEGAÇÃO ENTRE SEÇÕES E FERRAMENTAS
// ==========================================

function navegarParaSecao(nomeSecao) {
  Object.keys(secoes).forEach((chave) => {
    secoes[chave].classList.toggle("active", chave === nomeSecao);
  });

  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === nomeSecao);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function abrirFerramenta(nomeFerramenta) {
  if (!workspaces[nomeFerramenta]) return;

  navegarParaSecao("ferramentas");

  Object.keys(workspaces).forEach((chave) => {
    workspaces[chave].classList.toggle("active", chave === nomeFerramenta);
  });

  chipButtons.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.openTool === nomeFerramenta);
  });
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.preventDefault();
    navegarParaSecao(btn.dataset.nav);
  });
});

openToolButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    abrirFerramenta(btn.dataset.openTool);
  });
});

btnVoltarFerramentas.addEventListener("click", () => {
  navegarParaSecao("inicio");
});

// ==========================================
// 5. EVENTOS E LÓGICA — CALCULADORA DE DESCONTOS
// ==========================================

formDesconto.addEventListener("submit", (event) => {
  event.preventDefault();

  const preco = parseFloat(inputPrecoOriginal.value);
  const percentual = parseFloat(inputPercentualDesconto.value);

  limparErro(erroDesconto, [inputPrecoOriginal, inputPercentualDesconto]);

  if (Number.isNaN(preco) || preco <= 0) {
    mostrarErro(erroDesconto, "Informe um preço original maior que zero.", [inputPrecoOriginal]);
    return;
  }

  if (Number.isNaN(percentual) || percentual < 0 || percentual > 100) {
    mostrarErro(
      erroDesconto,
      "Informe um percentual de desconto válido entre 0% e 100%.",
      [inputPercentualDesconto]
    );
    return;
  }

  const dados = calcularDesconto(preco, percentual);

  resultadoDesconto.innerHTML = `
    <div class="result-line">
      <span>Preço original:</span>
      <strong>${formatarMoeda(dados.precoOriginal)}</strong>
    </div>
    <div class="result-line">
      <span>Desconto (${dados.percentualDesconto}%):</span>
      <strong>${formatarMoeda(dados.valorEconomizado)}</strong>
    </div>
    <div class="result-highlight">
      <span>Preço final:</span>
      <span class="highlight-value">${formatarMoeda(dados.precoFinal)}</span>
    </div>
  `;
});

// ==========================================
// 6. EVENTOS E LÓGICA — CALCULADORA DE PARCELAS
// ==========================================

formParcelas.addEventListener("submit", (event) => {
  event.preventDefault();

  const valorTotal = parseFloat(inputValorTotalCompra.value);
  const parcelas = Number(inputQuantidadeParcelas.value);

  limparErro(erroParcelas, [inputValorTotalCompra, inputQuantidadeParcelas]);

  if (Number.isNaN(valorTotal) || valorTotal <= 0) {
    mostrarErro(erroParcelas, "Informe um valor total da compra maior que zero.", [
      inputValorTotalCompra
    ]);
    return;
  }

  if (!Number.isInteger(parcelas) || parcelas <= 0) {
    mostrarErro(
      erroParcelas,
      "Quantidade de parcelas inválida. Informe um número inteiro maior ou igual a 1.",
      [inputQuantidadeParcelas]
    );
    return;
  }

  const dados = calcularParcelamento(valorTotal, parcelas);

  resultadoParcelas.innerHTML = `
    <div class="result-line">
      <span>Valor total:</span>
      <strong>${formatarMoeda(dados.valorTotal)}</strong>
    </div>
    <div class="result-line">
      <span>Quantidade de parcelas:</span>
      <strong>${dados.quantidadeParcelas}x sem juros</strong>
    </div>
    <div class="result-highlight">
      <span>Valor de cada parcela:</span>
      <span class="highlight-value">${formatarMoeda(dados.valorParcela)}</span>
    </div>
  `;
});

// ==========================================
// 7. EVENTOS E LÓGICA — SIMULADOR DE INVESTIMENTOS
// ==========================================

formInvestimentos.addEventListener("submit", (event) => {
  event.preventDefault();

  const inicial = parseFloat(inputInvestimentoInicial.value);
  const aporte = parseFloat(inputAporteMensal.value);
  const taxa = parseFloat(inputTaxaMensal.value);
  const meses = Number(inputPeriodoMeses.value);

  limparErro(erroInvestimentos, [
    inputInvestimentoInicial,
    inputAporteMensal,
    inputTaxaMensal,
    inputPeriodoMeses
  ]);

  if (Number.isNaN(inicial) || inicial < 0) {
    mostrarErro(erroInvestimentos, "Informe um investimento inicial válido (0 ou maior).", [
      inputInvestimentoInicial
    ]);
    return;
  }

  if (Number.isNaN(aporte) || aporte < 0) {
    mostrarErro(erroInvestimentos, "Informe um aporte mensal válido (0 ou maior).", [
      inputAporteMensal
    ]);
    return;
  }

  if (Number.isNaN(taxa) || taxa < 0) {
    mostrarErro(erroInvestimentos, "Informe uma taxa de rendimento mensal válida (0 ou maior).", [
      inputTaxaMensal
    ]);
    return;
  }

  if (!Number.isInteger(meses) || meses <= 0) {
    mostrarErro(erroInvestimentos, "Informe um período em meses inteiro e maior que zero.", [
      inputPeriodoMeses
    ]);
    return;
  }

  const simulacao = simularInvestimento(inicial, aporte, taxa, meses);

  resultadoInvestimentos.innerHTML = `
    <div class="result-highlight">
      <span>Saldo final:</span>
      <span class="highlight-value">${formatarMoeda(simulacao.saldoFinal)}</span>
    </div>
    <div class="result-line">
      <span>Total investido:</span>
      <strong>${formatarMoeda(simulacao.totalInvestido)}</strong>
    </div>
    <div class="result-line">
      <span>Rendimento obtido:</span>
      <strong>${formatarMoeda(simulacao.rendimentoObtido)}</strong>
    </div>
    <div class="result-subbox">
      <div>Investimento inicial: <strong>${formatarMoeda(simulacao.investimentoInicial)}</strong></div>
      <div>Aportes (${simulacao.periodoMeses} meses): <strong>${formatarMoeda(simulacao.aporteMensal * simulacao.periodoMeses)}</strong></div>
      <div>Taxa de rendimento: <strong>${simulacao.taxaMensalPercentual.toFixed(2)}% ao mês</strong></div>
    </div>
  `;
});

// ==========================================
// 8. EVENTOS E LÓGICA — DIVISOR DE DESPESAS
// ==========================================

function renderizarListaDespesas() {
  contadorDespesasEl.textContent = `${despesas.length} ${despesas.length === 1 ? "item" : "itens"}`;

  if (despesas.length === 0) {
    listaDespesasEl.innerHTML = `<li class="empty-expenses">Nenhuma despesa adicionada ainda.</li>`;
    return;
  }

  listaDespesasEl.innerHTML = despesas
    .map(
      (item) => `
      <li class="expense-item" data-id="${item.id}">
        <div class="expense-info">
          <span class="expense-desc">${escaparHtml(item.descricao)}</span>
          <span class="expense-val">${formatarMoeda(item.valor)}</span>
        </div>
        <button type="button" class="btn-remove" data-remove-id="${item.id}" aria-label="Remover ${escaparHtml(item.descricao)}">
          Remover
        </button>
      </li>
    `
    )
    .join("");
}

function escaparHtml(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

function atualizarResultadoDivisaoSeAtivo() {
  if (!jaCalculouDivisao) return;

  const qtdPessoas = Number(inputQuantidadePessoas.value);

  if (despesas.length === 0) {
    resultadoDespesas.innerHTML = `<p class="result-placeholder">Nenhuma despesa cadastrada no momento. Adicione um item para calcular.</p>`;
    return;
  }

  if (!Number.isInteger(qtdPessoas) || qtdPessoas <= 0) {
    return;
  }

  const dados = calcularDivisaoDespesas(despesas, qtdPessoas);

  const detalhamentoHtml = dados.itens
    .map((item) => `<li>${escaparHtml(item.descricao)}: <strong>${formatarMoeda(item.valor)}</strong></li>`)
    .join("");

  resultadoDespesas.innerHTML = `
    <div class="result-line">
      <span>Total das despesas:</span>
      <strong>${formatarMoeda(dados.totalDespesas)}</strong>
    </div>
    <div class="result-line">
      <span>Quantidade de pessoas:</span>
      <strong>${dados.quantidadePessoas}</strong>
    </div>
    <div class="result-highlight">
      <span>Valor por pessoa:</span>
      <span class="highlight-value">${formatarMoeda(dados.valorPorPessoa)}</span>
    </div>
    <div class="result-subbox">
      <strong>Detalhamento das despesas:</strong>
      <ul>${detalhamentoHtml}</ul>
    </div>
  `;
}

formAdicionarDespesa.addEventListener("submit", (event) => {
  event.preventDefault();

  const descricao = inputDescricaoDespesa.value.trim();
  const valor = parseFloat(inputValorDespesa.value);

  limparErro(erroDespesas, [inputDescricaoDespesa, inputValorDespesa]);

  if (!descricao) {
    mostrarErro(erroDespesas, "Informe uma descrição para a despesa.", [inputDescricaoDespesa]);
    return;
  }

  if (Number.isNaN(valor) || valor <= 0) {
    mostrarErro(erroDespesas, "Informe um valor de despesa maior que zero.", [inputValorDespesa]);
    return;
  }

  const novaDespesa = {
    id: proximoIdDespesa++,
    descricao,
    valor
  };

  despesas.push(novaDespesa);

  formAdicionarDespesa.reset();
  inputDescricaoDespesa.focus();

  renderizarListaDespesas();
  atualizarResultadoDivisaoSeAtivo();
});

// Delegação de evento para remover despesas dinamicamente
listaDespesasEl.addEventListener("click", (event) => {
  const botaoRemover = event.target.closest("[data-remove-id]");
  if (!botaoRemover) return;

  const idRemover = Number(botaoRemover.dataset.removeId);
  despesas = despesas.filter((item) => item.id !== idRemover);

  renderizarListaDespesas();
  atualizarResultadoDivisaoSeAtivo();
});

formDividirDespesas.addEventListener("submit", (event) => {
  event.preventDefault();

  const qtdPessoas = Number(inputQuantidadePessoas.value);
  limparErro(erroDespesas, [inputQuantidadePessoas]);

  if (despesas.length === 0) {
    mostrarErro(erroDespesas, "Adicione ao menos uma despesa antes de dividir.", [
      inputDescricaoDespesa,
      inputValorDespesa
    ]);
    return;
  }

  if (!Number.isInteger(qtdPessoas) || qtdPessoas <= 0) {
    mostrarErro(erroDespesas, "Informe uma quantidade de pessoas válida (maior que zero).", [
      inputQuantidadePessoas
    ]);
    return;
  }

  jaCalculouDivisao = true;
  atualizarResultadoDivisaoSeAtivo();
});

inputQuantidadePessoas.addEventListener("input", () => {
  if (jaCalculouDivisao) {
    const qtd = Number(inputQuantidadePessoas.value);
    if (Number.isInteger(qtd) && qtd > 0) {
      limparErro(erroDespesas, [inputQuantidadePessoas]);
      atualizarResultadoDivisaoSeAtivo();
    }
  }
});

// Renderização inicial
renderizarListaDespesas();
