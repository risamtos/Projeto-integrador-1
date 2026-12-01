"use strict";

const PERCENTUAL_CEM = 100;

// ============================================================================
// a) CALCULADORA DE DESCONTOS
// ============================================================================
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

// ============================================================================
// b) CALCULADORA DE PARCELAS (SEM JUROS)
// ============================================================================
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

// ============================================================================
// c) SIMULADOR DE INVESTIMENTOS
// ============================================================================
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

// ============================================================================
// d) DIVISOR DE DESPESAS (COM ARRAY DE OBJETOS { descricao, valor })
// ============================================================================
function criarDespesa(descricao, valor) {
  return {
    descricao: descricao.trim(),
    valor
  };
}

function somarDespesas(listaDespesas) {
  let total = 0;
  for (let i = 0; i < listaDespesas.length; i++) {
    total += listaDespesas[i].valor;
  }
  return total;
}

function calcularDivisao(totalDespesas, qtdPessoas) {
  return totalDespesas / qtdPessoas;
}

function formatarDetalhamentoDespesas(listaDespesas) {
  let texto = "";
  for (let i = 0; i < listaDespesas.length; i++) {
    const item = listaDespesas[i];
    texto += "- " + item.descricao + ": R$ " + item.valor.toFixed(2) + "\n";
  }
  return texto.trim();
}

function divisorDespesas() {
  const despesas = [];
  let continuar = true;

  do {
    const descricao = prompt("Informe a descrição da despesa (ex.: Almoço, Combustível):");

    if (descricao === null || descricao.trim() === "") {
      alert("Descrição inválida! Informe um texto para a despesa.");
    } else {
      const valor = Number(prompt("Informe o valor da despesa '" + descricao.trim() + "' (R$):"));

      if (Number.isNaN(valor) || valor <= 0) {
        alert("Valor inválido! Informe um valor maior que zero.");
      } else {
        despesas.push(criarDespesa(descricao, valor));
      }
    }

    const resposta = prompt("Deseja adicionar outra despesa? (s/n):");
    continuar = resposta !== null && resposta.trim().toLowerCase() === "s";
  } while (continuar);

  if (despesas.length === 0) {
    alert("Nenhuma despesa válida foi cadastrada.");
    return;
  }

  const qtdPessoas = Number(prompt("Informe a quantidade de pessoas que participarão da divisão:"));

  if (!Number.isInteger(qtdPessoas) || qtdPessoas <= 0) {
    alert("Erro: a quantidade de pessoas deve ser um número inteiro maior que zero.");
    return;
  }

  const totalDespesas = somarDespesas(despesas);
  const valorPorPessoa = calcularDivisao(totalDespesas, qtdPessoas);
  const detalhamento = formatarDetalhamentoDespesas(despesas);

  alert(
    "=== DIVISOR DE DESPESAS ===\n" +
    "Total das despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
    "Quantidade de pessoas: " + qtdPessoas + "\n" +
    "Valor por pessoa: R$ " + valorPorPessoa.toFixed(2) + "\n\n" +
    "Detalhamento das despesas:\n" +
    detalhamento
  );
}

// ============================================================================
// MENU E NAVEGAÇÃO
// ============================================================================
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
