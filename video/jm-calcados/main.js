// Composição do vídeo da JM Calçados: o catálogo de atacado e o sistema interno. Cada cena entra e sai
// numa linha do tempo do `motion`; a linha do tempo fica pausada e é posicionada por `window.__seek(t)`
// (render quadro a quadro).
import { animate } from 'motion'

const COPY = {
  'pt-BR': {
    catalog: 'Catálogo',
    order: 'Pedido',
    system: 'Sistema interno',
    finance: 'Financeiro',
    logistics: 'Logística',
    intro: 'Do catálogo de atacado <em>ao sistema da fábrica.</em>',
    showcase: '384 modelos, <em>em grade fechada.</em>',
    grades: 'Cada cor, <em>quantas grades quiser.</em>',
    whatsapp: 'O pedido chega pronto <em>no WhatsApp.</em>',
    whatsappNote: 'Cada vendedor tem o seu link, e o pedido cai no WhatsApp dele com um link de fotos para separar no estoque.',
    sell: 'A venda lançada <em>pelo celular.</em>',
    check: 'Pedido conferido, <em>recebimento lançado.</em>',
    summary: 'Comissões, fornecedores e <em>o resumo do dia.</em>',
    delivery: 'Coletas e entregas <em>na fila do motorista.</em>',
    outro: 'Do pedido do lojista <em>à entrega.</em>',
    browserSystem: 'JM Calçados · Sistema',
  },
  'en-US': {
    catalog: 'Catalog',
    order: 'Order',
    system: 'Internal system',
    finance: 'Finance',
    logistics: 'Logistics',
    intro: 'From the wholesale catalog <em>to the factory system.</em>',
    showcase: '384 models, <em>sold by the size run.</em>',
    grades: 'Every color, <em>as many size runs as needed.</em>',
    whatsapp: 'The order arrives ready <em>on WhatsApp.</em>',
    whatsappNote: 'Each sales rep has their own link; the order lands on their WhatsApp with a photo link for picking in the warehouse.',
    sell: 'Sales entered <em>from the phone.</em>',
    check: 'Orders checked, <em>payments logged.</em>',
    summary: 'Commissions, suppliers and <em>the daily summary.</em>',
    delivery: 'Pickups and deliveries <em>in the driver’s queue.</em>',
    outro: 'From the retailer’s order <em>to delivery.</em>',
    browserSystem: 'JM Calçados · System',
  },
}

const lang = new URLSearchParams(location.search).get('lang') === 'en-US' ? 'en-US' : 'pt-BR'
const t = COPY[lang]
document.documentElement.lang = lang

const phone = (name, cls = '') => `<div class="phone${cls && ` ${cls}`}"><div class="phone-view"><img src="./screens/${name}.jpg" alt="" /></div></div>`
const copy = (kicker, title, note = '') =>
  `<div class="copy"><p class="kicker">${kicker}</p><h1 class="title">${title}</h1>${note && `<p class="note">${note}</p>`}</div>`
const browser = (label, ...screens) =>
  `<div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span>${label}</span></div>` +
  `<div class="browser-view">${screens.map((s, i) => `<img${i ? ' class="over"' : ''} src="./screens/${s}.jpg" alt="" />`).join('')}</div></div>`
const center = (title, extra = '') =>
  `<div class="center"><img class="logo" src="./logo.png" alt="" /><h1 class="title">${title}</h1>${extra}</div>`

