// ===========================
// SLIDER
// ===========================

const imagens = [
    "https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/994523/pexels-photo-994523.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=1200"
];

let indice = 0;
const banner = document.getElementById("banner");

if(banner){
    setInterval(() => {
        indice++;
        if(indice >= imagens.length){
            indice = 0;
        }
        banner.src = imagens[indice];
    }, 4000);
}

// ===========================
// CONTADOR DO CARRINHO (redundante, mas mantido)
// ===========================

function atualizarContador(){
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    const contador = document.getElementById("contador");
    if(contador){
        contador.innerHTML = carrinho.length;
    }
}

atualizarContador();

// ===========================
// MODAL DE SAÍDA
// ===========================

let modalAberto = false;

document.addEventListener("mouseout",(e)=>{
    if(e.clientY <= 0 && !modalAberto){
        const modal = document.getElementById("modal");
        if(modal){
            modal.style.display = "flex";
            modalAberto = true;
        }
    }
});

function fecharModal(){
    const modal = document.getElementById("modal");
    if(modal){
        modal.style.display = "none";
    }
}

// ===========================
// CHATBOT
// ===========================

const chat = document.getElementById("chatbot");
if(chat){
    chat.addEventListener("click",()=>{
        alert(`Olá!\n\nBem-vindo à UrbanStyle.\n\nComo podemos ajudar?\n\n• Produtos\n• Carrinho\n• Pagamento\n• Entrega`);
    });
}