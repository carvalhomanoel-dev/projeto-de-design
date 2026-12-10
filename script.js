// Classe que representa cada medicamento do catálogo.
class Medicamento {
  constructor(nome, categoria, icone, apresentacao, principio, registro, preco, destaque, descricao, id) {
    this.nome = nome;
    this.categoria = categoria;
    this.icone = icone;
    this.apresentacao = apresentacao;
    this.principio = principio;
    this.registro = registro;
    this.preco = preco;
    this.destaque = destaque;
    this.descricao = descricao;
    this.id = id;
  }

  card() {
    const article = document.createElement("article");
    article.classList.add("product-card");
    article.innerHTML = `
      <div class="product-image">${this.icone}<small>Imagem ilustrativa</small></div>
      <div class="product-body">
        <span class="product-category">${this.categoria}</span>
        <h3>${this.nome}</h3>
        <p class="product-meta">${this.apresentacao}</p>
        <strong class="price">${formatarPreco(this.preco)}</strong>
        <div class="card-actions">
          <a class="btn btn-light" href="detalhes.html?id=${this.id}">Ver detalhes</a>
          <button class="btn" onclick="adicionarCesta(${this.id}, 1)">+ Cesta</button>
        </div>
      </div>`;
    return article;
  }

  detalhe() {
    return `
      <div class="detail-photo"><div class="detail-icon">${this.icone}</div><span>Imagem ilustrativa do produto</span></div>
      <div class="detail-info">
        <span class="product-category">${this.categoria}</span>
        <h1>${this.nome}</h1>
        <strong class="price detail-price">${formatarPreco(this.preco)}</strong>
        <p>${this.descricao}</p>
        <div class="detail-specs">
          <p><strong>Princípio ativo:</strong> ${this.principio}</p>
          <p><strong>Apresentação / Dosagem:</strong> ${this.apresentacao}</p>
          <p><strong>Registro ANVISA informado no protótipo:</strong> ${this.registro}</p>
        </div>
        <div class="buy-row">
          <label for="quantidade">Quantidade:</label>
          <input type="number" id="quantidade" min="1" max="20" value="1">
          <button class="btn" onclick="adicionarCesta(${this.id}, Number(document.getElementById('quantidade').value))">🛒 Adicionar à cesta</button>
        </div>
        <p class="notice">Protótipo acadêmico: as informações são demonstrativas e não substituem orientação de um profissional de saúde. Consulte a embalagem e a bula antes do uso.</p>
      </div>`;
  }
}

// Lista de medicamentos baseada nos produtos do projeto original FarmaVida.
const m1 = new Medicamento("Dipirona Monoidratada 500mg", "Analgésicos", "💊", "500mg • Caixa com 20 comprimidos", "Dipirona Monoidratada", "1.0235.0412.002-1", 12.90, true, "Analgésico e antitérmico apresentado no protótipo para alívio de dores e estados febris.", 1);
const m2 = new Medicamento("Paracetamol 750mg Genérico", "Analgésicos", "🩹", "750mg • Caixa com 20 comprimidos", "Paracetamol", "1.0583.0198.004-5", 15.50, true, "Produto apresentado no protótipo para redução da febre e alívio temporário de dores leves a moderadas.", 2);
const m3 = new Medicamento("Vitamina C 1g Efervescente", "Vitaminas", "🍊", "1g • Tubo com 10 comprimidos efervescentes", "Ácido Ascórbico", "1.0043.0981.001-8", 24.90, true, "Suplemento vitamínico com ação antioxidante, apresentado no protótipo com sabor laranja.", 3);
const m4 = new Medicamento("Antigripal Dia & Noite", "Antigripais", "🤧", "400mg + 4mg • Caixa com 20 cápsulas", "Paracetamol + Maleato de Clorfeniramina", "1.1213.0332.009-2", 21.80, true, "Produto apresentado no protótipo para sintomas de gripe e resfriado.", 4);
const m5 = new Medicamento("Complexo B Polivitamínico", "Vitaminas", "⚡", "60 comprimidos revestidos", "Vitaminas B1, B2, B3, B5, B6 e B12", "1.0497.1120.003-4", 34.00, false, "Produto apresentado no protótipo como auxiliar do metabolismo energético.", 5);
const m6 = new Medicamento("Sal de Frutas Efervescente", "Digestivos", "🫧", "5g • Envelope com 2 unidades", "Bicarbonato de Sódio + Ácido Cítrico", "1.0107.0155.002-9", 5.90, false, "Antiácido apresentado no protótipo para azia, má digestão e acidez estomacal.", 6);
const m7 = new Medicamento("Xarope Expectorante Adulto", "Antigripais", "🧴", "Frasco 120ml + Copo dosador", "Cloridrato de Ambroxol 30mg/5ml", "1.0367.0089.007-1", 28.50, false, "Xarope apresentado no protótipo para auxiliar a expectoração em casos de tosse produtiva.", 7);
const m8 = new Medicamento("Probiótico Intestinal 5 Bilhões", "Digestivos", "🧬", "Caixa com 10 cápsulas", "Lactobacillus acidophilus", "1.0912.0441.001-6", 42.90, false, "Produto apresentado no protótipo para contribuir com o equilíbrio da flora intestinal.", 8);

