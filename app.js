/* Studo · App da escola — protótipo para instalar pelo link
   Studio 32 · dados de exemplo, salvos só neste celular */
(function () {
  'use strict';
  const KEY = 'studo-app-demo-v1';
  const ESCOLA = 'Colégio Horizonte';

  // ---------- datas ----------
  const now = new Date();
  const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const dueMonth = now.getDate() > 10 ? (now.getMonth() + 1) % 12 : now.getMonth();
  const dueYear = now.getDate() > 10 && now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
  const DUE = `10/${String(dueMonth + 1).padStart(2, '0')}`;
  const MES_DUE = MESES[dueMonth];
  const ANO_REMAT = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear();
  const hora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const hojeCurto = () => new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ini = (n) => n.split(' ').slice(0, 2).map((p) => p[0]).join('');

  // ---------- estado ----------
  const fresh = () => ({ role: null, route: 'home', paid: false, autorizado: null, read: {}, remat: { done: false, step: 1, plano: 1 }, notif: { fin: true, recados: true, notas: true },
    prof: { turma: '5º ano B', faltas: { '5º ano B': ['Daniel Oliveira', 'Heitor Lima'], '7º ano B': [] }, chamadaSalva: {}, notas: {}, diario: [
      { d: 'Ontem', t: 'Frações equivalentes: exercícios 4 a 12 da página 87. Correção em dupla.' },
      { d: 'Segunda', t: 'Introdução a frações com material concreto (pizza de papel).' }] } });
  let S; try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { S = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  // ---------- ícones ----------
  const I = {
    home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    more: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    chevD: '<path d="m6 9 6 6 6-6"/>', chevR: '<path d="m9 18 6-6-6-6"/>', back: '<path d="m15 18-6-6 6-6"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>', checkc: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    pix: '<path d="m12 2 4.5 4.5-4.5 4.5-4.5-4.5z"/><path d="m12 13 4.5 4.5L12 22l-4.5-4.5z"/><path d="m2 12 4.5-4.5L11 12l-4.5 4.5z"/><path d="m13 12 4.5-4.5L22 12l-4.5 4.5z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/>',
    wa: '<path d="M3 21l1.7-5.1A8.5 8.5 0 1 1 8.2 19.3z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  };
  const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24">${I[n] || ''}</svg>`;
  const LOGO = '<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#E8833A"/><path d="M10 26a10 10 0 0 1 20 0z" fill="#fff"/><path d="M7 30h26" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>';

  // ---------- dados de exemplo ----------
  const RECADOS = [
    { id: 1, titulo: 'Reunião de pais e mestres', quando: 'Sexta, 05/12, às 19h · Auditório', tipo: 'evento', novo: true, texto: 'Vamos apresentar o balanço do ano, o calendário de ' + ANO_REMAT + ' e conversar sobre a passagem do 5º para o 6º ano. Contamos com você!' },
    { id: 2, titulo: 'Passeio ao Museu de Ciências', quando: 'Quarta, 03/12 · saída às 8h, volta às 12h', tipo: 'autorizacao', texto: 'A turma do 5º ano vai ao Museu de Ciências. O transporte e o lanche estão incluídos. Precisamos da sua autorização até segunda-feira.' },
    { id: 3, titulo: 'Boletim do 3º trimestre disponível', quando: 'Publicado ontem pela coordenação', tipo: 'boletim', texto: 'As notas do 3º trimestre já estão na aba Boletim.' },
    { id: 4, titulo: 'Semana da Consciência Negra', quando: 'Publicado há 1 semana', tipo: 'info', texto: 'Programação especial com apresentações das turmas. A do 5º ano B será na quinta, às 10h.' },
    { id: 5, titulo: 'Campanha do agasalho', quando: 'Publicado há 2 semanas', tipo: 'info', texto: 'Doações na portaria até o fim do mês. Obrigado a todas as famílias que já participaram!' },
  ];
  const BOLETIM = {
    disc: ['Português', 'Matemática', 'Ciências', 'História', 'Geografia', 'Inglês', 'Arte', 'Educação Física'],
    t: [[8.0, 7.2, 8.8, 7.9, 7.4, 9.0, 9.5, 10], [8.3, 7.6, 9.1, 8.0, 7.2, 9.1, 9.3, 10], [8.5, 7.8, 9.0, 8.2, 7.5, 9.3, 9.5, 10]],
  };
  const TURMAS = {
    '5º ano B': ['Alice Ferreira', 'Bruno Costa', 'Camila Duarte', 'Daniel Oliveira', 'Elisa Martins', 'Felipe Gomes', 'Giovanna Ribeiro', 'Heitor Lima', 'Isabela Rocha', 'João Pedro Alves', 'Laura Teixeira', 'Lucas Souza', 'Manuela Prado', 'Miguel Santos', 'Rafael Cardoso', 'Sofia Nascimento', 'Theo Barbosa', 'Valentina Dias'],
    '7º ano B': ['Ana Luiza Moreira', 'Arthur Freitas', 'Beatriz Pinto', 'Caio Monteiro', 'Cecília Araújo', 'Davi Batista', 'Enzo Rezende', 'Helena Silveira', 'Lívia Cavalcanti', 'Lorenzo Pereira', 'Mariana Gomes', 'Matheus Almeida', 'Nicolas Ribeiro', 'Pedro Rocha', 'Rebeca Lima', 'Samuel Costa', 'Yasmin Ferreira'],
  };

  // ---------- QR de demonstração (desenho, não é um Pix real) ----------
  function fakeQR() {
    let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const N = 29; let cells = '';
    const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#1A2233"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#1A2233"/>`;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const inF = (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
      if (!inF && r() > 0.52) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    return `<svg class="qr" viewBox="-1 -1 ${N + 2} ${N + 2}" shape-rendering="crispEdges"><rect x="-1" y="-1" width="${N + 2}" height="${N + 2}" fill="#fff"/><g fill="#1A2233">${cells}</g>${finder(0, 0)}${finder(N - 7, 0)}${finder(0, N - 7)}</svg>`;
  }
  const PIX = '00020126580014br.gov.bcb.pix0136studo-demo-colegio-horizonte-lucas52040000530398654069 00.00'.replace(' ', '') + '5802BR5917COLEGIO HORIZONTE6008SALVADOR62070503***6304D3A1';

  // ---------- telas: responsável ----------
  const V = {};
  const hero = (inner) => `<div class="hero"><div class="hero-top"><div class="brand-row"><div class="logo">${LOGO}</div>${ESCOLA}</div><button class="icon-btn" data-a="go" data-r="recados">${ic('bell')}${unread() ? '<span class="dot"></span>' : ''}</button></div>${inner}</div>`;
  const plain = (title, sub, backTo) => `<div class="top-plain">${backTo ? `<button class="back" data-a="go" data-r="${backTo}">${ic('back')}</button>` : ''}<div><h2>${title}</h2>${sub ? `<small>${sub}</small>` : ''}</div></div>`;
  const unread = () => RECADOS.filter((r) => !S.read[r.id] && (r.novo || r.tipo === 'autorizacao') && !(r.tipo === 'autorizacao' && S.autorizado)).length;

  V.home = () => `${hero(`<div class="hello">Olá, Mariana</div><button class="chip" data-a="filho">Lucas · 5º ano B ${ic('chevD', 'sm')}</button>`)}
    <div class="content">
      <div class="card">${S.paid
        ? `<div class="between"><span class="muted small b">Mensalidade de ${MES_DUE}</span><span class="pill green">${ic('check', 'sm')}Paga</span></div><div class="big">${brl(900)}</div><div class="row muted small">${ic('checkc', 'sm')}Pago pelo Pix hoje. O comprovante está no Financeiro.</div>`
        : `<div class="between"><span class="muted small b">Mensalidade de ${MES_DUE}</span><span class="pill brand">Vence ${DUE}</span></div><div class="big">${brl(900)}</div>
        <div class="row"><button class="btn primary" style="flex:1" data-a="pix">${ic('pix', 'sm')}Pagar com Pix</button><button class="btn ghost" data-a="boleto">Boleto</button></div>`}</div>
      ${S.remat.done ? '' : `<button class="banner" data-a="go" data-r="remat"><span class="ib">${ic('file')}</span><span style="flex:1"><b>Rematrícula ${ANO_REMAT} aberta</b><small>Garanta a vaga do Lucas em 3 minutos</small></span>${ic('chevR')}</button>`}
      <div class="card"><div class="card-t"><h3>Recados</h3><button data-a="go" data-r="recados">Ver todos</button></div>
        ${RECADOS.slice(0, 3).map(recRow).join('')}</div>
      <div class="card"><div class="card-t"><h3>Próximos dias</h3></div>${agenda().slice(0, 3).join('')}</div>
    </div>`;
  function recRow(r) {
    const right = r.tipo === 'autorizacao'
      ? (S.autorizado ? '<span class="pill green">Autorizado</span>' : `<button class="btn ghost sm" data-a="autorizar">Autorizar</button>`)
      : r.novo && !S.read[r.id] ? '<span class="pill accent">Novo</span>' : '';
    const sub = r.tipo === 'autorizacao' && !S.autorizado ? '<small style="color:var(--accent);font-weight:700">Autorização pendente</small>' : `<small>${r.quando}</small>`;
    return `<div class="list-row" data-a="recado" data-id="${r.id}" style="cursor:pointer"><div class="grow"><b>${r.titulo}</b>${sub}</div>${right}</div>`;
  }
  function agenda() {
    const ev = [['05', 'dez', 'Reunião de pais e mestres', '19h · Auditório'], ['10', 'dez', 'Vencimento da mensalidade', S.paid ? 'Já paga' : brl(900)], ['12', 'dez', 'Encerramento do 5º ano', '10h · Quadra'], ['15', 'dez', 'Fim do desconto da rematrícula', '5% à vista'], ['19', 'dez', 'Último dia de aula', 'Férias até 02/02']];
    return ev.map(([d, m, t, s]) => `<div class="event"><div class="date"><b>${d}</b><small>${m}</small></div><div><b class="small" style="display:block;font-size:14.5px">${t}</b><small class="muted">${s}</small></div></div>`);
  }

  V.fin = () => {
    const months = []; for (let m = 0; m < 12; m++) months.push(m);
    return `${plain('Financeiro', 'Lucas · 5º ano B')}<div class="content flat">
      <div class="card"><div class="kv"><div><small>Próxima mensalidade</small><b>${S.paid ? 'Em dia' : brl(900)}</b></div><div><small>Vencimento</small><b>${S.paid ? '—' : DUE}</b></div></div>
        ${S.paid ? '' : `<button class="btn primary block" style="margin-top:12px" data-a="pix">${ic('pix', 'sm')}Pagar com Pix</button>`}</div>
      <div class="card"><div class="card-t"><h3>Mensalidades ${dueYear}</h3></div><table class="tbl">
        ${months.map((m) => { const st = m < dueMonth || (m === dueMonth && S.paid) ? 'pago' : m === dueMonth ? 'aberto' : 'futuro';
          return `<tr><td>${cap(MESES[m])}</td><td>${brl(900)}</td><td class="r">${st === 'pago' ? '<span class="pill green">Pago</span>' : st === 'aberto' ? '<span class="pill brand">Vence ' + DUE + '</span>' : '<span class="muted small">A vencer</span>'}</td></tr>`; }).join('')}
      </table></div>
      <div class="card"><div class="list-row" data-a="toast" data-t="Declaração enviada para o seu e-mail"><div class="ib">${ic('download')}</div><div class="grow"><b>Declaração para o Imposto de Renda</b><small>Valores pagos em ${now.getFullYear()}</small></div>${ic('chevR')}</div>
        <div class="list-row" data-a="toast" data-t="Contrato aberto em PDF"><div class="ib">${ic('file')}</div><div class="grow"><b>Contrato ${now.getFullYear()}</b><small>Assinado digitalmente</small></div>${ic('chevR')}</div></div>
    </div>`;
  };

  V.recados = () => `${plain('Recados', 'Comunicados oficiais da escola')}<div class="content flat"><div class="card">${RECADOS.map(recRow).join('')}</div></div>`;
  V.recado = (id) => {
    const r = RECADOS.find((x) => x.id === +id); S.read[r.id] = true; save();
    return `${plain(r.titulo, r.quando, 'recados')}<div class="content flat"><div class="card"><p style="font-size:15.5px;line-height:1.6">${r.texto}</p><div class="muted small" style="margin-top:14px">Coordenação · ${ESCOLA}</div></div>
      ${r.tipo === 'autorizacao' ? (S.autorizado ? `<div class="card row"><span class="pill green">${ic('check', 'sm')}Autorizado</span><span class="small muted">por Mariana Souza · ${S.autorizado}</span></div>` : `<button class="btn accent block" data-a="autorizar">${ic('pen', 'sm')}Autorizar a participação do Lucas</button>`) : ''}
      ${r.tipo === 'evento' ? `<button class="btn ghost block" data-a="toast" data-t="Evento salvo na agenda do celular">${ic('cal', 'sm')}Adicionar à minha agenda</button>` : ''}
      ${r.tipo === 'boletim' ? `<button class="btn primary block" data-a="go" data-r="boletim">${ic('book', 'sm')}Ver boletim</button>` : ''}</div>`;
  };

  let tri = 2;
  V.boletim = () => {
    const notas = BOLETIM.t[tri]; const media = notas.reduce((a, b) => a + b, 0) / notas.length;
    const f = 96; const C = 2 * Math.PI * 40;
    return `${plain('Boletim', 'Lucas · 5º ano B · ' + now.getFullYear())}<div class="content flat">
      <div class="seg">${['1º tri', '2º tri', '3º tri'].map((t, k) => `<button class="${k === tri ? 'on' : ''}" data-a="tri" data-k="${k}">${t}</button>`).join('')}</div>
      <div class="card row" style="gap:16px"><svg class="ring" viewBox="0 0 96 96"><circle cx="48" cy="48" r="40" fill="none" stroke="#EEF1F6" stroke-width="9"/><circle cx="48" cy="48" r="40" fill="none" stroke="var(--green)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C * f / 100} ${C}" transform="rotate(-90 48 48)"/><text x="48" y="54" text-anchor="middle" font-size="19" font-weight="800" fill="#1A2233">${f}%</text></svg>
        <div><div class="muted small b">Frequência no ano</div><div style="font-size:15px;margin-top:2px"><b>7 faltas</b> em 180 dias letivos</div><div class="muted small" style="margin-top:6px">Média do trimestre: <b style="color:var(--ink)">${media.toLocaleString('pt-BR', { maximumFractionDigits: 1, minimumFractionDigits: 1 })}</b></div></div></div>
      <div class="card"><table class="tbl"><thead><tr><th>Disciplina</th><th class="r">Nota</th></tr></thead><tbody>
        ${BOLETIM.disc.map((d, k) => `<tr><td>${d}</td><td class="r"><b style="color:${notas[k] < 6 ? 'var(--red)' : 'var(--ink)'}">${notas[k].toLocaleString('pt-BR', { minimumFractionDigits: 1 })}</b></td></tr>`).join('')}
      </tbody></table></div>
      <button class="btn ghost block" data-a="toast" data-t="Boletim salvo em PDF">${ic('download', 'sm')}Baixar boletim em PDF</button>
    </div>`;
  };

  V.mais = () => `${plain('Mais', 'Mariana Souza · responsável')}<div class="content flat">
    <div class="card">
      <div class="list-row" data-a="go" data-r="agenda"><div class="ib">${ic('cal')}</div><div class="grow"><b>Agenda da escola</b><small>Eventos, provas e feriados</small></div>${ic('chevR')}</div>
      <div class="list-row" data-a="go" data-r="remat"><div class="ib accent">${ic('file')}</div><div class="grow"><b>Rematrícula ${ANO_REMAT}</b><small>${S.remat.done ? 'Contrato assinado' : 'Aberta até 15/12 com desconto'}</small></div>${ic('chevR')}</div>
      <div class="list-row" data-a="toast" data-t="Abrindo conversa com a secretaria"><div class="ib green">${ic('wa')}</div><div class="grow"><b>Falar com a secretaria</b><small>Seg. a sex., das 7h às 18h</small></div>${ic('chevR')}</div>
    </div>
    <div class="card"><div class="card-t"><h3>Notificações</h3></div>
      ${[['fin', 'Mensalidades e Pix'], ['recados', 'Recados e autorizações'], ['notas', 'Notas e frequência']].map(([k, n]) => `<div class="between" style="padding:9px 0"><span>${n}</span><button class="switch ${S.notif[k] ? 'on' : ''}" data-a="notif" data-k="${k}" aria-label="${n}"></button></div>`).join('')}
    </div>
    <div class="card"><div class="list-row" data-a="sair"><div class="ib">${ic('logout')}</div><div class="grow"><b>Trocar de perfil</b><small>Voltar à tela inicial da demonstração</small></div></div>
      <div class="list-row" data-a="reset"><div class="ib">${ic('info')}</div><div class="grow"><b>Restaurar demonstração</b><small>Volta a mensalidade, recados e rematrícula ao início</small></div></div></div>
    <div class="muted small" style="text-align:center;margin-top:6px">App da escola feito com Studo · por Studio 32</div>
  </div>`;
  V.agenda = () => `${plain('Agenda', ESCOLA, 'mais')}<div class="content flat"><div class="card">${agenda().join('')}</div></div>`;

  // ---------- rematrícula ----------
  const PLANOS = [
    { t: '12 parcelas no boleto ou Pix', p: '12 × ' + brl(972), n: 'Vencimento todo dia 10, de janeiro a dezembro', s: '12× de R$ 972,00' },
    { t: 'À vista com 5% de desconto', p: brl(11080.8), n: 'Pagamento até 15/01/' + ANO_REMAT, tag: 'Economia de R$ 583,20', s: 'à vista, R$ 11.080,80' },
    { t: 'Débito automático no cartão', p: '12 × ' + brl(972), n: 'Sem se preocupar com vencimento', s: '12× no cartão' },
  ];
  V.remat = () => {
    const st = S.remat.step;
    if (S.remat.done) return `${plain('Rematrícula ' + ANO_REMAT, 'Lucas vai para o 6º ano', 'home')}<div class="success"><div class="big-ok">${ic('check')}</div><h2 style="font-size:22px;font-weight:800">Vaga garantida!</h2><p class="muted" style="margin:8px 0 20px">O contrato de ${ANO_REMAT} foi assinado e uma cópia foi para o seu e-mail.</p>
      <div class="card" style="width:100%;text-align:left"><div class="kv"><div><small>Plano</small><b style="font-size:15px">${PLANOS[S.remat.plano].s}</b></div><div><small>Assinado em</small><b style="font-size:15px">${S.remat.quando || hojeCurto()}</b></div></div></div>
      <button class="btn primary block" data-a="go" data-r="home">Voltar ao início</button></div>`;
    const head = `${plain('Rematrícula ' + ANO_REMAT, 'Lucas · vai para o 6º ano', st > 1 ? '' : 'home')}<div class="content flat">
      <div class="between small"><span class="b">Passo ${st} de 4</span><span class="muted">${['Dados do aluno', 'Responsável financeiro', 'Plano de pagamento', 'Contrato e assinatura'][st - 1]}</span></div><div class="steps"><i style="width:${st * 25}%"></i></div>`;
    const backBtn = st > 1 ? `<button class="btn ghost" data-a="rStep" data-d="-1">Voltar</button>` : '';
    if (st === 1) return head + `<div class="card" style="margin-top:14px"><div class="card-t"><h3>Dados do aluno</h3></div><table class="tbl">
      <tr><td class="muted">Nome</td><td class="r b">Lucas Souza</td></tr><tr><td class="muted">Nascimento</td><td class="r b">14/03/2015</td></tr><tr><td class="muted">Série em ${ANO_REMAT}</td><td class="r b">6º ano · manhã</td></tr><tr><td class="muted">Alergias</td><td class="r b">Nenhuma</td></tr></table></div>
      <button class="btn primary block" data-a="rStep" data-d="1">Está tudo certo</button><button class="btn ghost block" style="margin-top:8px" data-a="toast" data-t="A secretaria vai entrar em contato">Preciso corrigir algo</button></div>`;
    if (st === 2) return head + `<div class="check-row" style="margin-top:14px"><span class="ok">${ic('check', 'sm')}</span><div><b class="small" style="font-size:14px">Dados do aluno</b><div class="muted small">Confirmados</div></div></div>
      <div class="card"><div class="card-t"><h3>Responsável financeiro</h3></div><table class="tbl"><tr><td class="muted">Nome</td><td class="r b">Mariana Souza</td></tr><tr><td class="muted">CPF</td><td class="r b">***.482.115-**</td></tr><tr><td class="muted">WhatsApp</td><td class="r b">(71) 99812-4410</td></tr><tr><td class="muted">E-mail</td><td class="r b">mariana.souza@email.com</td></tr></table></div>
      <div class="row">${backBtn}<button class="btn primary" style="flex:1" data-a="rStep" data-d="1">Confirmar</button></div></div>`;
    if (st === 3) return head + `<div class="check-row" style="margin-top:14px"><span class="ok">${ic('check', 'sm')}</span><div><b style="font-size:14px">Dados do aluno</b><div class="muted small">Confirmados</div></div></div>
      <div class="check-row"><span class="ok">${ic('check', 'sm')}</span><div><b style="font-size:14px">Responsável financeiro</b><div class="muted small">Mariana Souza</div></div></div>
      <h3 style="font-size:17px;font-weight:800;margin:16px 0 10px">Como você quer pagar?</h3>
      ${PLANOS.map((p, k) => `<button class="opt ${S.remat.plano === k ? 'on' : ''}" data-a="plano" data-k="${k}"><span class="rd"></span><span style="flex:1"><b>${p.t}</b><div class="price">${p.p}</div><small class="muted">${p.n}</small>${p.tag ? `<div><span class="pill green" style="margin-top:6px">${p.tag}</span></div>` : ''}</span></button>`).join('')}
      <div class="between small" style="margin:6px 2px 12px"><span class="muted">Você escolheu</span><b>${PLANOS[S.remat.plano].s}</b></div>
      <div class="row">${backBtn}<button class="btn primary" style="flex:1" data-a="rStep" data-d="1">Continuar para o contrato</button></div></div>`;
    return head + `<h3 style="font-size:17px;font-weight:800;margin:16px 0 10px">Contrato ${ANO_REMAT}</h3>
      <div class="contract"><p><b>CONTRATANTE:</b> Mariana Souza. <b>CONTRATADA:</b> ${ESCOLA}.</p><p><b>Cláusula 1ª.</b> A CONTRATADA prestará serviços educacionais ao aluno Lucas Souza no 6º ano do Ensino Fundamental, no ano letivo de ${ANO_REMAT}.</p><p><b>Cláusula 2ª.</b> A anuidade será paga conforme o plano escolhido: ${PLANOS[S.remat.plano].s}.</p><p><b>Cláusula 3ª.</b> Os dados do aluno e da família serão tratados conforme a LGPD.</p><p class="muted">Modelo de demonstração. O texto final é o contrato da escola.</p></div>
      <label class="agree"><input type="checkbox" id="agree"> Li e concordo com o contrato de prestação de serviços educacionais.</label>
      <div class="between small" style="margin-bottom:6px"><b>Assine com o dedo</b><button class="b" style="color:var(--brand)" data-a="limpar">Limpar</button></div>
      <canvas class="sign" id="sign"></canvas>
      <div class="row" style="margin-top:14px">${backBtn}<button class="btn primary" style="flex:1" data-a="assinar">${ic('pen', 'sm')}Assinar contrato</button></div>
      <div class="muted small" style="text-align:center;margin-top:10px">Assinatura digital pelo celular, sem ir à escola</div></div>`;
  };

  // ---------- telas: professor ----------
  V.pChamada = () => {
    const t = S.prof.turma, list = TURMAS[t], faltas = S.prof.faltas[t] || [];
    const salva = S.prof.chamadaSalva[t];
    return `<div class="hero" style="padding-bottom:22px"><div class="hero-top"><div class="brand-row"><div class="logo">${LOGO}</div><span>Prof. Ricardo<br><small style="font-weight:500;opacity:.75">${ESCOLA}</small></span></div><button class="icon-btn" data-a="sair">${ic('logout')}</button></div>
      <div class="hello">Chamada</div><div class="small" style="opacity:.8;margin-top:2px">${t} · Matemática · Hoje, 07:30</div>
      <div class="row" style="margin-top:12px"><span class="chip" style="margin:0">${list.length - faltas.length} presentes</span><span class="chip" style="margin:0;background:#FCE3DF;color:var(--red)">${faltas.length} ${faltas.length === 1 ? 'falta' : 'faltas'}</span><button class="chip" style="margin:0 0 0 auto" data-a="turma">${t} ${ic('chevD', 'sm')}</button></div></div>
    <div class="content flat"><div class="muted small" style="margin:0 2px 8px">Toque no status para marcar falta</div><div class="card" style="padding:6px 16px">
      ${list.map((n) => { const f = faltas.includes(n); return `<div class="stu"><span class="av">${ini(n)}</span><span class="nm">${n}</span><button class="toggle-pf ${f ? 'f' : ''}" data-a="pf" data-n="${esc(n)}">${f ? 'Falta' : 'Presente'}</button></div>`; }).join('')}
    </div>
    ${salva ? `<button class="btn done block" disabled>${ic('check', 'sm')}Chamada salva às ${salva}</button>` : `<button class="btn primary block" data-a="salvarChamada">Salvar chamada</button>`}</div>`;
  };
  V.pNotas = () => {
    const t = S.prof.turma, list = TURMAS[t]; const notas = S.prof.notas[t] || {};
    return `${plain('Lançar notas', t + ' · Matemática · Prova 3')}<div class="content flat"><div class="card" style="padding:6px 16px">
      ${list.map((n, k) => `<div class="stu"><span class="av">${ini(n)}</span><span class="nm">${n}</span><input class="grade" inputmode="decimal" data-g="${esc(n)}" value="${notas[n] ?? ''}" placeholder="—"></div>`).join('')}
    </div><button class="btn primary block" data-a="salvarNotas">Publicar notas no boletim</button><div class="muted small" style="text-align:center;margin-top:8px">As famílias recebem aviso no app assim que você publicar</div></div>`;
  };
  V.pDiario = () => `${plain('Diário de classe', S.prof.turma + ' · Matemática')}<div class="content flat">
    <div class="card"><span class="lbl" style="margin-top:0">Conteúdo da aula de hoje</span><textarea class="ta" id="diario" placeholder="O que foi trabalhado em sala, tarefa de casa..."></textarea><button class="btn primary block" style="margin-top:10px" data-a="salvarDiario">Registrar aula</button></div>
    <div class="card"><div class="card-t"><h3>Aulas anteriores</h3></div>${S.prof.diario.map((d) => `<div class="list-row"><div class="ib">${ic('book', 'sm')}</div><div class="grow"><b style="font-size:14px">${esc(d.d)}</b><small style="font-size:13.5px;color:var(--ink)">${esc(d.t)}</small></div></div>`).join('')}</div></div>`;
  V.pRecado = () => `${plain('Recado para a turma', S.prof.turma + ' · ' + TURMAS[S.prof.turma].length + ' famílias')}<div class="content flat"><div class="card">
    <span class="lbl" style="margin-top:0">Título</span><input class="inp" id="rTit" placeholder="Ex.: Trazer régua e compasso amanhã">
    <span class="lbl">Mensagem</span><textarea class="ta" id="rTxt" placeholder="Escreva o recado para as famílias"></textarea>
    <button class="btn primary block" style="margin-top:12px" data-a="enviarRecado">${ic('send', 'sm')}Enviar para a turma</button></div>
    <div class="muted small" style="text-align:center">O recado passa pela coordenação antes de chegar às famílias</div></div>`;

  // ---------- entrada ----------
  let deferredPrompt = null;
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function installBox() {
    if (isStandalone()) return '';
    if (deferredPrompt) return `<div class="install"><b>Instale o app no seu celular</b><div style="margin:6px 0 10px">Ele fica na tela inicial, como qualquer outro aplicativo.</div><button class="btn accent block" data-a="instalar">${ic('download', 'sm')}Instalar app</button></div>`;
    if (isIOS()) return `<div class="install"><b>Para instalar no iPhone</b><div style="margin-top:6px">Toque em ${ic('share', 'sm')} <b>Compartilhar</b> no Safari e depois em <b>Adicionar à Tela de Início</b>.</div></div>`;
    if (/android/i.test(navigator.userAgent)) return `<div class="install"><b>Para instalar no Android</b><div style="margin-top:6px">No Chrome, toque no menu <b>⋮</b> e depois em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</div></div>`;
    return '';
  }
  V.welcome = () => `<div class="welcome"><div class="logo">${LOGO}</div><h1>${ESCOLA}</h1><p>O app da escola: mensalidade, recados, boletim e rematrícula na palma da mão.</p>
    <div style="margin-top:28px;font-size:13px;font-weight:700;color:#C9D4E5;text-transform:uppercase;letter-spacing:.06em">Entrar na demonstração como</div>
    <button class="who" data-a="entrar" data-r="resp"><span class="av">MS</span><span style="flex:1"><b>Responsável</b><small>Mariana, mãe do Lucas · 5º ano B</small></span>${ic('chevR')}</button>
    <button class="who" data-a="entrar" data-r="prof"><span class="av">RA</span><span style="flex:1"><b>Professor</b><small>Ricardo · Matemática</small></span>${ic('chevR')}</button>
    ${installBox()}
    <div class="powered">Demonstração com dados de exemplo<br>Studo · por Studio 32</div></div>`;

  // ---------- render ----------
  const TABS_R = [['home', 'Início', 'home'], ['fin', 'Financeiro', 'card'], ['recados', 'Recados', 'msg'], ['boletim', 'Boletim', 'book'], ['mais', 'Mais', 'more']];
  const TABS_P = [['pChamada', 'Chamada', 'users'], ['pNotas', 'Notas', 'star'], ['pDiario', 'Diário', 'list'], ['pRecado', 'Recado', 'msg']];
  const root = () => document.getElementById('phone');
  function render(keepScroll) {
    const sc = document.querySelector('.screen'); const top = keepScroll && sc ? sc.scrollTop : 0;
    if (!S.role) { root().innerHTML = `<div class="screen">${V.welcome()}</div><div id="layer"></div>`; return; }
    const [route, arg] = S.route.split(':');
    const tabs = S.role === 'prof' ? TABS_P : TABS_R;
    const view = V[route] ? V[route](arg) : V[tabs[0][0]]();
    const activeTab = { recado: 'recados', agenda: 'mais', remat: 'home' }[route] || route;
    const hideBar = route === 'remat' && !S.remat.done;
    const u = unread();
    root().innerHTML = `<div class="screen">${view}</div>${hideBar ? '' : `<nav class="tabbar">${tabs.map(([id, n, icn]) => `<button class="${activeTab === id ? 'on' : ''}" data-a="go" data-r="${id}">${ic(icn)}${n}${id === 'recados' && u ? `<span class="badge">${u}</span>` : ''}</button>`).join('')}</nav>`}<div id="layer"></div>`;
    document.querySelector('.screen').scrollTop = top;
    if (route === 'remat' && S.remat.step === 4 && !S.remat.done) setupSign();
  }

  // ---------- folhas, toast ----------
  function sheet(html) { document.getElementById('layer').innerHTML = `<div class="sheet-wrap" data-a="closeBg"><div class="sheet"><div class="grab"></div>${html}</div></div>`; }
  const closeSheet = () => { const l = document.getElementById('layer'); if (l) l.innerHTML = ''; };
  let tt;
  function toast(m) {
    const old = document.querySelector('.toast'); if (old) old.remove();
    const el = document.createElement('div'); el.className = 'toast'; el.innerHTML = ic('checkc') + esc(m); root().appendChild(el);
    clearTimeout(tt); tt = setTimeout(() => el.remove(), 2800);
  }

  // ---------- assinatura ----------
  let signed = false;
  function setupSign() {
    const c = document.getElementById('sign'); if (!c) return; signed = false;
    const r = c.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    c.width = r.width * dpr; c.height = r.height * dpr; const g = c.getContext('2d'); g.scale(dpr, dpr);
    g.lineWidth = 2.4; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#16325C';
    g.font = '13px Inter, sans-serif'; g.fillStyle = '#B8C2D1'; g.fillText('Mariana Souza', 14, r.height - 14);
    let drawing = false;
    const pos = (e) => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    c.onpointerdown = (e) => { drawing = true; c.setPointerCapture(e.pointerId); const [x, y] = pos(e); g.beginPath(); g.moveTo(x, y); };
    c.onpointermove = (e) => { if (!drawing) return; const [x, y] = pos(e); g.lineTo(x, y); g.stroke(); signed = true; };
    c.onpointerup = () => (drawing = false);
  }

  // ---------- ações ----------
  const A = {
    go: (d) => { S.route = d.r; save(); render(); },
    entrar: (d) => { S.role = d.r; S.route = d.r === 'prof' ? 'pChamada' : 'home'; save(); render(); },
    sair: () => { S.role = null; save(); render(); },
    reset: () => { const r = S.role; S = fresh(); S.role = r; save(); toast('Demonstração restaurada'); render(); },
    closeBg: (d, el, e) => { if (e.target === el) closeSheet(); },
    close: closeSheet,
    toast: (d) => toast(d.t),
    filho: () => sheet(`<h3>Escolha o aluno</h3><div style="margin-top:10px"><button class="opt on" data-a="close"><span class="rd"></span><span><b>Lucas Souza</b><small class="muted">5º ano B · manhã</small></span></button><button class="opt" data-a="toast" data-t="Na demonstração, só o Lucas tem dados"><span class="rd"></span><span><b>Helena Souza</b><small class="muted">Infantil 4 · tarde</small></span></button></div>`),
    pix: () => sheet(`<h3>Pagar com Pix</h3><div class="muted small">Mensalidade de ${MES_DUE} · Lucas</div>${fakeQR()}<div style="text-align:center;font-size:26px;font-weight:800">${brl(900)}</div><div class="code">${PIX}</div>
      <button class="btn primary block" data-a="copiar" data-t="${PIX}">${ic('copy', 'sm')}Copiar código Pix</button>
      <button class="btn ghost block" style="margin-top:8px" data-a="simularPag">Simular pagamento (demonstração)</button>`),
    boleto: () => sheet(`<h3>Boleto</h3><div class="muted small">Mensalidade de ${MES_DUE} · vence ${DUE}</div><div class="code" style="margin-top:14px">34191.79001 01043.510047 91020.150008 1 ${String(dueMonth + 10).padStart(2, '0')}190000090000</div>
      <button class="btn primary block" data-a="copiar" data-t="34191790010104351004791020150008100000090000">${ic('copy', 'sm')}Copiar linha digitável</button><button class="btn ghost block" style="margin-top:8px" data-a="toast" data-t="Boleto salvo em PDF">${ic('download', 'sm')}Baixar PDF</button>`),
    copiar: (d) => { try { navigator.clipboard.writeText(d.t); } catch (e) {} toast('Código copiado. Cole no app do seu banco'); },
    simularPag: () => {
      const s = document.querySelector('.sheet'); s.innerHTML = `<div class="grab"></div><div class="success" style="padding:20px 0"><div class="muted">Aguardando o banco…</div></div>`;
      setTimeout(() => { S.paid = true; save(); s.innerHTML = `<div class="grab"></div><div class="success" style="padding:16px 0 4px"><div class="big-ok">${ic('check')}</div><h3>Pagamento confirmado</h3><p class="muted small" style="margin:6px 0 18px">${brl(900)} · Pix · ${hora()}<br>A escola já recebeu. Obrigado, Mariana!</p><button class="btn primary block" data-a="closeRender">Fechar</button></div>`; }, 1400);
    },
    closeRender: () => { closeSheet(); render(); },
    autorizar: () => sheet(`<h3>Passeio ao Museu de Ciências</h3><p class="muted small" style="margin:6px 0 14px">Quarta, 03/12 · saída às 8h, volta às 12h · transporte e lanche incluídos</p><div class="card" style="box-shadow:none;background:var(--bg)"><b>Eu, Mariana Souza, autorizo Lucas Souza (5º ano B) a participar do passeio.</b></div><button class="btn accent block" data-a="confirmAut">${ic('pen', 'sm')}Autorizar</button><button class="btn ghost block" style="margin-top:8px" data-a="close">Agora não</button>`),
    confirmAut: () => { S.autorizado = hojeCurto() + ' às ' + hora(); S.read[2] = true; save(); closeSheet(); toast('Autorização registrada. A escola já foi avisada'); render(true); },
    recado: (d, el, e) => { if (e.target.closest('[data-a="autorizar"]')) return; S.route = 'recado:' + d.id; save(); render(); },
    tri: (d) => { tri = +d.k; render(true); },
    notif: (d) => { S.notif[d.k] = !S.notif[d.k]; save(); render(true); },
    rStep: (d) => { S.remat.step = Math.min(4, Math.max(1, S.remat.step + +d.d)); save(); render(); },
    plano: (d) => { S.remat.plano = +d.k; save(); render(true); },
    limpar: () => setupSign(),
    assinar: () => {
      if (!document.getElementById('agree').checked) return toast('Marque “Li e concordo” para continuar');
      if (!signed) return toast('Faça sua assinatura no quadro');
      S.remat.done = true; S.remat.quando = hojeCurto(); save(); render();
    },
    instalar: async () => { if (!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; render(); },
    // professor
    turma: () => sheet(`<h3>Escolha a turma</h3><div style="margin-top:10px">${Object.keys(TURMAS).map((t) => `<button class="opt ${S.prof.turma === t ? 'on' : ''}" data-a="setTurma" data-t="${t}"><span class="rd"></span><span><b>${t}</b><small class="muted">Matemática · ${TURMAS[t].length} alunos</small></span></button>`).join('')}</div>`),
    setTurma: (d) => { S.prof.turma = d.t; save(); closeSheet(); render(); },
    pf: (d) => { const t = S.prof.turma; const f = S.prof.faltas[t] || (S.prof.faltas[t] = []); const k = f.indexOf(d.n); k >= 0 ? f.splice(k, 1) : f.push(d.n); delete S.prof.chamadaSalva[t]; save(); render(true); },
    salvarChamada: () => { const t = S.prof.turma; S.prof.chamadaSalva[t] = hora(); save(); const n = (S.prof.faltas[t] || []).length; toast(n ? `Chamada salva. ${n} ${n === 1 ? 'família avisada' : 'famílias avisadas'} da falta` : 'Chamada salva. Turma completa!'); render(true); },
    salvarNotas: () => { const t = S.prof.turma; const o = {}; let c = 0; document.querySelectorAll('[data-g]').forEach((i) => { if (i.value.trim()) { o[i.dataset.g] = i.value.trim(); c++; } }); S.prof.notas[t] = o; save(); toast(c ? `${c} notas publicadas no boletim` : 'Digite ao menos uma nota'); },
    salvarDiario: () => { const v = document.getElementById('diario').value.trim(); if (!v) return toast('Escreva o conteúdo da aula'); S.prof.diario.unshift({ d: 'Hoje', t: v }); save(); toast('Aula registrada no diário'); render(); },
    enviarRecado: () => { const v = document.getElementById('rTit').value.trim(); if (!v) return toast('Escreva um título'); toast(`Recado enviado para ${TURMAS[S.prof.turma].length} famílias`); document.getElementById('rTit').value = ''; document.getElementById('rTxt').value = ''; },
  };
  document.addEventListener('click', (e) => { const el = e.target.closest('[data-a]'); if (!el) return; const f = A[el.dataset.a]; if (f) f(el.dataset, el, e); });
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; if (!S.role) render(); });
  window.addEventListener('appinstalled', () => { deferredPrompt = null; toast('App instalado na tela inicial'); });

  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  render();
})();
