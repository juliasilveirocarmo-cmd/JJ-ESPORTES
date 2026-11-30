const produtos = [
    {nome:"Bola de vôlei",cat:"Vôlei",preco:129.90},
    {nome:"Joelheira de vôlei",cat:"Vôlei",preco:59.90},
    {nome:"Tênis de vôlei",cat:"Vôlei",preco:289.90},
    {nome:"Manguito esportivo",cat:"Vôlei",preco:39.90},
    {nome:"Rede de vôlei",cat:"Vôlei",preco:249.90},
  
    {nome:"Bola de vôlei de praia",cat:"Vôlei de praia",preco:149.90},
    {nome:"Óculos esportivos",cat:"Vôlei de praia",preco:49.90},
    {nome:"Boné esportivo",cat:"Vôlei de praia",preco:59.90},
    {nome:"Bolsa esportiva",cat:"Vôlei de praia",preco:119.90},
    {nome:"Toalha esportiva",cat:"Vôlei de praia",preco:39.90},
  
    {nome:"Bola de basquete",cat:"Basquete",preco:119.90},
    {nome:"Tênis de basquete",cat:"Basquete",preco:329.90},
    {nome:"Munhequeira",cat:"Basquete",preco:29.90},
    {nome:"Bomba para bola",cat:"Basquete",preco:34.90},
    {nome:"Tabela de basquete",cat:"Basquete",preco:399.90},
  
    {nome:"Bola de futebol",cat:"Futebol",preco:119.90},
    {nome:"Chuteira",cat:"Futebol",preco:259.90},
    {nome:"Caneleira",cat:"Futebol",preco:39.90},
    {nome:"Luva de goleiro",cat:"Futebol",preco:99.90},
    {nome:"Meião esportivo",cat:"Futebol",preco:34.90},
  
    {nome:"Halteres",cat:"Academia",preco:89.90},
    {nome:"Colchonete",cat:"Academia",preco:69.90},
    {nome:"Elástico de resistência",cat:"Academia",preco:39.90},
    {nome:"Corda de pular",cat:"Academia",preco:29.90},
    {nome:"Luvas de treino",cat:"Academia",preco:49.90},
  
    {nome:"Tênis de corrida",cat:"Corrida",preco:249.90},
    {nome:"Garrafa esportiva",cat:"Corrida",preco:39.90},
    {nome:"Boné de corrida",cat:"Corrida",preco:54.90},
    {nome:"Cinto de hidratação",cat:"Corrida",preco:89.90},
    {nome:"Meias de corrida",cat:"Corrida",preco:29.90},
  
    {nome:"Óculos de natação",cat:"Natação",preco:49.90},
    {nome:"Touca de natação",cat:"Natação",preco:24.90},
    {nome:"Prancha de natação",cat:"Natação",preco:59.90},
    {nome:"Nadadeiras",cat:"Natação",preco:89.90},
    {nome:"Maiô esportivo",cat:"Natação",preco:119.90},
  
    {nome:"Capacete de ciclismo",cat:"Ciclismo",preco:159.90},
    {nome:"Luva de ciclismo",cat:"Ciclismo",preco:49.90},
    {nome:"Garrafa para bicicleta",cat:"Ciclismo",preco:34.90},
    {nome:"Bomba de bicicleta",cat:"Ciclismo",preco:69.90},
    {nome:"Luz para bicicleta",cat:"Ciclismo",preco:44.90},
  
    {nome:"Bola de handebol",cat:"Handebol",preco:109.90},
    {nome:"Joelheira de handebol",cat:"Handebol",preco:54.90},
    {nome:"Tênis de handebol",cat:"Handebol",preco:279.90},
    {nome:"Resina para handebol",cat:"Handebol",preco:39.90},
    {nome:"Bolsa para bola",cat:"Handebol",preco:69.90},
  
    {nome:"Raquete de tênis de mesa",cat:"Tênis de mesa",preco:79.90},
    {nome:"Bolinhas de tênis de mesa",cat:"Tênis de mesa",preco:24.90},
    {nome:"Rede de tênis de mesa",cat:"Tênis de mesa",preco:39.90},
    {nome:"Mesa de tênis de mesa",cat:"Tênis de mesa",preco:899.90},
    {nome:"Capa para raquete",cat:"Tênis de mesa",preco:34.90}
  ];
  
  const textos = {
    pt: {
      tagline:"Sua paixão pelo esporte começa aqui!",
      welcomeTitle:"SEJA BEM-VINDO(A) À JJ ESPORTES!",
      welcomeText:"O esporte nos conecta. Encontre aqui o que você precisa para ir mais longe!",
      aboutTitle:"Sobre a JJ ESPORTES",
      aboutText:"A JJ ESPORTES nasceu para aproximar pessoas do esporte, oferecendo produtos para diferentes modalidades. Nosso objetivo é incentivar o movimento, a saúde, a inclusão e a paixão por praticar esportes.",
      accessTitle:"Acessibilidade e inclusão",
      accessText:"Nosso site oferece navegação pelo teclado, leitura por voz, ajustes de fonte, contraste e modo confortável.",
      welcomeEnd:"Equipamentos, qualidade e paixão pelo esporte!",
      enterStore:"ENTRAR NA LOJA",
      heroTitle:"ENCONTRE SEU ESPORTE!",
      heroText:"Os melhores equipamentos para acompanhar sua jornada.",
      accessTools:"Ferramentas de acessibilidade",
      search:"🔎 Pesquise um produto...",
      categories:"Modalidades esportivas",
      products:"Nossos 50 produtos",
      cart:"Meu carrinho",
      empty:"Seu carrinho está vazio.",
      total:"Total:",
      checkout:"Finalizar pedido pelo WhatsApp",
      clear:"Limpar carrinho",
      add:"Adicionar ao carrinho",
      remove:"Remover",
      noResults:"Nenhum produto encontrado.",
      footer:"Esporte, inclusão e paixão!",
      all:"Todos",
      low:"Menor preço",
      high:"Maior preço",
      name:"Nome"
    },
  
    en: {
      tagline:"Your passion for sports starts here!",
      welcomeTitle:"WELCOME TO JJ SPORTS!",
      welcomeText:"Sports bring us together. Find what you need to go further!",
      aboutTitle:"About JJ SPORTS",
      aboutText:"JJ SPORTS brings people closer to sports with products for different activities. Our goal is to encourage movement, health and inclusion.",
      accessTitle:"Accessibility and inclusion",
      accessText:"Our site offers keyboard navigation, voice reading, text size adjustments and contrast.",
      welcomeEnd:"Equipment, quality and passion for sports!",
      enterStore:"ENTER STORE",
      heroTitle:"FIND YOUR SPORT!",
      heroText:"The best equipment for your journey.",
      accessTools:"Accessibility tools",
      search:"🔎 Search for a product...",
      categories:"Sports categories",
      products:"Our 50 products",
      cart:"My cart",
      empty:"Your cart is empty.",
      total:"Total:",
      checkout:"Checkout via WhatsApp",
      clear:"Clear cart",
      add:"Add to cart",
      remove:"Remove",
      noResults:"No products found.",
      footer:"Sports, inclusion and passion!",
      all:"All",
      low:"Lowest price",
      high:"Highest price",
      name:"Name"
    },
  
    es: {
      tagline:"¡Tu pasión por el deporte comienza aquí!",
      welcomeTitle:"¡BIENVENIDO(A) A JJ DEPORTES!",
      welcomeText:"El deporte nos conecta. ¡Encuentra lo que necesitas para llegar más lejos!",
      aboutTitle:"Sobre JJ DEPORTES",
      aboutText:"JJ DEPORTES acerca a las personas al deporte y ofrece productos para diferentes modalidades.",
      accessTitle:"Accesibilidad e inclusión",
      accessText:"Nuestro sitio ofrece navegación con teclado, lectura por voz y ajustes de texto.",
      welcomeEnd:"¡Equipamiento, calidad y pasión por el deporte!",
      enterStore:"ENTRAR A LA TIENDA",
      heroTitle:"¡ENCUENTRA TU DEPORTE!",
      heroText:"Los mejores equipos para acompañar tu camino.",
      accessTools:"Herramientas de accesibilidad",
      search:"🔎 Buscar un producto...",
      categories:"Modalidades deportivas",
      products:"Nuestros 50 productos",
      cart:"Mi carrito",
      empty:"Tu carrito está vacío.",
      total:"Total:",
      checkout:"Finalizar pedido por WhatsApp",
      clear:"Vaciar carrito",
      add:"Añadir al carrito",
      remove:"Quitar",
      noResults:"No se encontraron productos.",
      footer:"¡Deporte, inclusión y pasión!",
      all:"Todos",
      low:"Precio más bajo",
      high:"Precio más alto",
      name:"Nombre"
    }
  };
  
  let idiomaAtual = "pt";
  let categoriaAtual = "Todos";
  let carrinho = [];
  let tamanhoFonte = 16;
  
  const $ = id => document.getElementById(id);
  
  function mudarIdioma(id) {
    idiomaAtual = id;
    const t = textos[id];
  
    document.documentElement.lang =
      id === "en" ? "en" : id === "es" ? "es" : "pt-BR";
  
    const traducoes = {
      tagline:"tagline",
      welcomeTitle:"welcomeTitle",
      welcomeText:"welcomeText",
      aboutTitle:"aboutTitle",
      aboutText:"aboutText",
      accessTitle:"accessTitle",
      accessText:"accessText",
      welcomeEnd:"welcomeEnd",
      enterStore:"enterStore",
      heroTitle:"heroTitle",
      heroText:"heroText",
      accessTools:"accessTools",
      categoriesTitle:"categories",
      productsTitle:"products",
      myCart:"cart",
      total:"total",
      checkout:"checkout",
      clearCart:"clear",
      footerText:"footer"
    };
  
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const chave = traducoes[el.dataset.i18n];
      if (chave && t[chave]) el.textContent = t[chave];
    });
  
    $("pesquisa").placeholder = t.search;
    $("idioma").value = id;
  
    mostrarProdutos();
    atualizarCarrinho();
  }
  
  function entrar() {
    $("welcome").hidden = true;
    $("conteudo").hidden = false;
    $("pesquisa").focus();
    window.scrollTo(0, 0);
  }
  
  function filtrar(cat, botao) {
    categoriaAtual = cat;
  
    document.querySelectorAll(".categories button").forEach(b => {
      b.classList.toggle("active", b === botao);
    });
  
    mostrarProdutos();
  }
  
  function mostrarProdutos() {
    const busca = $("pesquisa").value.toLowerCase();
    const ordem = $("ordem").value;
  
    let lista = produtos.map((p, i) => ({
      ...p,
      index: i
    })).filter(p =>
      (categoriaAtual === "Todos" || p.cat === categoriaAtual) &&
      p.nome.toLowerCase().includes(busca)
    );
  
    if (ordem === "menor") lista.sort((a,b) => a.preco-b.preco);
    if (ordem === "maior") lista.sort((a,b) => b.preco-a.preco);
    if (ordem === "nome") lista.sort((a,b) => a.nome.localeCompare(b.nome));
  
    $("produtos").innerHTML = "";
    $("semResultados").hidden = lista.length > 0;
  
    const imagens = {
      "Vôlei":"abertura-equipe.jpg",
      "Vôlei de praia":"abertura-equipe.jpg",
      "Basquete":"abertura-esportes.jpg",
      "Futebol":"abertura-esportes.jpg",
      "Academia":"abertura-esportes.jpg",
      "Corrida":"abertura-esportes.jpg",
      "Natação":"abertura-esportes.jpg",
      "Ciclismo":"abertura-esportes.jpg",
      "Handebol":"abertura-equipe.jpg",
      "Tênis de mesa":"abertura-esportes.jpg"
    };
  
    lista.forEach(p => {
      const article = document.createElement("article");
      article.className = "product";
  
      const img = document.createElement("img");
      img.src = "images/" + imagens[p.cat];
      img.alt = "Imagem ilustrativa: " + p.nome;
      img.loading = "lazy";
  
      const h = document.createElement("h3");
      h.textContent = p.nome;
  
      const cat = document.createElement("p");
      cat.className = "cat";
      cat.textContent = p.cat;
  
      const price = document.createElement("div");
      price.className = "price";
      price.textContent = "R$ " + p.preco.toFixed(2).replace(".", ",");
  
      const btn = document.createElement("button");
      btn.className = "btn";
      btn.textContent = textos[idiomaAtual].add;
      btn.addEventListener("click", () => adicionar(p.index));
  
      article.append(img, h, cat, price, btn);
      $("produtos").append(article);
    });
  }
  
  function adicionar(i) {
    const p = produtos[i];
    const item = carrinho.find(x => x.nome === p.nome);
  
    if (item) {
      item.qtd++;
    } else {
      carrinho.push({...p, qtd:1});
    }
  
    atualizarCarrinho();
  }
  
  function atualizarCarrinho() {
    const area = $("itensCarrinho");
    const t = textos[idiomaAtual];
  
    area.innerHTML = "";
  
    let total = 0;
    let qtd = 0;
  
    if (!carrinho.length) {
      area.textContent = t.empty;
    }
  
    carrinho.forEach((p, i) => {
      total += p.preco * p.qtd;
      qtd += p.qtd;
  
      const row = document.createElement("div");
      row.className = "cart-item";
  
      const label = document.createElement("span");
      label.textContent = `${p.nome} — ${p.qtd} unidade(s)`;
  
      const side = document.createElement("span");
      side.textContent =
        "R$ " + (p.preco * p.qtd).toFixed(2).replace(".", ",") + " ";
  
      const remove = document.createElement("button");
      remove.textContent = t.remove;
      remove.setAttribute("aria-label", t.remove + " " + p.nome);
  
      remove.addEventListener("click", () => {
        carrinho.splice(i, 1);
        atualizarCarrinho();
      });
  
      side.append(remove);
      row.append(label, side);
      area.append(row);
    });
  
    $("total").textContent = total.toFixed(2).replace(".", ",");
    $("quantidade").textContent = qtd;
  }
  
  function limparCarrinho() {
    carrinho = [];
    atualizarCarrinho();
  }
  
  function finalizar() {
    if (!carrinho.length) {
      alert(textos[idiomaAtual].empty);
      return;
    }
  
    let msg = "Olá! Gostaria de fazer este pedido:\n";
  
    carrinho.forEach(p => {
      msg += `- ${p.nome} (${p.qtd}x)\n`;
    });
  
    const total = carrinho.reduce(
      (s, p) => s + p.preco * p.qtd, 0
    );
  
    msg += "Total: R$ " + total.toFixed(2);
  
    window.open(
      "https://wa.me/554499881404?text=" + encodeURIComponent(msg),
      "_blank"
    );
  }
  
  /* LEITOR DE VOZ */
  function lerPagina() {
    if (!("speechSynthesis" in window)) {
      $("statusAcessibilidade").textContent =
        "Leitura por voz indisponível neste navegador.";
      return;
    }
  
    pararLeitura();
  
    const fala = new SpeechSynthesisUtterance(
      document.querySelector("main").innerText
    );
  
    fala.lang = document.documentElement.lang;
    speechSynthesis.speak(fala);
  }
  
  function pararLeitura() {
    if ("speechSynthesis" in window) {
      speechSynthesis.cancel();
    }
  }
  
  /* TAMANHO DA FONTE */
  function alterarFonte(valor) {
    tamanhoFonte = Math.max(
      12,
      Math.min(28, tamanhoFonte + valor)
    );
  
    document.documentElement.style.fontSize =
      tamanhoFonte + "px";
  }
  
  /* CONTRASTE, CONFORTO E MOVIMENTO */
  function alternarClasse(classe, botao) {
    document.body.classList.toggle(classe);
  
    botao.setAttribute(
      "aria-pressed",
      document.body.classList.contains(classe)
    );
  
    $("statusAcessibilidade").textContent =
      "Configuração de acessibilidade atualizada.";
  }
  
  /* RESTAURAR CONFIGURAÇÕES */
  function restaurar() {
    document.body.classList.remove(
      "high-contrast",
      "comfort",
      "reduce-motion"
    );
  
    document.querySelectorAll(".tool[aria-pressed]").forEach(b => {
      b.setAttribute("aria-pressed", "false");
    });
  
    tamanhoFonte = 16;
    document.documentElement.style.fontSize = "";
  
    $("statusAcessibilidade").textContent =
      "Configurações restauradas.";
  }
  
  /* EVENTOS */
  $("idioma").addEventListener("change", e => {
    mudarIdioma(e.target.value);
  });
  
  $("entrarBtn").addEventListener("click", entrar);
  
  $("pesquisa").addEventListener("input", mostrarProdutos);
  $("ordem").addEventListener("change", mostrarProdutos);
  
  document.querySelectorAll(".categories button").forEach(b => {
    b.addEventListener("click", () => filtrar(b.dataset.cat, b));
  });
  
  $("lerBtn").addEventListener("click", lerPagina);
  $("pararBtn").addEventListener("click", pararLeitura);
  
  $("aumentarBtn").addEventListener("click", () => alterarFonte(1));
  $("diminuirBtn").addEventListener("click", () => alterarFonte(-1));
  
  $("contrasteBtn").addEventListener("click", e =>
    alternarClasse("high-contrast", e.currentTarget)
  );
  
  $("confortoBtn").addEventListener("click", e =>
    alternarClasse("comfort", e.currentTarget)
  );
  
  $("movimentoBtn").addEventListener("click", e =>
    alternarClasse("reduce-motion", e.currentTarget)
  );
  
  $("restaurarBtn").addEventListener("click", restaurar);
  $("limparBtn").addEventListener("click", limparCarrinho);
  $("finalizarBtn").addEventListener("click", finalizar);
  
  /* ATALHOS DO TECLADO */
  document.addEventListener("keydown", e => {
    if (!e.altKey) return;
  
    const k = e.key.toLowerCase();
  
    if (k === "l") {
      e.preventDefault();
      lerPagina();
    }
  
    if (k === "p") {
      e.preventDefault();
      pararLeitura();
    }
  
    if (k === "c") {
      e.preventDefault();
      alternarClasse("high-contrast", $("contrasteBtn"));
    }
  
    if (k === "arrowup") {
      e.preventDefault();
      alterarFonte(1);
    }
  
    if (k === "arrowdown") {
      e.preventDefault();
      alterarFonte(-1);
    }
  
    if (k === "m") {
      e.preventDefault();
      alternarClasse("comfort", $("confortoBtn"));
    }
  
    if (k === "r") {
      e.preventDefault();
      alternarClasse("reduce-motion", $("movimentoBtn"));
    }
  
    if (k === "0") {
      e.preventDefault();
      restaurar();
    }
  });
  
  /* INICIAR SITE */
  mudarIdioma("pt");
  mostrarProdutos();
  atualizarCarrinho();

  // ATALHOS DE ACESSIBILIDADE
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    window.speechSynthesis.cancel();
  }

  if (event.altKey && event.shiftKey) {
    const tecla = event.key.toLowerCase();

    if (tecla === "l") {
      lerPagina();
    }

    if (tecla === "+") {
      alterarFonte(1);
    }

    if (tecla === "-") {
      alterarFonte(-1);
    }

    if (tecla === "c") {
      alternarContraste();
    }

    if (tecla === "r") {
      restaurarAcessibilidade();
    }
  }
});
  