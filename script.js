(() => {
  const productCatalog = [
  {
    "id": "g01",
    "name": "Jogo De Jarra 1100ml Diamond + 4 ou 6 Taças 340ml Diamond Suco Agua Transparente Luxo",
    "url": "https://s.shopee.com.br/1LgZ4EuNde?share_channel_code=1",
    "image": "assets/presentes/g01.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g02",
    "name": "Jogo De Assadeira Forma de Bolo Retangular  Com 3 Peças - Padrão Tabuleiro Forma Para Biscoito, Forma de Rocombole",
    "url": "https://s.shopee.com.br/3B8DFgymr5?share_channel_code=1",
    "image": "assets/presentes/g02.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g03",
    "name": "Kit 3 Formas com Fundo Removível Antiaderente com Fundo Removível para torta Bolo",
    "url": "https://s.shopee.com.br/7facbyymWE?share_channel_code=1",
    "image": "assets/presentes/g03.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g04",
    "name": "Frigideira 24cm/28cm Antiaderente De Alumínio Revestimento Cerâmico Premium Funda Cabo Madeira Não Gruda",
    "url": "https://s.shopee.com.br/80DMrx0kRU?share_channel_code=1",
    "image": "assets/presentes/g04.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g05",
    "name": "Kit Colcha Cobre Leito Bouti Casal Dupla Face com Viés",
    "url": "https://s.shopee.com.br/60SITY0HJ5?share_channel_code=1",
    "image": "assets/presentes/g05.webp",
    "category": "Cama, mesa e banho"
  },
  {
    "id": "g06",
    "name": "Conjunto Assadeira Marinex 1576 com Tampa Cinza 6 Peças",
    "url": "https://s.shopee.com.br/W7LvHC7nw?share_channel_code=1",
    "image": "assets/presentes/g06.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g07",
    "name": "KIT ESCORREDOR INOX ARROZ + MASSAS",
    "url": "https://s.shopee.com.br/7faccBKGOW?share_channel_code=1",
    "image": "assets/presentes/g07.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g08",
    "name": "Centrífuga De Salada Secador Verduras  Manual 4l",
    "url": "https://s.shopee.com.br/30on3izX1f?share_channel_code=1",
    "image": "assets/presentes/g08.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g09",
    "name": "Boleira de Vidro com Tampa Transparente Redonda para Bolos Tortas e Doces",
    "url": "https://s.shopee.com.br/80DT0wxQRH?share_channel_code=1",
    "image": "assets/presentes/g09.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g10",
    "name": "Kit Utensílios Ralador 4 Faces Amassador Batata Amassador Alho Descascador de Legumes em Aço Inox",
    "url": "https://s.shopee.com.br/5AtHdq5rDg?share_channel_code=1",
    "image": "assets/presentes/g10.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g11",
    "name": "Jogo 6 Canecas Café Chá Ryo Maresia 260ml Oxford Porcelanas",
    "url": "https://s.shopee.com.br/9V2Go9xw0Q?share_channel_code=1",
    "image": "assets/presentes/g11.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g12",
    "name": "Kit 2 Jarras De Vidro 1 Litro Com Tampa Suco Água Geladeira Transparente",
    "url": "https://s.shopee.com.br/7VHCQYm00C?share_channel_code=1",
    "image": "assets/presentes/g12.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g13",
    "name": "Jarra Vidro Canelada 1.4 Litros Tampa Inox Suco Chá Água Gelada Mesa  Presente Cozinha Luxo",
    "url": "https://s.shopee.com.br/5q8yRXDXB8?share_channel_code=1",
    "image": "assets/presentes/g13.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g14",
    "name": "Mixer 3 em 1 Elgin Turbo Chef 200W Preto Mixer de Mão com Triturador e Batedor 3 peças",
    "url": "https://s.shopee.com.br/2gBwfowQrY?share_channel_code=1",
    "image": "assets/presentes/g14.webp",
    "category": "Eletrodomésticos"
  },
  {
    "id": "g15",
    "name": "Jogo Toalha de Banho 4 Peças 100% Algodão Grossa Felpuda Super Macia Excelente Absorção New Premier Habitat",
    "url": "https://s.shopee.com.br/1BN8uT6b2D?share_channel_code=1",
    "image": "assets/presentes/g15.webp",
    "category": "Cama, mesa e banho"
  },
  {
    "id": "g16",
    "name": "Jogo De Toalha 4 Pçs Banho Rosto 100% Algodão Macia Felpuda Excelente Absorção Brisa Habitat",
    "url": "https://s.shopee.com.br/W7S7I3WXS?share_channel_code=1",
    "image": "assets/presentes/g16.webp",
    "category": "Cama, mesa e banho"
  },
  {
    "id": "g17",
    "name": "Jogo De Cama 600 Fios 100% Algodão Queen 3 Peças",
    "url": "https://meli.la/1bEtLfF",
    "image": "https://http2.mlstatic.com/D_NQ_NP_737683-MLB86468614747_062025-O-jogo-de-cama-600-fios-100-algodo-queen-3-pecas.webp",
    "category": "Cama, mesa e banho"
  },
  {
    "id": "g18",
    "name": "Jogo De Cama Lençol Casal 3pç C/ 2 Fronha 100% Algodão Malha",
    "url": "https://meli.la/2suqhtu",
    "image": "assets/presentes/g18.webp",
    "category": "Cama, mesa e banho"
  },
  {
    "id": "g19",
    "name": "Edredom Sherpa Coberdrom Casal Queen Cobertor Grande Grosso Cor Azul-marinho Desenho Do Tecido Liso LuckBaby",
    "url": "https://meli.la/18AAaMV",
    "image": "assets/presentes/g19.webp",
    "category": "Cama, mesa e banho"
  },
  {
    "id": "g20",
    "name": "Cobre Leito Casal Microfibra Verona 150 Fios com 2 Porta-Travesseiros",
    "url": "https://meli.la/1nU7nFv",
    "image": "assets/presentes/g20.webp",
    "category": "Cama, mesa e banho"
  },
  {
    "id": "g21",
    "name": "Jogo De Panelas Antiaderentes 10 Peças Baunilha Nacional",
    "url": "https://meli.la/1hZDeg2",
    "image": "assets/presentes/g21.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g22",
    "name": "Panela De Pressão 4,5l Tramontina Vancouver Effect 20591-720 Cor Vermelho",
    "url": "https://meli.la/1EM8eoc",
    "image": "assets/presentes/g22.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g23",
    "name": "Conjunto Panelas Francesas Genebra 12 Peças Inox E Vidro Prata/vidro",
    "url": "https://meli.la/2uQTmfb",
    "image": "assets/presentes/g23.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g24",
    "name": "Panela de Pressão 4,5L Alumínio Globo Cinza 22cm Alças Silicone",
    "url": "https://meli.la/1ZzFCRr",
    "image": "assets/presentes/g24.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g25",
    "name": "Jogo Talheres Faqueiro Tramontina Aço Inox 24 Peças Buzios I",
    "url": "https://meli.la/2Las9Hm",
    "image": "assets/presentes/g25.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g26",
    "name": "Faqueiro 20 Peças Leme Preto Tramontina",
    "url": "https://meli.la/1qfu2ko",
    "image": "assets/presentes/g26.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g27",
    "name": "Kit 6 Copos Oca Nadir 300ml Vidro para Água e Suco",
    "url": "https://meli.la/1bUfWQ9",
    "image": "assets/presentes/g27.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g28",
    "name": "Jogo 6 Copos 300ML Grande Vidro Grosso Diamond Resistente Transparente Kit para Drink Água Suco Restaurante Diamante Sólar",
    "url": "https://meli.la/1aXzrEk",
    "image": "assets/presentes/g28.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g29",
    "name": "Conjunto 6 Xic Pires Ryo Maresia Off White Marrom 220ml Oxford",
    "url": "https://meli.la/1pn8QPx",
    "image": "assets/presentes/g29.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g30",
    "name": "Jogo Facas Tramontina Kit Conjunto Faca Cozinha Churrasco 4p",
    "url": "https://meli.la/1SBCSmq",
    "image": "assets/presentes/g30.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g31",
    "name": "Jogo De Facas Faqueiro 9 Peças Plenus Aço Inox Tramontina",
    "url": "https://meli.la/1Z9E1Rg",
    "image": "assets/presentes/g31.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g32",
    "name": "Kit 5 Panos De Copa Atoalhado Felpudo 100% Algodão Colorido",
    "url": "https://meli.la/1Ztte5g",
    "image": "assets/presentes/g32.webp",
    "category": "Cama, mesa e banho"
  },
  {
    "id": "g33",
    "name": "Kit 6 Jogo Americano Redondo Sousplat Supla Mesa Posta 39cm",
    "url": "https://meli.la/1igNuPF",
    "image": "assets/presentes/g33.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g34",
    "name": "Jogo Kit 4 Utensílios Cozinha Inox Colher Escumadeira Concha Prateado",
    "url": "https://meli.la/1AH8YWg",
    "image": "assets/presentes/g34.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g35",
    "name": "Kit Conjunto 19 Pçs De Utensílios Facas Silicone e Plástico Cozinha Jogo Completo Batedeira Colher Pegador",
    "url": "https://s.shopee.com.br/AAHxfIcV9l?share_channel_code=1",
    "image": "assets/presentes/g35.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g36",
    "name": "Conjunto Bowls de Inox Electrolux com Tampa Plástica 3 Peças",
    "url": "https://s.shopee.com.br/5q8yVMaaft?share_channel_code=1",
    "image": "assets/presentes/g36.webp",
    "category": "Organização e utilidades"
  },
  {
    "id": "g37",
    "name": "Kit Potes Herméticos Porta Mantimentos Acrílico Empilháveis Quadrado Resistente Cozinha Dispensa",
    "url": "https://s.shopee.com.br/2BFg8e1HAC?share_channel_code=1",
    "image": "assets/presentes/g37.webp",
    "category": "Organização e utilidades"
  },
  {
    "id": "g38",
    "name": "Kit 5/ kit 10 Potes de Vidro 640ml Hermético Marmita Fit com Tampa 4 Travas Oliver Home",
    "url": "https://s.shopee.com.br/9060HGMW38?share_channel_code=1",
    "image": "assets/presentes/g38.webp",
    "category": "Organização e utilidades"
  },
  {
    "id": "g39",
    "name": "Kit 2 Tabua de Carne Churrasco Corte Legumes Frutas Antibacteriana Geométrico",
    "url": "https://meli.la/2fXJtH6",
    "image": "assets/presentes/g39.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g40",
    "name": "Jogo De Toalha Banho 4 peças 100 Algodão 400 gr/m Loft Camesa",
    "url": "https://meli.la/1rrfMsg",
    "image": "https://http2.mlstatic.com/D_NQ_NP_955466-MLU73885434399_012024-O.webp",
    "category": "Cama, mesa e banho"
  },
  {
    "id": "g41",
    "name": "Kit Tapetes De Cozinha Rústico 3 Peças Jogo Listrado 100% Algodão Natural Lavável Decorativo",
    "url": "https://meli.la/18mWLJY",
    "image": "assets/presentes/g41.webp",
    "category": "Cama, mesa e banho"
  },
  {
    "id": "g42",
    "name": "Aspirador De Pó e Água Wap Gtw 10 Compacto 1400w 10 Litros Amarelo",
    "url": "https://meli.la/2Xnpqby",
    "image": "assets/presentes/g42.webp",
    "category": "Eletrodomésticos"
  },
  {
    "id": "g43",
    "name": "Aparelho de Jantar Tramontina Floralis Porcelana 20 peças",
    "url": "https://meli.la/2ixcQ34",
    "image": "assets/presentes/g43.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g44",
    "name": "Pote Hermético 1,5L Porta Pão Bolo Organizador Cozinha Alimento mais Fofo Fresco Compacto e Empilhavel",
    "url": "https://s.shopee.com.br/W7SAQm8ux?share_channel_code=1",
    "image": "assets/presentes/g44.webp",
    "category": "Organização e utilidades"
  },
  {
    "id": "g45",
    "name": "haosin Kit 3 Potes Herméticos Organizadores de Geladeira – 6.2L + 3L + 1.15L p/ Alimentos e Vegetais",
    "url": "https://s.shopee.com.br/7pu2tyW0yZ?share_channel_code=1",
    "image": "assets/presentes/g45.webp",
    "category": "Organização e utilidades"
  },
  {
    "id": "g46",
    "name": "Conjunto de Assadeiras Retangular Nadir Sempre em Vidro 2 Peças",
    "url": "https://s.shopee.com.br/4fx18e4wY7?share_channel_code=1",
    "image": "assets/presentes/g46.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g47",
    "name": "Formas de Pudim Nº 18, 20 e 22 BoloTubo/Cone Aluminio Bolo Vulcão Suiço com furo",
    "url": "https://s.shopee.com.br/4LKAk41DAS?share_channel_code=1",
    "image": "assets/presentes/g47.webp",
    "category": "Cozinha e preparo"
  },
  {
    "id": "g48",
    "name": "Capa Protetora Para Maquina de Lavar Roupas Zíper Preta Flanelada Brastemp Electrolux Consul",
    "url": "https://s.shopee.com.br/20wFxp05F5?share_channel_code=1",
    "image": "assets/presentes/g48.webp",
    "category": "Organização e utilidades"
  },
  {
    "id": "g49",
    "name": "Organizador de Armário de Cozinha kit com 5 Organizadores",
    "url": "https://s.shopee.com.br/9pf7IOA9Rj?share_channel_code=1",
    "image": "assets/presentes/g49.webp",
    "category": "Organização e utilidades"
  },
  {
    "id": "g50",
    "name": "Jogo De Copos 6 Peças De Vidro Cameratta Canelado 420ml Suco Agua",
    "url": "https://s.shopee.com.br/qkIZuP86U?share_channel_code=1",
    "image": "assets/presentes/g50.webp",
    "category": "Mesa e servir"
  },
  {
    "id": "g51",
    "name": "Liquidificador Oster Oliq520 Preto de 1,8L 1250W Jarra De Vidro e Laminas em Inox",
    "url": "https://meli.la/1qFC2uS",
    "image": "assets/presentes/g51.webp",
    "category": "Eletrodomésticos"
  },
  {
    "id": "g52",
    "name": "Batedeira Planetária Philco 900W 5L Preta 12 Velocidades Turbo PBP90A",
    "url": "https://meli.la/2wD9qhw",
    "image": "assets/presentes/g52.webp",
    "category": "Eletrodomésticos"
  },
  {
    "id": "g53",
    "name": "Cafeteira Elétrica Dolce Arome Digital, Mondial, 800W - C-44-32X-SDI",
    "url": "https://meli.la/28qKStC",
    "image": "assets/presentes/g53.webp",
    "category": "Eletrodomésticos"
  },
  {
    "id": "g54",
    "name": "Kit Para Churrasco Tramontina Plenus com 3 Peças",
    "url": "https://meli.la/2UqBuy2",
    "image": "assets/presentes/g54.webp",
    "category": "Churrasco e área gourmet"
  },
  {
    "id": "g55",
    "name": "Grill Sanduicheira Cadence SAN400 Elétrica",
    "url": "https://meli.la/2faujD2",
    "image": "assets/presentes/g55.webp",
    "category": "Eletrodomésticos"
  },
  {
    "id": "g56",
    "name": "Ferro a Vapor Philips Walita Série 2000 DST2020/32 1400W Lilás 127V",
    "url": "https://meli.la/1B3dhm5",
    "image": "assets/presentes/g56.webp",
    "category": "Eletrodomésticos"
  }
];
  const groupsRoot = document.querySelector('[data-gift-groups]');

  function showMissingPhoto(event) {
    const photo = event.target.parentElement;
    photo.classList.add('image-unavailable');
    photo.textContent = 'Foto indisponível';
  }

  function createProductCard(product, number) {
    const card = document.createElement('article');
    card.className = 'gift-card';
    const link = document.createElement('a');
    link.className = 'gift-product-link';
    link.href = product.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Ver produto: ' + product.name);

    const photo = document.createElement('span');
    photo.className = 'gift-photo';
    const image = document.createElement('img');
    image.alt = product.name;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.fetchPriority = 'low';
    image.referrerPolicy = 'no-referrer';
    image.addEventListener('error', showMissingPhoto, { once: true });
    image.src = product.image;
    photo.append(image);

    const info = document.createElement('span');
    info.className = 'gift-card-info';
    const numberLabel = document.createElement('span');
    numberLabel.className = 'gift-number';
    numberLabel.textContent = String(number).padStart(2, '0');
    const title = document.createElement('span');
    title.className = 'gift-title';
    title.id = 'presente-' + number;
    title.textContent = product.name;
    info.append(numberLabel, title);
    link.append(photo, info);

    const actions = document.createElement('div');
    actions.className = 'gift-actions';
    const buyLink = document.createElement('a');
    buyLink.className = 'gift-buy-link';
    buyLink.href = product.url;
    buyLink.target = '_blank';
    buyLink.rel = 'noopener noreferrer';
    buyLink.setAttribute('aria-describedby', title.id);
    buyLink.textContent = 'Comprar na loja';
    const pixButton = document.createElement('button');
    pixButton.className = 'gift-pix-button';
    pixButton.type = 'button';
    pixButton.setAttribute('aria-describedby', title.id);
    pixButton.dataset.pixGift = product.name;
    pixButton.textContent = 'Pix + WhatsApp';
    const purchased = document.createElement('button');
    purchased.type = 'button';
    purchased.className = 'gift-buy-link gift-purchased';
    purchased.setAttribute('aria-describedby', title.id);
    purchased.dataset.product = product.id;
    purchased.textContent = 'Já comprei';
    actions.append(buyLink, pixButton, purchased);
    card.append(link, actions);
    return card;
  }

  if (groupsRoot) {
    const categoryFor = product => {
      const name = product.name.toLocaleLowerCase('pt-BR');
      if (product.category === 'Eletrodomésticos') return 'Eletrodomésticos';
      if (/panelas?|frigideiras?/.test(name)) return 'Panelas e frigideiras';
      if (/potes?|porta mantimentos|organizadores de geladeira/.test(name)) return 'Potes e organização';
      if (/churrasco|tábua de carne/.test(name)) return 'Churrasco e área gourmet';
      if (/faqueiro|talheres|jogo de facas|jogo facas|utensílios facas|escumadeira|concha/.test(name)) return 'Talheres, facas e utensílios';
      if (/copos|taças|canecas|xic|jarra|aparelho de jantar|boleira|bowls|jogo americano/.test(name)) return 'Mesa posta, copos e pratos';
      return product.category;
    };
    const order = ['Eletrodomésticos', 'Panelas e frigideiras', 'Cozinha e preparo', 'Talheres, facas e utensílios', 'Mesa posta, copos e pratos', 'Potes e organização', 'Churrasco e área gourmet', 'Cama, mesa e banho', 'Organização e utilidades'];
    const applianceOrder = ["Liquidificador Oster Oliq520 Preto de 1,8L 1250W Jarra De Vidro e Laminas em Inox","Batedeira Planetária Philco 900W 5L Preta 12 Velocidades Turbo PBP90A","Cafeteira Elétrica Dolce Arome Digital, Mondial, 800W - C-44-32X-SDI","Grill Sanduicheira Cadence SAN400 Elétrica","Mixer 3 em 1 Elgin Turbo Chef 200W Preto Mixer de Mão com Triturador e Batedor 3 peças","Aspirador De Pó e Água Wap Gtw 10 Compacto 1400w 10 Litros Amarelo","Ferro a Vapor Philips Walita Série 2000 DST2020/32 1400W Lilás 127V"];
    const tablewareOrder = [
      "Jogo De Jarra 1100ml Diamond + 4 ou 6 Taças 340ml Diamond Suco Agua Transparente Luxo",
      "Kit 6 Copos Oca Nadir 300ml Vidro para Água e Suco",
      "Jogo 6 Copos 300ML Grande Vidro Grosso Diamond Resistente Transparente Kit para Drink Água Suco Restaurante Diamante Sólar",
      "Jogo De Copos 6 Peças De Vidro Cameratta Canelado 420ml Suco Agua",
      "Jogo 6 Canecas Café Chá Ryo Maresia 260ml Oxford Porcelanas",
      "Conjunto 6 Xic Pires Ryo Maresia Off White Marrom 220ml Oxford",
      "Aparelho de Jantar Tramontina Floralis Porcelana 20 peças",
      "Conjunto Bowls de Inox Electrolux com Tampa Plástica 3 Peças",
      "Kit 6 Jogo Americano Redondo Sousplat Supla Mesa Posta 39cm",
      "Boleira de Vidro com Tampa Transparente Redonda para Bolos Tortas e Doces",
      "Kit 2 Jarras De Vidro 1 Litro Com Tampa Suco Água Geladeira Transparente",
      "Jarra Vidro Canelada 1.4 Litros Tampa Inox Suco Chá Água Gelada Mesa  Presente Cozinha Luxo"
    ];
    const groups = new Map(order.map(category => [category, []]));
    for (const product of productCatalog) {
      groups.get(categoryFor(product))?.push(product);
    }
    const sections = [];
    const fragment = document.createDocumentFragment();
    let number = 1;

    order.forEach(category => {
      const products = groups.get(category);
      if (category === 'Eletrodomésticos') {
        products.sort((a, b) => applianceOrder.indexOf(a.name) - applianceOrder.indexOf(b.name));
      }
      if (category === 'Mesa posta, copos e pratos') {
        products.sort((a, b) => tablewareOrder.indexOf(a.name) - tablewareOrder.indexOf(b.name));
      }
      if (!products.length) return;

      const section = document.createElement('section');
      section.className = 'gift-group';
      section.setAttribute('aria-label', category);
      const heading = document.createElement('h3');
      heading.className = 'gift-group-title';
      heading.append(document.createTextNode(category + ' '));
      const count = document.createElement('span');
      count.textContent = products.length + (products.length === 1 ? ' item' : ' itens');
      heading.append(count);

      const grid = document.createElement('div');
      grid.className = 'gift-grid';
      const cards = products.map(product => {
        const card = createProductCard(product, number++);
        grid.append(card);
        return { card, name: product.name, id: product.id };
      });
      section.append(heading, grid);
      sections.push({ section, count, cards });
      fragment.append(section);
    });
    groupsRoot.append(fragment);

    const empty = document.createElement('p');
    empty.textContent = 'Todos os presentes já foram escolhidos. Obrigado pelo carinho!';
    empty.hidden = true;
    groupsRoot.append(empty);

    let manual = {};
    let confirmed = new Set();
    function renderAvailability() {
      let available = 0;
      for (const { section, count, cards } of sections) {
        let total = 0;
        for (const { card, name, id } of cards) {
          const taken = manual[name] === true || confirmed.has(id);
          if (card.hidden !== taken) card.hidden = taken;
          if (taken && card === selectedCard && pixDialog.open) pixDialog.close();
          if (!taken) total++;
        }
        const label = total + (total === 1 ? ' item' : ' itens');
        if (count.textContent !== label) count.textContent = label;
        section.hidden = total === 0;
        available += total;
      }
      empty.hidden = available > 0;
      const summary = document.querySelector('[data-available]');
      const label = available === 1 ? '1 ideia disponível' : available + ' ideias disponíveis';
      if (summary.textContent !== label) summary.textContent = label;
      summary.parentElement.hidden = available === 0;
    }

    import('./presentes.js').then(({ start }) => start(productCatalog, ids => {
      confirmed = ids;
      renderAvailability();
    }, name => manual[name] === true)).catch(() => {
      document.querySelector('[data-alert]').textContent = 'Confirmações indisponíveis. Tente novamente mais tarde.';
    });

    let updating = false;
    async function refreshGifts() {
      if (updating || document.hidden) return;
      updating = true;
      try {
        const response = await fetch('recebidos.json', {
          cache: 'no-cache',
          signal: window.AbortSignal?.timeout?.(10000)
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const status = await response.json();
        if (!status || typeof status !== 'object' || Array.isArray(status) ||
            !Object.values(status).every(value => typeof value === 'boolean')) {
          throw new Error('Lista inválida');
        }
        manual = status;
        renderAvailability();
      } catch (error) {
        console.warn('Não foi possível atualizar os presentes.', error);
      } finally {
        updating = false;
      }
    }

    if (location.protocol !== 'file:') {
      refreshGifts();
      setInterval(refreshGifts, 60000);
      document.addEventListener('visibilitychange', refreshGifts);
    }
  }

  const whatsappNumber = '5516981492681';
  const pixDialog = document.querySelector('[data-pix-dialog]');
  const pixFeedback = document.querySelector('[data-pix-feedback]');
  const pixForm = document.querySelector('[data-pix-form]');
  let selectedPixGift = '';
  let selectedCard;

  async function copyText(value) {
    if (window.isSecureContext && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return;
    }

    // Com o diálogo aberto, o navegador impede a seleção fora dele.
    const previousFocus = document.activeElement;
    const field = document.createElement('textarea');
    field.value = value;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    (pixDialog.open ? pixDialog : document.body).append(field);
    try {
      field.select();
      if (!document.execCommand('copy')) throw new Error('Falha ao copiar');
    } finally {
      field.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  }

  groupsRoot.addEventListener('click', event => {
    const pixButton = event.target.closest('[data-pix-gift]');
    if (!pixButton) return;
    selectedCard = pixButton.closest('.gift-card');
    selectedPixGift = pixButton.dataset.pixGift;
    document.querySelector('[data-pix-gift-name]').textContent = selectedPixGift;
    pixForm.reset();
    pixFeedback.textContent = '';
    pixDialog.showModal();
    pixDialog.scrollTop = 0;
  });

  pixDialog.addEventListener('click', event => {
    if (event.target.closest('[data-pix-close]')) {
      pixDialog.close();
    } else if (event.target === pixDialog) {
      const rect = pixDialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) pixDialog.close();
    }
  });

  document.querySelector('[data-copy-pix]').addEventListener('click', async () => {
    try {
      await copyText(document.querySelector('[data-pix-key]').textContent);
      pixFeedback.textContent = 'Chave Pix copiada. Abra o app do seu banco para fazer a transferência.';
    } catch {
      pixFeedback.textContent = 'Não foi possível copiar. Selecione a chave Pix e copie manualmente.';
    }
  });

  pixForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.querySelector('[data-pix-name]').value.trim();
    const amount = document.querySelector('[data-pix-amount]').value;
    if (!name) {
      pixFeedback.textContent = 'Informe seu nome para enviar a confirmação.';
      document.querySelector('[data-pix-name]').focus();
      return;
    }
    const amountLine = amount ? `\nValor transferido: R$ ${Number(amount).toFixed(2).replace('.', ',')}` : '';
    const message = `Olá, Hellen e Jean! Fiz um Pix para o presente: ${selectedPixGift}.${amountLine}\nMeu nome: ${name}. Por favor, atualizem a lista de presentes e confirmem o recebimento. ❤️`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    pixDialog.close();
  });

  const addressButton = document.querySelector('[data-copy-address]');
  const addressFeedback = document.querySelector('[data-address-feedback]');

  addressButton.addEventListener('click', async () => {
    try {
      await copyText(document.querySelector('[data-address]').innerText);
      addressFeedback.textContent = 'Endereço copiado.';
    } catch {
      addressFeedback.textContent = 'Não foi possível copiar. Selecione o endereço acima.';
    }
  });

  const shareButton = document.querySelector('[data-share]');
  const feedback = document.querySelector('[data-share-feedback]');
  if (!shareButton || !feedback) return;

  shareButton.addEventListener('click', async () => {
    feedback.textContent = '';
    const url = window.location.href.split('#')[0];
    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          text: 'Você está convidado para o chá de casa nova de Hellen e Jean!',
          url
        });
        feedback.textContent = 'Convite compartilhado.';
      } else {
        await copyText(url);
        feedback.textContent = 'Link do convite copiado.';
      }
    } catch (error) {
      if (error && error.name === 'AbortError') return;
      feedback.textContent = 'Não foi possível compartilhar agora. Copie o endereço da página.';
    }
  });
})();
