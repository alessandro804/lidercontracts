// CONVERSAS DA AJUDA · o que o sistema responde no WhatsApp, tirado do proprio sistema
//   node _ajuda/conversas.js <pasta do lidercontracts-backend>
// O resumo, a conta e os avisos saem das mesmas funcoes que atendem o cliente de verdade. So o que o
// prestador diz (`eu`) e o recado traduzido do cliente sao escritos aqui, com gente inventada.
'use strict';
const fs = require('fs'), path = require('path');
const B = path.resolve(process.argv[2] || '../lidercontracts-backend') + '/src/util/';
const R = require(B + 'rascunho'), { resumo } = require(B + 'resumo'), { FRASES, preencher } = require(B + 'frases'), aviso = require(B + 'aviso'), demo = require(B + 'demo'), lembrete = require(B + 'lembrete'), precos = require(B + 'precos');
const HOJE = '2027-01-08', LINK = 'https://sign.lidercontracts.com/k7Qm2xRb9T';
const negocio = Object.assign({}, demo.NEGOCIO, { sinal_percentual: 30 });
const FALA = {
  pt: { servico: 'Pintura de 3 quartos', casa: 'Pintura de 3 quartos, duas demãos', est: 'Faz um orçamento para a Karen Miller. Pintar três quartos, duas demãos, quatro mil oitocentos e cinquenta, com o material. Começo segunda e termino sexta da outra semana.', con: 'Contrato', inv: 'Terminei o serviço da Karen, pode cobrar o resto', ade: 'A Karen quer que pinte o corredor também, 450', corredor: 'Pintura do corredor', muda: 'O valor certo é 4600', custos: 'São 8 dias, um ajudante a 150 por dia, e uns 600 de tinta', pago: 'Pago', sim: '1', trad: '*O que ela disse*\nEla pergunta se você consegue começar às 9 em vez de 8, porque o portão do condomínio só abre nesse horário.\n\nA resposta está abaixo, pronta para mandar.', antes: 'Foto de antes' },
  es: { servico: 'Pintura de 3 cuartos', casa: 'Pintura de 3 cuartos, dos manos', est: 'Haz un presupuesto para Karen Miller. Pintar tres cuartos, dos manos, cuatro mil ochocientos cincuenta, con el material. Empiezo el lunes y termino el viernes de la otra semana.', con: 'Contrato', inv: 'Terminé el trabajo de Karen, ya puedes cobrar el resto', ade: 'Karen quiere que pinte también el pasillo, 450', corredor: 'Pintura del pasillo', muda: 'El precio correcto es 4600', custos: 'Son 8 días, un ayudante a 150 por día, y unos 600 de pintura', pago: 'Pagado', sim: '1', trad: '*Lo que ella dijo*\nPregunta si puedes empezar a las 9 en vez de las 8, porque el portón del condominio solo abre a esa hora.\n\nLa respuesta está abajo, lista para mandar.', antes: 'Foto de antes' },
  en: { servico: 'Painting, 3 bedrooms', casa: 'Painting, 3 bedrooms, two coats', est: 'Make an estimate for Karen Miller. Paint three bedrooms, two coats, forty eight fifty, materials included. I start Monday and finish Friday of the week after.', con: 'Contract', inv: 'I finished Karen’s job, you can bill the rest', ade: 'Karen wants the hallway painted too, 450', corredor: 'Hallway painting', muda: 'The right price is 4600', custos: 'It is 8 days, one helper at 150 a day, and about 600 in paint', pago: 'Paid', sim: '1', trad: 'She is asking to move the start time by an hour because of the gate. Here is a reply ready to send.', antes: 'Before photo' },
};
const item = (d, l, v) => ({ descricao: d, descricao_local: l, quantidade: 1, unidade: 'total', valor_centavos: v });
const servico = (x, l, v) => ({ titulo: 'Interior painting, 3 bedrooms', titulo_local: x.servico, obra: true, recorrente: false, frequencia: '', frequencia_local: '', total_dito_centavos: null, nao_inclui: [], observacoes: [], itens: [item('Interior painting, two coats', l, v)] });
const SAI = {};
for (const l of ['pt', 'es', 'en']) {
  const f = FRASES[l], x = FALA[l], cliente = { nome: 'Karen Miller', endereco: '88 Maple Street', cidade: 'Winter Park', estado: 'FL', cep: '32789' };
  const r = (m, v) => Object.assign(R.vazio(), { cliente, material: 'incluido', sinal_percentual: 30, inicio: '2027-01-11', fim: '2027-01-22', servico: servico(x, x.casa, v || 485000) }, m);
  const ler = (y) => resumo(y, { negocio, idioma: l, hoje: HOJE }).texto;
  const est = r({ tipo: 'estimate' }), pdf = (nome) => ({ pdf: nome });
  const papel = (y, numero) => R.conteudoDe(y, { negocio, telefone: negocio.telefone, fuso: 'America/New_York', numero, versao: 1, agora: new Date(HOJE + 'T15:00:00Z') });
  const adendo = r({ tipo: 'adendo', numero: 1042, parcela: 1, sinal_percentual: null, inicio: null, fim: null, adendo: { data: '2027-01-08', antes_centavos: 485000 }, servico: servico({ servico: x.corredor }, x.corredor, 45000) });
  const atrasada = demo.abrir('demo-late'), c = Object.assign({}, atrasada.conteudo, { cliente: { nome: 'Tom Harris' }, vence_em: '2027-01-08', data: '2026-12-25' });
  const lem = lembrete.textos({ conteudo: c, codigo: 'k7Qm2xRb9T', numero: c.numero, parcela: 1, falta_centavos: 64000, entrou_centavos: 0, lembretes: 0, visto_em: null }, { hoje: HOJE, idioma: l, fuso: 'America/New_York' });
  const v = f.vitrine;
  SAI[l] = {
    orcamento: [{ audio: x.est, tempo: '0:14' }, { ele: ler(est) }, { eu: '1' }, pdf('Estimate-1042.pdf'), { ele: aviso.convite(papel(est, 1042), LINK) }, { ele: f.pronto + ' ' + f.encaminhar.estimate }],
    contrato: [{ eu: x.con }, { ele: ler(r({ tipo: 'contrato' })) }],
    invoice: [{ eu: x.inv }, { ele: ler(r({ tipo: 'invoice', ja_pago_centavos: 145500, cobrar: 'tudo' })) }],
    adendo: [{ eu: x.ade }, { ele: ler(adendo) }],
    ajuste: [{ eu: x.muda }, { ele: ler(r({ tipo: 'estimate', ajuste: true, numero: 1042, parcela: 1 }, 460000)) }],
    preco: [{ ele: preencher(f.preco.custos, { valor: '$4,850' }) }, { eu: x.custos }, { conta: true }],
    ingles: [{ encaminhada: 'Hi! Could you start at 9 instead of 8? The community gate only opens then. Thanks, Karen' }, { ele: x.trad }, { ele: 'Hi Karen, 9 AM works fine. I will be there Monday at 9. See you then!' }],
    lembrete: [{ ele: lem.antes }, { ele: lem.ingles }, { eu: x.pago }, { ele: preencher(f.receber.recebeu, { nome: 'Tom Harris', valor: '$640.00', como: '', numero: c.numero }) }],
    pedido: [{ ele: [preencher(v.pedido, { nome: 'Emily Davis' }), v.servico + ': Two bedrooms and a hallway need painting before we move in.\n' + v.quando + ': ' + v.quandos.mes + '\n' + v.telefone + ': +1 (407) 555-0188', v.fazer.split('\n\n')[0]].join('\n\n') }, { eu: '1800' }],
    fotos: [{ foto: x.antes, img: 'antes' }, { ele: preencher(f.fotos.guardada[0], { de: f.fotos.de.antes, cliente: 'Karen Miller' }) + ' ' + f.fotos.e_depois }],
  };
  // a conta de quanto sobra, feita pelo sistema
  SAI[l].preco[SAI[l].preco.findIndex((m) => m.conta)] = { ele: precos.textoDaConta({ valor_centavos: 485000, custos: { dias: 8, ajudantes: 1, ajudante_dia: 15000, material: 60000 } }, { idioma: l }) };
  if (process.argv[3]) console.log('#### ' + l + '\n' + JSON.stringify(SAI[l], null, 1).replace(/\\n/g, '\n'));
}
fs.writeFileSync(path.join(__dirname, 'conversas.json'), JSON.stringify(SAI, null, 1) + '\n');
