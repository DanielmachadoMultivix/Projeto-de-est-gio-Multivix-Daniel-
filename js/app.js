// ============================================
// VPagio Moda - Lógica da Aplicação
// Carrinho, Renderização, WhatsApp
// ============================================

// --- CARRINHO (localStorage) ---

function getCarrinho() {
    const data = localStorage.getItem('vpagio_carrinho');
    return data ? JSON.parse(data) : [];
}

function salvarCarrinho(carrinho) {
    localStorage.setItem('vpagio_carrinho', JSON.stringify(carrinho));
    atualizarBadgeCarrinho();
}

function adicionarAoCarrinho(produtoId, tamanho) {
    const carrinho = getCarrinho();
    const existente = carrinho.find(item => item.id === produtoId && item.tamanho === tamanho);

    if (existente) {
        existente.quantidade += 1;
    } else {
        carrinho.push({ id: produtoId, tamanho: tamanho, quantidade: 1 });
    }

    salvarCarrinho(carrinho);
    mostrarToast('Produto adicionado ao carrinho!');
}

function removerDoCarrinho(produtoId, tamanho) {
    let carrinho = getCarrinho();
    carrinho = carrinho.filter(item => !(item.id === produtoId && item.tamanho === tamanho));
    salvarCarrinho(carrinho);
}

function atualizarQuantidade(produtoId, tamanho, novaQuantidade) {
    const carrinho = getCarrinho();
    const item = carrinho.find(item => item.id === produtoId && item.tamanho === tamanho);

    if (item) {
        if (novaQuantidade <= 0) {
            removerDoCarrinho(produtoId, tamanho);
        } else {
            item.quantidade = novaQuantidade;
            salvarCarrinho(carrinho);
        }
    }
}

function limparCarrinho() {
    localStorage.removeItem('vpagio_carrinho');
    atualizarBadgeCarrinho();
}

function getTotalCarrinho() {
    const carrinho = getCarrinho();
    let total = 0;
    carrinho.forEach(item => {
        const produto = produtos.find(p => p.id === item.id);
        if (produto) {
            total += produto.preco * item.quantidade;
        }
    });
    return total;
}

function getQuantidadeTotalCarrinho() {
    const carrinho = getCarrinho();
    return carrinho.reduce((sum, item) => sum + item.quantidade, 0);
}

// --- BADGE DO CARRINHO ---

function atualizarBadgeCarrinho() {
    const badges = document.querySelectorAll('.cart-badge');
    const total = getQuantidadeTotalCarrinho();
    badges.forEach(badge => {
        badge.textContent = total;
        badge.style.display = total > 0 ? 'inline-block' : 'none';
    });
}

// --- TOAST DE NOTIFICAÇÃO ---

function mostrarToast(mensagem) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'position-fixed top-0 end-0 p-3';
        container.style.zIndex = '1100';
        document.body.appendChild(container);
    }

    const toastId = 'toast-' + Date.now();
    const toastHTML = `
        <div id="${toastId}" class="toast align-items-center text-white bg-rosa border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">
                    <i class="bi bi-check-circle me-2"></i>${mensagem}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', toastHTML);
    const toastEl = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastEl, { delay: 2500 });
    toast.show();

    toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
}

// --- FORMATAR PREÇO ---

function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// --- WHATSAPP ---

function gerarLinkWhatsAppProduto(produto) {
    const mensagem = `Olá! 😊 Tenho interesse no produto:\n\n` +
        `*${produto.nome}*\n` +
        `Preço: ${formatarPreco(produto.preco)}\n` +
        `Link: ${SITE_URL}/produto.html?id=${produto.id}\n\n` +
        `Aguardo retorno! 🛍️`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}

function gerarLinkWhatsAppCarrinho() {
    const carrinho = getCarrinho();
    if (carrinho.length === 0) return '#';

    let mensagem = `Olá! 😊 Gostaria de comprar os seguintes produtos da *VPagio Moda*:\n\n`;

    carrinho.forEach((item, index) => {
        const produto = produtos.find(p => p.id === item.id);
        if (produto) {
            const subtotal = produto.preco * item.quantidade;
            mensagem += `${index + 1}. *${produto.nome}*`;
            if (item.tamanho) mensagem += ` (Tam: ${item.tamanho})`;
            mensagem += ` x${item.quantidade} - ${formatarPreco(subtotal)}\n`;
        }
    });

    const total = getTotalCarrinho();
    mensagem += `\n💰 *Valor Total: ${formatarPreco(total)}*\n\n`;
    mensagem += `Aguardo retorno! 🛍️`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}

// --- IMAGEM COM FALLBACK ---

function imgFallback(img) {
    img.onerror = null;
    img.src = 'data:image/svg+xml,' + encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
            <rect fill="#f8d7e8" width="400" height="500"/>
            <text fill="#c2185b" font-family="Arial" font-size="18" text-anchor="middle" x="200" y="240">Imagem do Produto</text>
            <text fill="#c2185b" font-family="Arial" font-size="40" text-anchor="middle" x="200" y="280">👗</text>
        </svg>
    `);
}

