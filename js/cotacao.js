// ==========================
// CONVERSÃO USD → BRL
// ==========================

let cotacaoAtual = 5.65; // valor padrão

async function atualizarCotacao() {
    try {
        const resposta = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL");
        const dados = await resposta.json();
        cotacaoAtual = parseFloat(dados.USDBRL.bid);
        console.log("Cotação atualizada: R$ " + cotacaoAtual);
    } catch (erro) {
        console.log("Erro ao buscar cotação. Usando valor padrão.");
    }
}

function converterParaReal(valorUSD) {
    const valorBRL = valorUSD * cotacaoAtual;
    return valorBRL.toFixed(2).replace(".", ",");
}

// Atualiza cotação ao carregar
document.addEventListener("DOMContentLoaded", atualizarCotacao);