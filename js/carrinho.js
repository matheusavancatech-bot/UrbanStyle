// ==========================
// CARRINHO DE COMPRAS
// ==========================

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// ==========================
// ATUALIZAR CONTADOR
// ==========================

function atualizarContador() {
    const contador = document.getElementById("contador");
    if (contador) {
        contador.innerHTML = carrinho.length;
    }
}

// ==========================
// ADICIONAR PRODUTO
// ==========================

function adicionarCarrinho(nome, preco) {
    carrinho.push({
        nome: nome,
        preco: preco
    });

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    atualizarContador();
    alert(nome + " adicionado ao carrinho!");
}

// ==========================
// MOSTRAR CARRINHO
// ==========================

function carregarCarrinho() {
    const tabela = document.getElementById("listaCarrinho");
    if (!tabela) return;

    tabela.innerHTML = "";
    let total = 0;

    carrinho.forEach((produto, indice) => {
        total += produto.preco;

        tabela.innerHTML += `
        <tr>
            <td>${produto.nome}</td>
            <td>US$ ${produto.preco.toFixed(2)}</td>
            <td>
                <button onclick="removerProduto(${indice})">Remover</button>
            </td>
        </tr>`;
    });

    // Total em Dólar
    const totalUSD = document.getElementById("totalUSD");
    if (totalUSD) {
        totalUSD.innerHTML = "US$ " + total.toFixed(2);
    }

    // Total em Real
    const totalBRL = document.getElementById("totalBRL");
    if (totalBRL) {
        totalBRL.innerHTML = "R$ " + converterParaReal(total);
    }
}

// ==========================
// REMOVER PRODUTO
// ==========================

function removerProduto(indice) {
    carrinho.splice(indice, 1);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    atualizarContador();
    carregarCarrinho();
}

// ==========================
// LIMPAR CARRINHO
// ==========================

function limparCarrinho() {
    if (confirm("Deseja limpar o carrinho?")) {
        carrinho = [];
        localStorage.removeItem("carrinho");
        atualizarContador();
        carregarCarrinho();
    }
}

// ==========================
// INICIAR
// ==========================

document.addEventListener("DOMContentLoaded", () => {
    atualizarContador();
    carregarCarrinho();
});