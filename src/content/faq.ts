export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Como ativar o GTV Player usando o código 98653?",
    a: "Instale o aplicativo GTV Player na sua Smart TV, Google TV, Android TV, TV Box ou Fire Stick, abra a tela de ativação, utilize o código 98653 e fale com nossa equipe no WhatsApp. Enviamos seu login ou lista M3U em até 5 minutos com passo a passo guiado.",
  },
  {
    q: "Quantos canais e conteúdos estão incluídos nos planos GTV Player?",
    a: "Todos os planos oferecem mais de 35.000 canais ao vivo, catálogo completo de filmes e séries dublados e legendados, esportes e futebol ao vivo, canais infantis e categoria Adulto (+18), com transmissões em 4K, Full HD, HD e SD.",
  },
  {
    q: "Em quais aparelhos o GTV Player funciona?",
    a: "O GTV Player roda em Smart TVs Samsung (Tizen), LG (webOS), Google TV, Android TV, TV Box, Amazon Fire TV Stick, celulares Android, iPhone/iPad, computadores e receptores MAG, aceitando M3U, HLS, MPEGTS e RTMP.",
  },
  {
    q: "Posso fazer um teste grátis do GTV Player antes de assinar?",
    a: "Sim. Você solicita o teste grátis diretamente no WhatsApp sem informar cartão de crédito. O acesso temporário libera canais ao vivo, guia EPG, esportes e filmes em 4K H265 para validar na sua própria internet.",
  },
  {
    q: "O GTV Player trava em jogos de futebol ou horários de pico?",
    a: "Não. Nossa entrega utiliza compressão H265 (HEVC) e rotas de CDN otimizadas no Brasil, reduzindo o consumo de banda e mantendo a reprodução estável mesmo durante finais de campeonato e partidas ao vivo.",
  },
  {
    q: "Quais são as formas de pagamento e como funciona o suporte?",
    a: "Você pode assinar via Pix com liberação imediata, cartão de crédito ou boleto pelo link oficial de assinatura. Nosso atendimento no WhatsApp é 100% humano todos os dias, auxiliando na instalação, ajustes de rede e renovação.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Qual a velocidade de internet recomendada para o GTV Player em 4K?",
    a: "Recomendamos pelo menos 15 Mbps estáveis para canais Full HD e a partir de 30 Mbps para transmissões em 4K H265. Usar cabo Ethernet ou Wi-Fi 5 GHz garante carregamento instantâneo de canais e EPG.",
  },
  {
    q: "O catálogo tem filmes legendados, dublados e grade infantil?",
    a: "Sim. A biblioteca sob demanda (VOD) separa filmes e séries dublados e legendados, além de seções dedicadas para desenhos, conteúdo kids, documentários e categoria Adulto (+18) protegida por senha opcional.",
  },
  {
    q: "Posso usar minha assinatura do GTV Player em mais de uma tela?",
    a: "Cada plano padrão garante uma conexão ativa por vez, podendo instalar o app na TV e no celular para alternar quando quiser. Se precisar de telas simultâneas, solicite pontos adicionais pelo WhatsApp.",
  },
  {
    q: "Como funciona a renovação dos planos mensal, trimestral, semestral ou anual?",
    a: "A renovação não tem fidelidade nem cobrança surpresa. Quando estiver perto do vencimento, basta chamar nossa equipe no WhatsApp para estender o acesso mantendo seus favoritos, histórico e categorias organizadas.",
  },
];
