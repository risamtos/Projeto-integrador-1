"use strict";

const PERCENTUAL_CEM = 100;

// a) Calculadora de descontos
function calcularPrecoFinal(precoOriginal, percentualDesconto) {
  const valorDesconto = precoOriginal * (percentualDesconto / PERCENTUAL_CEM);
  return precoOriginal - valorDesconto;
}

function calculadoraDescontos() {
  const preco = Number(prompt("Informe o preço original do produto (R$):"));
  const desconto = Number(prompt("Informe o percentual de desconto (%):"));

  if (Number.isNaN(preco) || preco <= 0) {
    alert("Erro: informe um preço original válido maior que zero.");
    return;
  }

  if (Number.isNaN(desconto) || desconto < 0 || desconto > PERCENTUAL_CEM) {
    alert("Erro: informe um percentual de desconto entre 0 e 100.");
    return;
  }

  const precoFinal = calcularPrecoFinal(preco, desconto);
  const valorEconomizado = preco - precoFinal;

  alert(
    "=== CALCULADORA DE DESCONTOS ===\n" +
    "Preço original: R$ " + preco.toFixed(2) + "\n" +
    "Percentual de desconto: " + desconto.toFixed(2) + "%\n" +
    "Valor economizado: R$ " + valorEconomizado.toFixed(2) + "\n" +
    "Preço final: R$ " + precoFinal.toFixed(2)
  );
}

// b) Calculadora de parcelas (sem juros)
function calcularValorParcela(valorTotal, quantidadeParcelas) {
  return valorTotal / quantidadeParcelas;
}

function calculadoraParcelas() {
  const valorTotal = Number(prompt("Informe o valor total da compra (R$):"));
  const qtdParcelas = Number(prompt("Informe a quantidade de parcelas:"));

  if (Number.isNaN(valorTotal) || valorTotal <= 0) {
    alert("Erro: informe um valor total de compra válido maior que zero.");
    return;
  }

  if (!Number.isInteger(qtdParcelas) || qtdParcelas <= 0) {
    alert("Erro: quantidade de parcelas inválida. Informe um número inteiro maior que zero.");
    return;
  }

  const valorParcela = calcularValorParcela(valorTotal, qtdParcelas);

  alert(
    "=== CALCULADORA DE PARCELAS (SEM JUROS) ===\n" +
    "Valor total da compra: R$ " + valorTotal.toFixed(2) + "\n" +
    "Quantidade de parcelas: " + qtdParcelas + "\n" +
    "Valor de cada parcela: R$ " + valorParcela.toFixed(2)
  );
}

// c) Simulador de investimentos (utilizando laço for)
function calcularSaldoFinalInvestimento(valorInicial, aporteMensal, taxaMensalPct, meses) {
  let saldo = valorInicial;
  const taxaDecimal = taxaMensalPct / PERCENTUAL_CEM;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo * (1 + taxaDecimal) + aporteMensal;
  }

  return saldo;
}

function simuladorInvestimentos() {
  const valorInicial = Number(prompt("Informe o investimento inicial (R$):"));
  const aporteMensal = Number(prompt("Informe o valor do aporte mensal (R$):"));
  const taxaMensal = Number(prompt("Informe a taxa de rendimento mensal (%):"));
  const periodoMeses = Number(prompt("Informe o período do investimento (em meses):"));

  if (Number.isNaN(valorInicial) || valorInicial < 0) {
    alert("Erro: informe um investimento inicial válido (0 ou maior).");
    return;
  }
  if (Number.isNaN(aporteMensal) || aporteMensal < 0) {
    alert("Erro: informe um aporte mensal válido (0 ou maior).");
    return;
  }
  if (Number.isNaN(taxaMensal) || taxaMensal < 0) {
    alert("Erro: informe uma taxa de rendimento mensal válida (0 ou maior).");
    return;
  }
  if (!Number.isInteger(periodoMeses) || periodoMeses <= 0) {
    alert("Erro: informe um período em meses válido (inteiro maior que zero).");
    return;
  }

  const saldoFinal = calcularSaldoFinalInvestimento(
    valorInicial,
    aporteMensal,
    taxaMensal,
    periodoMeses
  );
  const totalInvestido = valorInicial + aporteMensal * periodoMeses;
  const rendimentoObtido = saldoFinal - totalInvestido;

  alert(
    "=== SIMULADOR DE INVESTIMENTOS ===\n" +
    "Saldo final: R$ " + saldoFinal.toFixed(2) + "\n" +
    "Total investido: R$ " + totalInvestido.toFixed(2) + "\n" +
    "Rendimento obtido: R$ " + rendimentoObtido.toFixed(2)
  );
}

// d) Divisor de despesas (utilizando laço do...while, encerrando com 0)
function calcularValorPorPessoa(totalDespesas, qtdPessoas) {
  return totalDespesas / qtdPessoas;
}

function divisorDespesas() {
  let totalDespesas = 0;
  let valorDespesa = 0;

  do {
    valorDespesa = Number(
      prompt("Informe o valor da despesa (R$) ou digite 0 para encerrar:\nTotal atual: R$ " + totalDespesas.toFixed(2))
    );

    if (Number.isNaN(valorDespesa) || valorDespesa < 0) {
      alert("Valor inválido! Digite um número positivo ou 0 para encerrar.");
      valorDespesa = -1; // mantém o laço ativo
    } else if (valorDespesa > 0) {
      totalDespesas += valorDespesa;
    }
  } while (valorDespesa !== 0);

  if (totalDespesas <= 0) {
    alert("Nenhuma despesa válida foi informada.");
    return;
  }

  const qtdPessoas = Number(prompt("Informe a quantidade de pessoas para dividir a conta:"));

  if (!Number.isInteger(qtdPessoas) || qtdPessoas <= 0) {
    alert("Erro: a quantidade de pessoas deve ser um número inteiro maior que zero.");
    return;
  }

  const valorPorPessoa = calcularValorPorPessoa(totalDespesas, qtdPessoas);

  alert(
    "=== DIVISOR DE DESPESAS ===\n" +
    "Total das despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
    "Quantidade de pessoas: " + qtdPessoas + "\n" +
    "Valor por pessoa: R$ " + valorPorPessoa.toFixed(2)
  );
}

// Seleção da ferramenta via switch
function executarFerramenta(opcao) {
  switch (opcao) {
    case 1:
      calculadoraDescontos();
      break;
    case 2:
      calculadoraParcelas();
      break;
    case 3:
      simuladorInvestimentos();
      break;
    case 4:
      divisorDespesas();
      break;
    default:
      alert("Opção inválida! Escolha um número de 1 a 4.");
  }
}

function menuPrincipal() {
  const escolha = Number(
    prompt(
      "CENTRAL DE UTILIDADES\n" +
      "1 - Calculadora de Descontos\n" +
      "2 - Calculadora de Parcelas\n" +
      "3 - Simulador de Investimentos\n" +
      "4 - Divisor de Despesas\n\n" +
      "Digite o número da ferramenta desejada:"
    )
  );
  executarFerramenta(escolha);
}