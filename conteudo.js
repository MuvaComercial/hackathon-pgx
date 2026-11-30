/* CONTEÚDO DA APRESENTAÇÃO. É o único arquivo que muda de um deck para outro.
   Marcação no texto: **negrito**  ==destaque vermelho==  \n quebra linha  |  separa linhas do título.
   Mídia: caminho relativo, sempre dentro de media/ (ex.: "media/01_resultado.mp4"). Vídeo: MP4 H.264.
   Sem mídia ainda? deixe "" e a lâmina mostra "mídia a definir".
   Tipos: capa · secao · texto · midia · midia_texto · galeria · comparar · numeros · citacao · processo · codigo · fim · quem · premios
   Campos comuns: notas (só o apresentador vê), fundo ("claro" | "tinta"), cor ("#hex" muda o destaque), secao (texto do topo). */
window.DECK = {
  titulo: "PGX AI Challenge · Lenovo + NVIDIA",
  evento: "PGX AI Challenge · Lenovo + NVIDIA",
  autor: "Jean Campos · MUVA House",
  data: "nov/2026",
  slides: [
    /* L00 · Capa */
    {
      tipo: "capa",
      kicker: "**Hackathon** · PGX AI Challenge",
      titulo: "Avatares sintéticos|em escala,|==rodando local==",
      subtitulo: "O passo a passo de um avatar, do set à inferência, na PGX.",
      chips: ["Lenovo", "NVIDIA", "MUVA House"],
      midia: "media/00_capa_muva.mp4",
      notas: "Boas-vindas curtas. Dizer o nome, a MUVA e o que a gente veio mostrar: o processo inteiro de um avatar sintético rodando numa máquina local."
    },
    /* L01 · Frase de abertura */
    {
      tipo: "citacao",
      citacao: "The ==POWERFUL== combination of ==CREATIVITY== and ==TECHNOLOGY==",
      autor: "MUVA House",
      notas: "Criatividade sozinha não chega longe, e tecnologia sozinha não emociona. É dessa soma que a gente vive."
    },
    /* L02 · Quem fala (igual à palestra VOA) */
    {
      tipo: "quem",
      foto: "media/02_jean_campos.jpg",
      titulo: "Jean Campos|MUVA House",
      texto: "Fundador e diretor criativo da MUVA House, traz 24 anos de experiência no mercado publicitário e foi Head de Criatividade e Inovação no Rock in Rio por 4 anos. Sua carreira é marcada por projetos premiados e reconhecimentos internacionais, tendo sido destaque na plataforma Behance e na revista Digital Artist UK, além de conquistar prêmios como Cannes, Lumière Awards e Clio, o que reforça seu papel como referência em inovação e tecnologias criativas.",
      numeros: [
        { rotulo: "experiência", v: "24", l: "anos de mercado" },
        { rotulo: "portfólio", v: "+500", l: "projetos" },
        { rotulo: "alcance", v: "+200", l: "clientes globais" }
      ],
      notas: "Bio curta, sem ler a tela. Fundador e diretor criativo da MUVA House, traz 24 anos de experiência no mercado publicitário e foi Head de Criatividade e Inovação no Rock in Rio por 4 anos. Sua carreira é marcada por projetos premiados e reconhecimentos internacionais, tendo sido destaque na plataforma Behance e na revista Digital Artist UK, além de conquistar prêmios como Cannes, Lumière Awards e Clio. A MUVA também faz parte do NVIDIA Inception Program."
    },
    /* L02b · Prêmios e marcas (igual à palestra VOA) */
    {
      tipo: "premios",
      titulo: "Prêmios e marcas",
      foto: "media/02_jean_campos.jpg",
      faixa: "media/02b_premios_faixa.png",
      premios: [
        { rotulo: "Prêmio", nome: "Cannes\nLions" },
        { rotulo: "Prêmio", nome: "Clio\nAwards" },
        { rotulo: "Prêmio", nome: "Lumière\nAwards" },
        { rotulo: "Destaque", nome: "26x\nBehance" },
        { rotulo: "Revista", nome: "Digital\nArtist UK" },
        { rotulo: "Prêmio", nome: "2x\nFWA" },
        { rotulo: "Entrevista", nome: "Forbes" }
      ],
      rotulo_marcas: "Marcas e agências com quem trabalhamos",
      marcas: [
        "media/02b_marca_01_visa.png",
        "media/02b_marca_02_tim.png",
        "media/02b_marca_03_betc.png",
        "media/02b_marca_04_case.png",
        "media/02b_marca_05_heineken.png",
        "media/02b_marca_06_ford.png",
        "media/02b_marca_07_prime_video.png",
        "media/02b_marca_08_jwt.png",
        "media/02b_marca_09_cnh_industrial.png",
        "media/02b_marca_10_africa.png",
        "media/02b_marca_11_almapbbdo.png",
        "media/02b_marca_12_netflix.png",
        "media/02b_marca_13_mercedes_benz.png",
        "media/02b_marca_14_johnnie_walker.png",
        "media/02b_marca_15_starbucks.png",
        "media/02b_marca_16_honda.png",
        "media/02b_marca_17_havaianas.png",
        "media/02b_marca_18_disney.png",
        "media/02b_marca_19_yr.png",
        "media/02b_marca_20_mcdonalds.png",
        "media/02b_marca_21_paramount.png",
        "media/02b_marca_22_iveco.png",
        "media/02b_marca_23_ddb.png",
        "media/02b_marca_24_coca_cola.png",
        "media/02b_marca_25_publicis.png",
        "media/02b_marca_26_rock_in_rio.png",
        "media/02b_marca_27_nestle.png",
        "media/02b_marca_28_gwm.png"
      ],
      notas: "Passar rápido, sem ler. Prêmios: Cannes Lions, Clio Awards, Lumière Awards e 2 vezes FWA. Destaques: 26 vezes no Behance, revista Digital Artist UK e entrevista na Forbes. Embaixo, as marcas e agências com quem a gente trabalhou."
    },
    /* L03 · O desafio */
    {
      tipo: "texto", secao: "O desafio",
      kicker: "**O desafio**",
      titulo: "Dá pra criar um|avatar sintético do zero|numa máquina que|==cabe na mesa?==",
      notas: "Hoje o nosso pipeline roda numa infra de nuvem mais cara. Aqui, a gente levou o processo inteiro pra PGX."
    },
    /* L04 · Etapa 1: Captura */
    {
      tipo: "galeria", secao: "Passo a passo · etapa 1 de 5",
      kicker: "**Etapa 1** de 5",
      titulo: "Captura",
      midias: [
        { src: "media/04_captura_video_a.mp4", legenda: "vídeo · corpo inteiro" },
        { src: "media/04_captura_foto_a.jpg", legenda: "foto · frente" },
        { src: "media/04_captura_video_b.mp4", legenda: "vídeo · giro" },
        { src: "media/04_captura_foto_b.jpg", legenda: "foto · rosto" }
      ],
      notas: "Tudo começa com gente de verdade. A gente grava vídeos e faz fotos da pessoa que vira avatar, e aqui foi o Jomar."
    },
    /* L05 · Etapa 2: Seleção e extração */
    {
      tipo: "galeria", secao: "Passo a passo · etapa 2 de 5",
      kicker: "**Etapa 2** de 5 · 8 vídeos viram base de treino",
      titulo: "Seleção e extração",
      midias: [
        { src: "media/05_quadros_extraidos.jpg", legenda: "305 quadros extraídos" },
        { src: "media/05_imagens_escolhidas.jpg", legenda: "60 imagens escolhidas" },
        { src: "media/05_corte_treino_a.mp4", legenda: "53 cortes de 5 s" },
        { src: "media/05_corte_treino_b.mp4", legenda: "30 cortes escolhidos" }
      ],
      notas: "Desse material a gente seleciona e extrai imagens e cortes de vídeo. É a base de treino. De 8 vídeos saíram 53 cortes e 305 quadros, e ficaram 60 imagens e 30 cortes."
    },
    /* L06 · Etapa 3: Fine-tune com LoRA · PGX */
    {
      tipo: "processo", secao: "Passo a passo · etapa 3 de 5 · roda na PGX",
      kicker: "**Etapa 3** de 5 · ==roda na PGX==",
      titulo: "Fine-tune com LoRA",
      etapas: [
        { titulo: "Base de treino", texto: "60 imagens\n30 cortes de vídeo" },
        { titulo: "Treino na PGX", texto: "LoRA de rosto:\n800 passos, cerca de 2 h\nLoRA de movimento:\n1h54" },
        { titulo: "LoRA", texto: "==Consistência de rosto==\n==Consistência de movimento==" }
      ],
      notas: "Com esse material a gente treina uma LoRA. É ela que força o personagem a ser sempre o mesmo, no rosto e no jeito de se mexer. O treino rodou aqui, na PGX: cerca de 2 horas para a de rosto e 1h54 para a de movimento."
    },
    /* L07 · Etapa 4: Model sheet */
    {
      tipo: "midia", secao: "Passo a passo · etapa 4 de 5",
      midia: "media/07_modelsheet.jpg", ajuste: "conter",
      titulo: "Etapa 4 · Model sheet",
      legenda: "O mapa visual do personagem",
      notas: "A LoRA trabalha junto com o model sheet, que é o mapa visual do personagem. Os dois guiam tudo o que vem depois."
    },
    /* L07 · Board de conceito: Corpo inteiro e cabeça */
    {
      tipo: "midia", secao: "Passo a passo · etapa 4 de 5",
      midia: "media/07b_board_corpo.jpg", ajuste: "conter",
      titulo: "Etapa 4 · Board de conceito",
      legenda: "Corpo inteiro e cabeça, de frente e em 3/4",
      notas: "Board de conceito do personagem: o corpo inteiro de frente e, ao lado, a cabeça de frente e em três quartos."
    },
    /* L07 · Board de conceito: Retrato da cabeça */
    {
      tipo: "midia", secao: "Passo a passo · etapa 4 de 5",
      midia: "media/07c_board_cabeca.jpg", ajuste: "conter",
      titulo: "Etapa 4 · Board de conceito",
      legenda: "Retrato da cabeça, de frente e em 3/4",
      notas: "Board de conceito: o retrato da cabeça em alta resolução, de frente e em três quartos. É a base do rosto do avatar."
    },
    /* L07 · Board de conceito: Expressões do rosto */
    {
      tipo: "midia", secao: "Passo a passo · etapa 4 de 5",
      midia: "media/07d_board_expressoes.jpg", ajuste: "conter",
      titulo: "Etapa 4 · Board de conceito",
      legenda: "15 expressões do rosto, de frente e em 3/4",
      notas: "Board de expressões: como o rosto do personagem se comporta em cada emoção."
    },
    /* L08 · Etapa 5: Inferência · PGX (lâmina principal) */
    {
      tipo: "midia_texto", secao: "Passo a passo · etapa 5 de 5 · roda na PGX",
      midias: [
        { src: "media/08_fala_3cameras.mp4", legenda: "3 câmeras", som: true },
        { src: "media/08_fala_camera_fixa.mp4", legenda: "câmera fixa" }
      ],
      kicker: "**Etapa 5** de 5 · ==roda na PGX==",
      titulo: "Inferência",
      texto: "O avatar ganha vida, gerado dentro da máquina.",
      itens: ["==128 GB== de memória na PGX", "**80 GB** na infra de nuvem mais cara", "**10 min** na nuvem, **20 min** na PGX"],
      notas: "Aqui a PGX mostra a que veio. São 128 GB de memória numa caixa pequena, mais que os 80 GB da infra de nuvem mais cara que a gente usa. O que leva 10 minutos na nuvem leva 20 na PGX. [preencher: duração do vídeo nos testes de 10 contra 20 minutos]"
    },
    /* L08b · Resultados da inferência (galeria) */
    {
      tipo: "galeria", secao: "Passo a passo · etapa 5 de 5 · roda na PGX",
      kicker: "**Etapa 5** de 5 · ==roda na PGX==",
      titulo: "O mesmo avatar, em qualquer cena",
      midias: [
        { src: "media/09_resultado_praia.mp4", legenda: "praia" },
        { src: "media/09_resultado_garagem_b.mp4", legenda: "garagem · só LoRA de rosto" },
        { src: "media/09_resultado_ceu.mp4", legenda: "céu" }
      ],
      notas: "Tudo isso saiu da PGX. O personagem é o mesmo em cenas que nunca foram gravadas: garagem, praia e céu. Vídeos de 3 segundos, em formato vertical."
    },
    /* FIM · Obrigado */
    {
      tipo: "fim",
      titulo: "Obrigado",
      linhas: ["**Jean Campos** · MUVA House", "muvahouse.com"],
      notas: "Agradecer e abrir para perguntas."
    }
  ]
};
