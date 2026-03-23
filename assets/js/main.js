// Lista de produtos (cardápio)
const produtos = [
  {
    nome: "Pastel de Carne Especial",
    desc: "Carne moída acebolada, azeitona e tempero da casa.",
    preco: "12,90",
    img: "https://images.pexels.com/photos/4056459/pexels-photo-4056459.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    nome: "Pastel de Queijo com Catupiry",
    desc: "Mussarela derretida e catupiry cremoso.",
    preco: "10,90",
    img: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    nome: "Frango com Catupiry",
    desc: "Frango desfiado, catupiry e milho.",
    preco: "11,90",
    img: "https://images.pexels.com/photos/4057755/pexels-photo-4057755.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    nome: "Calabresa Acebolada",
    desc: "Calabresa fatiada, cebola e queijo derretido.",
    preco: "11,90",
    img: "https://images.pexels.com/photos/4586995/pexels-photo-4586995.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    nome: "Pastel de Pizza",
    desc: "Molho especial, pepperoni, queijo e orégano.",
    preco: "12,90",
    img: "https://images.pexels.com/photos/4109993/pexels-photo-4109993.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    nome: "Pastel Doce de Chocolate",
    desc: "Chocolate ao leite com banana e canela.",
    preco: "9,90",
    img: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600"
  }
];

// Função para gerar mensagem codificada para WhatsApp
function gerarMensagem(produtoNome) {
  let texto = `Olá! Gostaria de pedir o *${produtoNome}* do cardápio do ${CONFIG.nome}.`;
  return encodeURIComponent(texto);
}

// Função para abrir WhatsApp com produto específico
function pedirWhatsApp(produtoNome) {
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${gerarMensagem(produtoNome)}`;
  window.open(url, "_blank");
}

// Renderização do cardápio
function renderProdutos() {
  const container = document.querySelector(".cardapio-grid");
  if (!container) return;
  container.innerHTML = "";

  produtos.forEach(prod => {
    const card = document.createElement("div");
    card.className = "card-item";

    card.innerHTML = `
      <div class="card-image" style="background-image: url('${prod.img}');"></div>
      <div class="card-content">
        <h3>${prod.nome}</h3>
        <p>${prod.desc}</p>
        <div class="card-footer">
          <span class="price">R$ ${prod.preco}</span>
          <button class="order-btn" data-produto="${prod.nome}">
            <i class="fab fa-whatsapp"></i> Pedir
          </button>
        </div>
      </div>
    `;

    const btn = card.querySelector(".order-btn");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const produtoNome = btn.getAttribute("data-produto");
      pedirWhatsApp(produtoNome);
    });

    container.appendChild(card);
  });
}

// Efeito reveal ao rolar a página
function initRevealOnScroll() {
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
  revealElements.forEach(el => observer.observe(el));
}

// Scroll suave para links internos
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === "#" || targetId === "") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Configuração do botão WhatsApp fixo
function setupWhatsappFixed() {
  const whatsBtn = document.getElementById('whatsappFixedBtn');
  if (whatsBtn) {
    const mensagem = encodeURIComponent(`Olá! Gostaria de fazer um pedido no ${CONFIG.nome}.`);
    whatsBtn.href = `https://wa.me/${CONFIG.whatsapp}?text=${mensagem}`;
  }
}

// Inicialização quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", () => {
  renderProdutos();
  initRevealOnScroll();
  initSmoothScroll();
  setupWhatsappFixed();
});