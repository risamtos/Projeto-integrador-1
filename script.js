
   function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function mostrarErro(el, msg) {
  el.textContent = msg;
  el.classList.add("visivel");
}

function esconderErro(el) {
  el.textContent = "";
  el.classList.remove("visivel");
}

function obterNumero(input, permitirZero = false) {
  const bruto = input.value.trim().replace(",", ".");
  if (bruto === "") return NaN;
  const valor = Number(bruto);
  if (!Number.isFinite(valor) || Number.isNaN(valor)) return NaN;
  if (permitirZero ? valor < 0 : valor <= 0) return NaN;
  return valor;
}

function obterInteiroPositivo(input) {
  const valor = obterNumero(input, false);
  if (Number.isNaN(valor) || !Number.isInteger(valor)) return NaN;
  return valor;
}

// 1. Descontos
function iniciarDescontos() {
  const form = document.getElementById("form-descontos");
  const precoInput = document.getElementById("desc-preco");
  const percInput = document.getElementById("desc-percentual");
  const erroEl = document.getElementById("erro-descontos");
  const resetBtn = document.getElementById("reset-descontos");
  const placeholder = document.getElementById("placeholder-descontos");
  const saida = document.getElementById("saida-descontos");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    esconderErro(erroEl);

    const preco = obterNumero(precoInput, false);
    const perc = obterNumero(percInput, true);

    if (Number.isNaN(preco)) {
      mostrarErro(erroEl, "Informe um preço original maior que zero.");
      return;
    }
    if (Number.isNaN(perc) || perc > 100) {
      mostrarErro(erroEl, "Informe um desconto válido entre 0% e 100%.");
      return;
    }

    const economia = preco * (perc / 100);
    const final = preco - economia;

    document.getElementById("out-desc-preco").textContent = formatarMoeda(preco);
    document.getElementById("out-desc-perc").textContent = `${perc}%`;
    document.getElementById("out-desc-economia").textContent = formatarMoeda(economia);
    document.getElementById("out-desc-final").textContent = formatarMoeda(final);

    placeholder.classList.add("escondido");
    saida.classList.remove("escondido");
  });

  resetBtn.addEventListener("click", () => {
    esconderErro(erroEl);
    saida.classList.add("escondido");
    placeholder.classList.remove("escondido");
  });
}

// 2. Parcelas
function iniciarParcelas() {
  const form = document.getElementById("form-parcelas");
  const valorInput = document.getElementById("parc-valor");
  const qtdInput = document.getElementById("parc-qtd");
  const erroEl = document.getElementById("erro-parcelas");
  const resetBtn = document.getElementById("reset-parcelas");
  const placeholder = document.getElementById("placeholder-parcelas");
  const saida = document.getElementById("saida-parcelas");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    esconderErro(erroEl);

    const total = obterNumero(valorInput, false);
    const qtd = obterInteiroPositivo(qtdInput);

    if (Number.isNaN(total)) {
      mostrarErro(erroEl, "Informe um valor total maior que zero.");
      return;
    }
    if (Number.isNaN(qtd)) {
      mostrarErro(erroEl, "Informe uma quantidade de parcelas inteira maior que zero.");
      return;
    }

    const parcela = total / qtd;

    document.getElementById("out-parc-total").textContent = formatarMoeda(total);
    document.getElementById("out-parc-qtd").textContent = `${qtd}x`;
    document.getElementById("out-parc-valor").textContent = formatarMoeda(parcela);

    placeholder.classList.add("escondido");
    saida.classList.remove("escondido");
  });

  resetBtn.addEventListener("click", () => {
    esconderErro(erroEl);
    saida.classList.add("escondido");
    placeholder.classList.remove("escondido");
  });
}

// 3. Investimentos
function iniciarInvestimentos() {
  const form = document.getElementById("form-investimentos");
  const inicialInput = document.getElementById("inv-inicial");
  const aporteInput = document.getElementById("inv-aporte");
  const taxaInput = document.getElementById("inv-taxa");
  const mesesInput = document.getElementById("inv-meses");
  const erroEl = document.getElementById("erro-investimentos");
  const resetBtn = document.getElementById("reset-investimentos");
  const placeholder = document.getElementById("placeholder-investimentos");
  const saida = document.getElementById("saida-investimentos");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    esconderErro(erroEl);

    const inicial = obterNumero(inicialInput, true);
    const aporte = obterNumero(aporteInput, true);
    const taxa = obterNumero(taxaInput, true);
    const meses = obterInteiroPositivo(mesesInput);

    if (Number.isNaN(inicial) || Number.isNaN(aporte) || Number.isNaN(taxa) || Number.isNaN(meses)) {
      mostrarErro(erroEl, "Preencha todos os campos com valores válidos (meses inteiro >= 1).");
      return;
    }
    if (inicial === 0 && aporte === 0) {
      mostrarErro(erroEl, "Informe investimento inicial ou aporte mensal maior que zero.");
      return;
    }

    let saldo = inicial;
    const taxaDecimal = taxa / 100;
    for (let m = 1; m <= meses; m++) {
      saldo = saldo * (1 + taxaDecimal) + aporte;
    }

    const totalInvestido = inicial + aporte * meses;
    const rendimento = saldo - totalInvestido;

    document.getElementById("out-inv-saldo").textContent = formatarMoeda(saldo);
    document.getElementById("out-inv-total").textContent = formatarMoeda(totalInvestido);
    document.getElementById("out-inv-rendimento").textContent = formatarMoeda(rendimento);

    placeholder.classList.add("escondido");
    saida.classList.remove("escondido");
  });

  resetBtn.addEventListener("click", () => {
    esconderErro(erroEl);
    saida.classList.add("escondido");
    placeholder.classList.remove("escondido");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  iniciarDescontos();
  iniciarParcelas();
  iniciarInvestimentos();
});
// b) Calculadora de parcelas (sem juros)
function calcularValorParcela(valorTotal, quantidadeParcelas) {
  return valorTotal / quantidadeParcelas;
}