// A conversa em que o pedido chega: a mensagem é a que o catálogo gera para o pedido de exemplo
// (cliente e telefone fictícios). Montada aqui porque o WhatsApp não roda no emulador.
const chat = `<div class="phone"><div class="phone-view chat">
  <div class="chat-head"><img src="./logo.png" alt="" /><div><b>JM Calçados</b><small>${lang === 'en-US' ? 'sales rep' : 'vendedor'}</small></div></div>
  <div class="chat-body">
    <div class="bubble">
      <p><b>Pedido JM-1712-65N</b> · catálogo JM Calçados</p>
      <p>Ver com fotos: <u>jm-atacado.lgnk.com.br/separar/#JM-1712-65N…</u></p>
      <p class="gap">Cliente: Marina Souza<br />Loja: Sapataria Aurora<br />Cidade: Divinópolis / MG<br />Pagamento: Pix (aguardo a chave)<br />Se faltar alguma cor: me avise antes de fechar</p>
      <p class="gap"><b>Âmbar Lux</b> · R$ 10,50 o par<br />• AL-01 Marinho — 2 grades (24 pares)<br />• AL-02 Rosa — 1 grade (12 pares)<br />• AL-04 Vermelha — 1 grade (12 pares)<br />• AL-05 Preta — 1 grade (12 pares)</p>
      <p class="gap"><b>Glitter</b> · R$ 8,50 o par<br />• GL-01 Lilás — 1 grade (12 pares)<br />• GL-03 Areia — 2 grades (24 pares)</p>
      <p class="gap"><b>Total: 96 pares · R$ 936,00</b><br />(8 grades)</p>
      <span class="time">10:42 <svg viewBox="0 0 18 11" width="16" height="10"><path d="M1 6l3 3 6-7M7 9l1 0 6-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </div>
  </div>
  <div class="chat-input"><span></span><i></i></div>
</div></div>`

/** [id, html, início (s), fim (s)] */
const SCENES = [
  ['intro', center(t.intro), 0, 2.8],
  ['vitrine', copy(t.catalog, t.showcase) + browser('jm-atacado.lgnk.com.br', 'inicio', 'catalogo'), 2.8, 7],
  ['grades', copy(t.catalog, t.grades) + `<div class="phones">${phone('grades')}${phone('pedido')}</div>`, 7, 10.8],
  ['whatsapp', copy(t.order, t.whatsapp, t.whatsappNote) + `<div class="phones">${chat}${phone('separar')}</div>`, 10.8, 15.4],
  ['vender', copy(t.system, t.sell) + `<div class="phones">${phone('nova-venda', 'tall')}${phone('minhas-vendas')}</div>`, 15.4, 19.6],
  ['conferir', copy(t.finance, t.check) + browser(t.browserSystem, 'conferir', 'receber'), 19.6, 23.6],
  ['resumo', copy(t.finance, t.summary) + browser(t.browserSystem, 'resumo', 'comissoes', 'fornecedores'), 23.6, 28],
  ['entregas', copy(t.logistics, t.delivery) + browser(t.browserSystem, 'entregas') + phone('fila', 'mini'), 28, 31.8],
  ['outro', center(t.outro, '<p class="url">jm-atacado.lgnk.com.br</p><p class="stack">Next.js · React · TypeScript · Firebase · shadcn/ui</p>'), 31.8, 35.2],
]

const stage = document.getElementById('stage')
stage.innerHTML = SCENES.map(([id, html]) => `<section class="scene" id="${id}">${html}</section>`).join('')

const ease = [0.22, 1, 0.36, 1]
const inOut = [0.65, 0, 0.35, 1]
const sequence = []
const at = (id) => SCENES.find((s) => s[0] === id)[2]

