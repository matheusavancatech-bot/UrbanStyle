// ==========================
// FIREBASE
// ==========================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

// ==========================
// CONFIGURAÇÃO
// ==========================

const firebaseConfig = {
    apiKey: "AIzaSyD0e2xM-_EMrMLygfVpYiqd-kPz1poW6LM",
    authDomain: "urbanstyle-2d52b.firebaseapp.com",
    projectId: "urbanstyle-2d52b",
    storageBucket: "urbanstyle-2d52b.firebasestorage.app",
    messagingSenderId: "587118679861",
    appId: "1:587118679861:web:d5bab44ead92f978d55e7c"
};

// ==========================
// INICIALIZAR
// ==========================

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ==========================
// FINALIZAR COMPRA
// ==========================

window.finalizarCompra = async function(){
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    if(nome == "" || email == ""){
        alert("Preencha nome e e-mail.");
        return;
    }

    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    if(carrinho.length == 0){
        alert("Carrinho vazio.");
        return;
    }

    let total = 0;
    carrinho.forEach(produto => total += produto.preco);

    try{
        await addDoc(collection(db,"pedidos"), {
            nome: nome,
            email: email,
            produtos: carrinho,
            totalUSD: total,
            data: serverTimestamp()
        });

        alert("Pedido salvo com sucesso!");
        localStorage.removeItem("carrinho");
        window.location.href = "index.html";
    } catch(erro){
        console.log(erro);
        alert("Erro ao salvar pedido.");
    }
}