function executarCalculadoraParcelas() {
  const valorTotal = lerNumeroValido("Informe o valor total da compra (R$):", false);
  if (valorTotal === null) return;

  const qtdParcelas = lerNumeroValido("Informe a quantidade de parcelas:", false);
  if (qtdParcelas === null) return;

  if (!Number.isInteger(qtdParcelas) || qtdParcelas <= 0) {
    alert("Quantidade de parcelas inválida! Informe um número inteiro maior que zero.");
    return;
  }

  const valorParcela = calcularValorParcela(valorTotal, qtdParcelas);

  alert(
    "=== CALCULADORA DE PARCELAS (SEM JUROS) ===\n" +
      `Valor total da compra: ${formatarMoeda(valorTotal)}\n` +
      `Quantidade de parcelas: ${qtdParcelas}\n` +
      `Valor de cada parcela: ${formatarMoeda(valorParcela)}`
  );
}

// c) Simulador de investimentos (utiliza laço for)
function simularInvestimentoComFor(valorInicial, aporteMensal, taxaMensalPercentual, meses) {
  const taxaDecimal = taxaMensalPercentual / 100;
  let saldo = valorInicial;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo * (1 + taxaDecimal) + aporteMensal;
  }

  const totalInvestido = valorInicial + aporteMensal * meses;
  const rendimentoObtido = saldo - totalInvestido;

  return {
    saldoFinal: saldo,
    totalInvestido,
    rendimentoObtido
  };
}

function executarSimuladorInvestimentos() {
  const inicial = lerNumeroValido("Informe o valor inicial do investimento (R$):", true);
  if (inicial === null) return;

  const aporte = lerNumeroValido("Informe o valor do aporte mensal (R$):", true);
  if (aporte === null) return;

  const taxa = lerNumeroValido("Informe a taxa de rendimento mensal (%):", true);
  if (taxa === null) return;

  const meses = lerNumeroValido("Informe o período do investimento em meses:", false);
  if (meses === null) return;

  if (!Number.isInteger(meses) || meses <= 0) {
    alert("Período inválido! Informe um número inteiro de meses maior que zero.");
    return;
  }

  const resultado = simularInvestimentoComFor(inicial, aporte, taxa, meses);

  alert(
    "=== SIMULADOR DE INVESTIMENTOS ===\n" +
      `Saldo final: ${formatarMoeda(resultado.saldoFinal)}\n` +
      `Total investido: ${formatarMoeda(resultado.totalInvestido)}\n` +
      `Rendimento obtido: ${formatarMoeda(resultado.rendimentoObtido)}`
  );
}

// d) Divisor de despesas (utiliza laço do...while para acumular até informar 0)
function calcularDivisao(totalDespesas, quantidadePessoas) {
  return totalDespesas / quantidadePessoas;
}

function executarDivisorDespesas() {
  let totalDespesas = 0;
  let valorInformado = 0;

  do {
    const entrada = lerNumeroValido(
      "Informe o valor da despesa em R$ (ou digite 0 para encerrar):",
      true
    );

    if (entrada === null) {
      alert("Operação cancelada.");
      return;
    }

    valorInformado = entrada;
    if (valorInformado > 0) {
      totalDespesas += valorInformado;
    }
  } while (valorInformado !== 0);

  if (totalDespesas <= 0) {
    alert("Nenhuma despesa válida foi informada para dividir.");
    return;
  }

  const qtdPessoas = lerNumeroValido("Informe a quantidade de pessoas:", false);
  if (qtdPessoas === null) return;

  if (!Number.isInteger(qtdPessoas) || qtdPessoas <= 0) {
    alert("Quantidade de pessoas inválida! Deve ser um número inteiro maior que zero.");
    return;
  }

  const valorPorPessoa = calcularDivisao(totalDespesas, qtdPessoas);

  alert(
    "=== DIVISOR DE DESPESAS ===\n" +
      `Total acumulado: ${formatarMoeda(totalDespesas)}\n` +
      `Quantidade de pessoas: ${qtdPessoas}\n` +
      `Valor por pessoa: ${formatarMoeda(valorPorPessoa)}`
  );
}

function abrirMenuEntrega1() {
  const escolha = prompt(
    "CENTRAL DE UTILIDADES (ENTREGA 1)\n" +
      "1 - Calculadora de Descontos\n" +
      "2 - Calculadora de Parcelas\n" +
      "3 - Simulador de Investimentos\n" +
      "4 - Divisor de Despesas\n" +
      "0 - Sair"
  );

  switch (escolha) {
    case "1":
      executarCalculadoraDescontos();
      break;
    case "2":
      executarCalculadoraParcelas();
      break;
    case "3":
      executarSimuladorInvestimentos();
      break;
    case "4":
      executarDivisorDespesas();
      break;
    case "0":
    case null:
      alert("A encerrar...");
      break;
    default:
      alert("Opção inválida! Escolha um número de 0 a 4.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const botao = document.getElementById("btn-iniciar-e1");
  if (botao) {
    botao.addEventListener("click", abrirMenuEntrega1);
  }
});