const lista = [m1, m2, m3, m4, m5, m6, m7, m8];

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function mostrarDestaques() {
  const area = document.getElementById("featured-list");
  if (!area) return;
  lista.filter(item => item.destaque).forEach(item => area.append(item.card()));
}

function listarMedicamentos() {
  const area = document.getElementById("product-list");
  if (!area) return;
  const termo = document.getElementById("busca-nome").value.toLowerCase().trim();
  const categoria = document.getElementById("categoria-filtro").value;
  const ordem = document.getElementById("ordem-filtro").value;
  let encontrados = lista.filter(item =>
    (categoria === "Todos" || item.categoria === categoria) &&
    (item.nome.toLowerCase().includes(termo) || item.principio.toLowerCase().includes(termo))
  );
  if (ordem === "menor") encontrados.sort((a, b) => a.preco - b.preco);
  if (ordem === "maior") encontrados.sort((a, b) => b.preco - a.preco);
  if (ordem === "nome") encontrados.sort((a, b) => a.nome.localeCompare(b.nome));
  area.innerHTML = "";
  if (encontrados.length === 0) {
    area.innerHTML = "<p class='empty-message'>Nenhum medicamento encontrado.</p>";
    return;
  }
  encontrados.forEach(item => area.append(item.card()));
}

// Carrinho compartilhado entre as páginas por meio do armazenamento local do navegador.
function obterCesta() {
  return JSON.parse(localStorage.getItem("farmavida-cesta") || "[]");
}
function salvarCesta(cesta) {
  localStorage.setItem("farmavida-cesta", JSON.stringify(cesta));
  atualizarCesta();
}
function adicionarCesta(id, quantidade) {
  if (!Number.isFinite(quantidade) || quantidade < 1) {
    alert("Informe uma quantidade válida.");
    return;
  }
  const produto = lista.find(item => item.id === id);
  const cesta = obterCesta();
  const existente = cesta.find(item => item.id === id);
  if (existente) existente.quantidade += quantidade;
  else cesta.push({ id: produto.id, nome: produto.nome, preco: produto.preco, quantidade });
  salvarCesta(cesta);
  abrirCarrinho();
}
function removerCesta(id) {
  salvarCesta(obterCesta().filter(item => item.id !== id));
}
function atualizarCesta() {
  const cesta = obterCesta();
  const contador = cesta.reduce((soma, item) => soma + item.quantidade, 0);
  const total = cesta.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
  document.querySelectorAll("#cart-count").forEach(el => el.textContent = contador);
  const area = document.getElementById("cart-items");
  const totalArea = document.getElementById("cart-total");
  if (totalArea) totalArea.textContent = formatarPreco(total);
  if (area) {
    area.innerHTML = cesta.length ? "" : "<p class='empty-message'>Sua cesta está vazia.</p>";
    cesta.forEach(item => {
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `<div><strong>${item.nome}</strong><p>${item.quantidade} x ${formatarPreco(item.preco)}</p></div><button class="remove-button" onclick="removerCesta(${item.id})">Remover</button>`;
      area.append(div);
    });
  }
}
function abrirCarrinho() {
  atualizarCesta();
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("overlay").classList.add("open");
}
function fecharCarrinho() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("overlay").classList.remove("open");
}
function finalizarPedido() {
  const cesta = obterCesta();
  if (!cesta.length) {
    alert("Adicione pelo menos um produto à cesta.");
    return;
  }
  alert("Pedido simulado com sucesso! Este site é apenas um protótipo acadêmico.");
  salvarCesta([]);
  fecharCarrinho();
}

window.addEventListener("load", atualizarCesta);