for (const [id, , start, end] of SCENES) {
  const root = `#${id}`
  const last = id === 'outro'
  sequence.push([root, { opacity: [0, 1] }, { at: start, duration: 0.45 }])
  sequence.push([`${root} .kicker`, { opacity: [0, 1], x: [-24, 0] }, { at: start + 0.1, duration: 0.5, ease }])
  sequence.push([`${root} .title`, { opacity: [0, 1], y: [28, 0] }, { at: start + 0.2, duration: 0.6, ease }])
  if (document.querySelector(`${root} .note`)) {
    sequence.push([`${root} .note`, { opacity: [0, 1], y: [16, 0] }, { at: start + 0.6, duration: 0.6, ease }])
  }

  if (document.querySelector(`${root} .phones`)) {
    document.querySelectorAll(`${root} .phones .phone`).forEach((_, i) => {
      sequence.push([
        `${root} .phones .phone:nth-child(${i + 1})`,
        { opacity: [0, 1], y: [90, i === 0 ? 0 : 36], rotate: [i === 0 ? -4 : 4, 0] },
        { at: start + 0.25 + i * 0.18, duration: 0.8, ease },
      ])
    })
    // Deriva lenta enquanto a cena está parada
    sequence.push([`${root} .phones`, { x: [0, -18] }, { at: start, duration: end - start, ease: 'linear' }])
  }

  if (document.querySelector(`${root} .browser`)) {
    sequence.push([`${root} .browser`, { opacity: [0, 1], x: [80, 0] }, { at: start + 0.2, duration: 0.8, ease }])
    sequence.push([`${root} .browser`, { x: [0, -14] }, { at: start + 1, duration: end - start - 1, ease: 'linear' }])
  }

  if (id === 'intro' || id === 'outro') {
    sequence.push([`${root} .logo`, { opacity: [0, 1], scale: [0.6, 1], rotate: [-8, 0] }, { at: start + 0.05, duration: 0.7, ease }])
    sequence.push([`${root} .url`, { opacity: [0, 1] }, { at: start + 0.7, duration: 0.5 }])
    sequence.push([`${root} .stack`, { opacity: [0, 1] }, { at: start + 0.9, duration: 0.5 }])
  }

  if (!last) sequence.push([root, { opacity: [1, 0] }, { at: end - 0.4, duration: 0.4 }])
}

// O pedido chega: a mensagem sobe na conversa.
sequence.push(['#whatsapp .bubble', { opacity: [0, 1], y: [40, 0], scale: [0.96, 1] }, { at: at('whatsapp') + 1, duration: 0.6, ease }])

// Celular do motorista entra por cima da tela de entregas.
sequence.push(['#entregas .mini', { opacity: [0, 1], y: [80, 0], rotate: [-5, -2] }, { at: at('entregas') + 0.9, duration: 0.8, ease }])

// Resumo: as comissões e depois os fornecedores entram por cima.
sequence.push(['#resumo .browser-view img:nth-child(2)', { opacity: [0, 1] }, { at: at('resumo') + 1.8, duration: 0.5 }])
sequence.push(['#resumo .browser-view img:nth-child(3)', { opacity: [0, 1] }, { at: at('resumo') + 3, duration: 0.5 }])
// Conferir: aproxima o pedido aberto e o "a receber" entra por cima.
sequence.push(['#conferir .browser-view img:not(.over)', { scale: [1, 1.25] }, { at: at('conferir') + 0.9, duration: 1.6, ease }])
sequence.push(['#conferir .browser-view .over', { opacity: [0, 1] }, { at: at('conferir') + 2.4, duration: 0.5 }])

let controls
window.__duration = SCENES.at(-1)[3]
// Capa: o pedido chegando no WhatsApp, ao lado da separação com fotos.
window.__poster = 13.4
window.__seek = (time) => {
  controls.time = time
}
// As rolagens dependem da altura das capturas, então a linha do tempo só fecha com as imagens decodificadas.
window.__ready = Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode().catch(() => {}))]).then(() => {
  const img = (selector) => document.querySelector(selector)
  // Catálogo: a capa dá lugar à grade de modelos, que rola.
  const cat = img('#vitrine .browser-view .over')
  const catScroll = 704 * (cat.naturalHeight / cat.naturalWidth) - 440
  sequence.push(['#vitrine .browser-view .over', { opacity: [0, 1] }, { at: at('vitrine') + 1.3, duration: 0.5 }])
  sequence.push(['#vitrine .browser-view .over', { y: [0, -catScroll * 0.75] }, { at: at('vitrine') + 1.9, duration: 2, ease: inOut }])
  // Nova venda: rola dos itens até o total e o "Finalizar venda" (a 78% da altura da captura).
  const nv = img('#vender .tall img')
  const nvHeight = 282 * (nv.naturalHeight / nv.naturalWidth)
  sequence.push(['#vender .tall img', { y: [0, -(0.78 * nvHeight - 634)] }, { at: at('vender') + 1.4, duration: 2.2, ease: inOut }])

  controls = animate(sequence)
  controls.pause()
  // Pré-visualização no navegador: ?play toca em tempo real.
  if (new URLSearchParams(location.search).has('play')) controls.play()
})