// --- RENDERIZAR PRODUTOS NA HOME ---

function renderizarProdutos() {
    const container = document.getElementById('produtos-grid');
    if (!container) return;

    container.innerHTML = '';

    produtos.forEach(produto => {
        const card = document.createElement('div');
        card.className = 'col-6 col-md-4 col-lg-3 mb-4';
        card.innerHTML = `
            <div class="card produto-card h-100 border-0 shadow-sm">
                <a href="produto.html?id=${produto.id}" class="text-decoration-none">
                    <div class="produto-img-container">
                        <img src="${produto.imagens[0]}"
                             class="card-img-top produto-img"
                             alt="${produto.nome}"
                             loading="lazy"
                             onerror="imgFallback(this)">
                        <span class="badge bg-rosa-light text-rosa position-absolute top-0 start-0 m-2">${produto.categoria}</span>
                    </div>
                </a>
                <div class="card-body text-center px-2 px-md-3">
                    <h6 class="card-title produto-nome">${produto.nome}</h6>
                    <p class="produto-preco fw-bold mb-2">${formatarPreco(produto.preco)}</p>
                    <a href="produto.html?id=${produto.id}" class="btn btn-rosa btn-sm w-100">
                        <i class="bi bi-eye me-1"></i>Ver Produto
                    </a>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// --- RENDERIZAR PÁGINA DO PRODUTO ---

function renderizarProdutoDetalhe() {
    const container = document.getElementById('produto-detalhe');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-emoji-frown display-1 text-muted"></i>
                <h3 class="mt-3">Produto não encontrado</h3>
                <a href="index.html" class="btn btn-rosa mt-3">Voltar à Loja</a>
            </div>
        `;
        return;
    }

    document.title = `${produto.nome} | VPagio Moda`;

    // Gerar carousel items
    let carouselItems = '';
    let carouselIndicators = '';
    produto.imagens.forEach((img, index) => {
        carouselIndicators += `
            <button type="button" data-bs-target="#carouselProduto" data-bs-slide-to="${index}"
                    ${index === 0 ? 'class="active"' : ''} aria-label="Foto ${index + 1}"></button>
        `;
        carouselItems += `
            <div class="carousel-item ${index === 0 ? 'active' : ''}">
                <img src="${img}" class="d-block w-100 produto-detalhe-img" alt="${produto.nome} - Foto ${index + 1}" onerror="imgFallback(this)">
            </div>
        `;
    });

    // Gerar botões de tamanho
    let tamanhosHTML = '';
    produto.tamanhos.forEach((tam, index) => {
        tamanhosHTML += `
            <input type="radio" class="btn-check" name="tamanho" id="tam-${tam}" value="${tam}" ${index === 0 ? 'checked' : ''}>
            <label class="btn btn-outline-rosa btn-sm me-2 mb-2" for="tam-${tam}">${tam}</label>
        `;
    });

    container.innerHTML = `
        <div class="row g-4">
            <!-- Galeria de Imagens -->
            <div class="col-md-6">
                <div id="carouselProduto" class="carousel slide" data-bs-ride="false">
                    <div class="carousel-indicators">
                        ${carouselIndicators}
                    </div>
                    <div class="carousel-inner rounded-3 overflow-hidden">
                        ${carouselItems}
                    </div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#carouselProduto" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon"></span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#carouselProduto" data-bs-slide="next">
                        <span class="carousel-control-next-icon"></span>
                    </button>
                </div>
                <!-- Thumbnails -->
                <div class="d-flex gap-2 mt-3 justify-content-center">
                    ${produto.imagens.map((img, i) => `
                        <img src="${img}" class="produto-thumb ${i === 0 ? 'active' : ''}"
                             alt="Miniatura ${i + 1}"
                             onclick="irParaSlide(${i})"
                             onerror="imgFallback(this)">
                    `).join('')}
                </div>
            </div>

            <!-- Informações do Produto -->
            <div class="col-md-6">
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb">
                        <li class="breadcrumb-item"><a href="index.html" class="text-rosa">Início</a></li>
                        <li class="breadcrumb-item"><a href="index.html" class="text-rosa">${produto.categoria}</a></li>
                        <li class="breadcrumb-item active">${produto.nome}</li>
                    </ol>
                </nav>

                <h2 class="fw-bold mb-2">${produto.nome}</h2>
                <p class="text-muted mb-3"><small>Código: VP${String(produto.id).padStart(3, '0')}</small></p>
                <h3 class="text-rosa fw-bold mb-4">${formatarPreco(produto.preco)}</h3>

                <p class="text-muted mb-4">${produto.descricao}</p>

                <!-- Tamanhos -->
                <div class="mb-4">
                    <h6 class="fw-bold mb-2">Tamanho:</h6>
                    <div class="d-flex flex-wrap">
                        ${tamanhosHTML}
                    </div>
                </div>

                <!-- Cores -->
                <div class="mb-4">
                    <h6 class="fw-bold mb-2">Cor: <span class="fw-normal text-muted">${produto.cores.join(', ')}</span></h6>
                </div>

                <!-- Botões -->
                <div class="d-grid gap-2">
                    <button onclick="adicionarProdutoAoCarrinho(${produto.id})" class="btn btn-rosa btn-lg">
                        <i class="bi bi-bag-plus me-2"></i>Adicionar ao Carrinho
                    </button>
                    <a href="${gerarLinkWhatsAppProduto(produto)}" target="_blank" class="btn btn-whatsapp btn-lg">
                        <i class="bi bi-whatsapp me-2"></i>Comprar pelo WhatsApp
                    </a>
                </div>

                <!-- Info adicional -->
                <div class="mt-4 pt-3 border-top">
                    <div class="d-flex align-items-center text-muted mb-2">
                        <i class="bi bi-truck me-2"></i>
                        <small>Consulte frete e prazo pelo WhatsApp</small>
                    </div>
                    <div class="d-flex align-items-center text-muted mb-2">
                        <i class="bi bi-shield-check me-2"></i>
                        <small>Troca garantida em até 7 dias</small>
                    </div>
                    <div class="d-flex align-items-center text-muted">
                        <i class="bi bi-geo-alt me-2"></i>
                        <small>Retire na loja: Rua Miami, 437 - Guarapari/ES</small>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function irParaSlide(index) {
    const carousel = document.querySelector('#carouselProduto');
    if (carousel) {
        const bsCarousel = bootstrap.Carousel.getOrCreateInstance(carousel);
        bsCarousel.to(index);
    }

    document.querySelectorAll('.produto-thumb').forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

function adicionarProdutoAoCarrinho(produtoId) {
    const tamanhoSelecionado = document.querySelector('input[name="tamanho"]:checked');
    const tamanho = tamanhoSelecionado ? tamanhoSelecionado.value : '';
    adicionarAoCarrinho(produtoId, tamanho);
}

// --- RENDERIZAR CARRINHO ---

function renderizarCarrinho() {
    const container = document.getElementById('carrinho-container');
    if (!container) return;

    const carrinho = getCarrinho();

    if (carrinho.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-bag-x display-1 text-muted"></i>
                <h3 class="mt-3 text-muted">Seu carrinho está vazio</h3>
                <p class="text-muted">Adicione produtos para continuar comprando</p>
                <a href="index.html" class="btn btn-rosa mt-2">
                    <i class="bi bi-arrow-left me-2"></i>Ver Produtos
                </a>
            </div>
        `;
        return;
    }

    let itensHTML = '';
    let total = 0;

    carrinho.forEach(item => {
        const produto = produtos.find(p => p.id === item.id);
        if (!produto) return;

        const subtotal = produto.preco * item.quantidade;
        total += subtotal;

        itensHTML += `
            <div class="card mb-3 border-0 shadow-sm carrinho-item">
                <div class="card-body">
                    <div class="row align-items-center">
                        <div class="col-3 col-md-2">
                            <img src="${produto.imagens[0]}" class="img-fluid rounded" alt="${produto.nome}" onerror="imgFallback(this)">
                        </div>
                        <div class="col-9 col-md-4">
                            <h6 class="mb-1">
                                <a href="produto.html?id=${produto.id}" class="text-decoration-none text-dark">${produto.nome}</a>
                            </h6>
                            ${item.tamanho ? `<small class="text-muted">Tamanho: ${item.tamanho}</small>` : ''}
                            <p class="text-rosa fw-bold mb-0 d-md-none">${formatarPreco(produto.preco)}</p>
                        </div>
                        <div class="col-4 col-md-2 d-none d-md-block text-center">
                            <span class="fw-bold text-rosa">${formatarPreco(produto.preco)}</span>
                        </div>
                        <div class="col-6 col-md-2 mt-2 mt-md-0">
                            <div class="input-group input-group-sm justify-content-center">
                                <button class="btn btn-outline-rosa" onclick="alterarQuantidade(${produto.id}, '${item.tamanho}', ${item.quantidade - 1})">
                                    <i class="bi bi-dash"></i>
                                </button>
                                <span class="input-group-text bg-white border-rosa px-3">${item.quantidade}</span>
                                <button class="btn btn-outline-rosa" onclick="alterarQuantidade(${produto.id}, '${item.tamanho}', ${item.quantidade + 1})">
                                    <i class="bi bi-plus"></i>
                                </button>
                            </div>
                        </div>
                        <div class="col-4 col-md-1 d-none d-md-block text-center">
                            <span class="fw-bold">${formatarPreco(subtotal)}</span>
                        </div>
                        <div class="col-6 col-md-1 mt-2 mt-md-0 text-end">
                            <button class="btn btn-sm btn-outline-danger" onclick="removerItem(${produto.id}, '${item.tamanho}')">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = `
        <!-- Itens do Carrinho -->
        <div class="col-lg-8">
            <div class="d-flex justify-content-between align-items-center mb-4">
                <h4 class="mb-0">Meu Carrinho (${getQuantidadeTotalCarrinho()} ${getQuantidadeTotalCarrinho() === 1 ? 'item' : 'itens'})</h4>
                <button class="btn btn-sm btn-outline-secondary" onclick="confirmarLimparCarrinho()">
                    <i class="bi bi-trash me-1"></i>Limpar
                </button>
            </div>
            ${itensHTML}
        </div>

        <!-- Resumo -->
        <div class="col-lg-4">
            <div class="card border-0 shadow-sm">
                <div class="card-body">
                    <h5 class="card-title fw-bold mb-4">Resumo do Pedido</h5>
                    <div class="d-flex justify-content-between mb-2">
                        <span class="text-muted">Subtotal</span>
                        <span>${formatarPreco(total)}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                        <span class="text-muted">Frete</span>
                        <span class="text-muted"><small>Consultar via WhatsApp</small></span>
                    </div>
                    <hr>
                    <div class="d-flex justify-content-between mb-4">
                        <span class="fw-bold fs-5">Total</span>
                        <span class="fw-bold fs-5 text-rosa">${formatarPreco(total)}</span>
                    </div>
                    <div class="d-grid gap-2">
                        <a href="${gerarLinkWhatsAppCarrinho()}" target="_blank" class="btn btn-whatsapp btn-lg">
                            <i class="bi bi-whatsapp me-2"></i>Finalizar pelo WhatsApp
                        </a>
                        <a href="index.html" class="btn btn-outline-rosa">
                            <i class="bi bi-arrow-left me-2"></i>Continuar Comprando
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function alterarQuantidade(produtoId, tamanho, novaQuantidade) {
    atualizarQuantidade(produtoId, tamanho, novaQuantidade);
    renderizarCarrinho();
}

function removerItem(produtoId, tamanho) {
    removerDoCarrinho(produtoId, tamanho);
    renderizarCarrinho();
    mostrarToast('Produto removido do carrinho');
}

function confirmarLimparCarrinho() {
    if (confirm('Tem certeza que deseja limpar o carrinho?')) {
        limparCarrinho();
        renderizarCarrinho();
        mostrarToast('Carrinho limpo');
    }
}

// --- NAVBAR SCROLL EFFECT ---

function setupNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
}

// --- CAROUSEL SYNC COM THUMBNAILS ---

function setupCarouselSync() {
    const carousel = document.getElementById('carouselProduto');
    if (!carousel) return;

    carousel.addEventListener('slid.bs.carousel', (event) => {
        document.querySelectorAll('.produto-thumb').forEach((thumb, i) => {
            thumb.classList.toggle('active', i === event.to);
        });
    });
}

// --- INICIALIZAÇÃO ---

document.addEventListener('DOMContentLoaded', () => {
    atualizarBadgeCarrinho();
    setupNavbar();
    renderizarProdutos();
    renderizarProdutoDetalhe();
    renderizarCarrinho();
    setupCarouselSync();
});
