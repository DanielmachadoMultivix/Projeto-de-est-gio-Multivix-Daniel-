// ============================================
// DADOS DOS PRODUTOS - VPagio Moda
// Para atualizar os produtos, edite este arquivo
// ============================================

// IMPORTANTE: Substitua pelo número real do WhatsApp (com código do país + DDD)
const WHATSAPP_NUMBER = "5527996137227";

// URL base do site (atualizar quando publicar)
const SITE_URL = window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '');

const produtos = [
    {
        id: 1,
        nome: "Vestido Longo Marsala",
        preco: 189.90,
        categoria: "Vestidos",
        descricao: "Vestido longo em tecido fluido na cor marsala, perfeito para ocasiões especiais. Com caimento elegante e modelagem que valoriza a silhueta feminina. Tecido leve e confortável, ideal para eventos noturnos ou um look sofisticado no dia a dia.",
        tamanhos: ["P", "M", "G", "GG"],
        cores: ["Marsala"],
        imagens: [
            "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop",
            "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop&crop=top",
            "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop&crop=entropy"
        ]
    },
    {
        id: 2,
        nome: "Blusa Social Bege com Laço",
        preco: 89.90,
        categoria: "Blusas",
        descricao: "Blusa social em tecido leve com detalhe de laço no decote. Cor bege clássica que combina com tudo. Perfeita para o ambiente de trabalho ou para compor looks casuais chiques. Modelagem solta e confortável.",
        tamanhos: ["P", "M", "G"],
        cores: ["Bege"],
        imagens: [
            "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=800&fit=crop",
            "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=800&fit=crop&crop=top",
            "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=800&fit=crop&crop=entropy"
        ]
    },
    {
        id: 3,
        nome: "Conjunto Alfaiataria Bordô",
        preco: 259.90,
        categoria: "Conjuntos",
        descricao: "Conjunto de alfaiataria na cor bordô composto por blazer estruturado e calça de corte reto. Tecido de alta qualidade com acabamento impecável. Ideal para mulheres que buscam elegância e poder em seu visual.",
        tamanhos: ["P", "M", "G", "GG"],
        cores: ["Bordô"],
        imagens: [
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop",
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop&crop=top",
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop&crop=entropy"
        ]
    },
    {
        id: 4,
        nome: "Vestido Midi Canelado Off-White",
        preco: 149.90,
        categoria: "Vestidos",
        descricao: "Vestido midi em malha canelada off-white. Design minimalista com corte ajustado ao corpo. Tecido stretch que proporciona conforto e liberdade de movimento. Versátil para diferentes ocasiões, do casual ao elegante.",
        tamanhos: ["P", "M", "G"],
        cores: ["Off-White"],
        imagens: [
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop",
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop&crop=top",
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop&crop=entropy"
        ]
    },
    {
        id: 5,
        nome: "Saia Midi Plissada Rosa Blush",
        preco: 119.90,
        categoria: "Saias",
        descricao: "Saia midi plissada em tom rosa blush, delicada e feminina. O tecido plissado confere movimento e leveza ao look. Cós elástico para maior conforto. Combine com blusas sociais ou camisetas para um visual moderno.",
        tamanhos: ["P", "M", "G", "GG"],
        cores: ["Rosa Blush"],
        imagens: [
            "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&h=800&fit=crop",
            "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&h=800&fit=crop&crop=top",
            "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&h=800&fit=crop&crop=entropy"
        ]
    },
    {
        id: 6,
        nome: "Blusa Manga Bufante Branca",
        preco: 79.90,
        categoria: "Blusas",
        descricao: "Blusa com mangas bufantes em tecido leve na cor branca. Detalhe romântico que adiciona charme a qualquer produção. Modelagem solta no corpo com punhos ajustados. Peça curinga que vai do escritório ao happy hour.",
        tamanhos: ["P", "M", "G"],
        cores: ["Branca"],
        imagens: [
            "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&h=800&fit=crop",
            "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&h=800&fit=crop&crop=top",
            "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&h=800&fit=crop&crop=entropy"
        ]
    },
    {
        id: 7,
        nome: "Vestido Chemise Terracota",
        preco: 169.90,
        categoria: "Vestidos",
        descricao: "Vestido estilo chemise na cor terracota com botões frontais e cinto de amarrar na cintura. Look prático e estiloso para o dia a dia. Tecido leve que não amassa, perfeito para viagens e passeios.",
        tamanhos: ["P", "M", "G", "GG"],
        cores: ["Terracota"],
        imagens: [
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop",
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop&crop=top",
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop&crop=entropy"
        ]
    },
    {
        id: 8,
        nome: "Calça Pantalona Caramelo",
        preco: 139.90,
        categoria: "Calças",
        descricao: "Calça pantalona em tecido fluido na cor caramelo. Cintura alta que alonga a silhueta e cós com elástico para conforto. A boca larga traz elegância e modernidade. Ideal para compor looks sofisticados e confortáveis.",
        tamanhos: ["P", "M", "G", "GG"],
        cores: ["Caramelo"],
        imagens: [
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop",
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop&crop=top",
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop&crop=entropy"
        ]
    },
    {
        id: 9,
        nome: "Conjunto Cropped e Saia Estampado",
        preco: 199.90,
        categoria: "Conjuntos",
        descricao: "Conjunto composto por cropped e saia midi com estampa exclusiva. Look moderno e despojado perfeito para o verão. Tecido leve e fresco, com caimento impecável. Uma combinação que transmite estilo e personalidade.",
        tamanhos: ["P", "M", "G"],
        cores: ["Estampado"],
        imagens: [
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop&crop=top",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop&crop=entropy"
        ]
    },
    {
        id: 10,
        nome: "Macacão Longo Verde Oliva",
        preco: 219.90,
        categoria: "Macacões",
        descricao: "Macacão longo em tecido fluido na cor verde oliva. Design elegante com decote V e alças ajustáveis. Cintura marcada com faixa de amarrar. Peça versátil que funciona tanto para o dia quanto para a noite.",
        tamanhos: ["P", "M", "G", "GG"],
        cores: ["Verde Oliva"],
        imagens: [
            "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&h=800&fit=crop",
            "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&h=800&fit=crop&crop=top",
            "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&h=800&fit=crop&crop=entropy"
        ]
    }
];
