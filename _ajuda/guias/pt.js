// A AJUDA, EM PORTUGUES. {a.b} e o nome do botao, lido de app/textos.js: mudou la, muda aqui
'use strict';
module.exports = {
  raiz: 'ajuda', lang: 'pt-BR', app: 'pt',
  tela: { ajuda: 'Ajuda', titulo: 'Como podemos ajudar?', sub: '{n} guias curtos, com as telas do sistema por dentro.', procurar: 'O que você quer fazer?', mais: 'Os mais procurados', assuntos: 'Por assunto', todos: 'Todos os assuntos', nesta: 'Nesta página', atualizado: 'Atualizado em {data}', copiar: 'Copiar o link', copiado: 'Link copiado', ampliar: 'Ampliar', fechar: 'Fechar', nada: 'Nada com essas palavras. Tente outra, ou pergunte no WhatsApp.', veja: 'Continue por aqui', conversa: 'A conversa no WhatsApp', exemplo: 'Exemplo com pessoas inventadas. As respostas são as do sistema.', encaminhada: 'Encaminhada', audio: 'Áudio', falta: 'Não achou o que procurava?', falta_sub: 'Conte o que aconteceu, e uma pessoa responde.', falar: 'Falar no WhatsApp', testar: 'Criar conta grátis', testar_sub: 'O primeiro documento de cada tipo é grátis, sem cartão.', tela: 'Tela do Lider Contracts', inicio: 'Início', desc: 'Central de ajuda do Lider Contracts: passo a passo com as telas do sistema para fazer orçamento, contrato e invoice pelo WhatsApp e receber do cliente.', guias: ['1 guia', '{n} guias'], numero: 'número {n} na imagem' },
  mais: ['criar', 'orcamento', 'codigo', 'pagamento', 'adendo', 'assinar', 'publica', 'cancelar'],
  assuntos: {
    comecar: ['primeiros-passos', 'Primeiros passos', 'Criar a conta, entrar e deixar a empresa pronta.'],
    documentos: ['documentos', 'Documentos pelo WhatsApp', 'Orçamento, contrato, invoice e adendo, contando por áudio.'],
    cliente: ['o-seu-cliente', 'O seu cliente', 'O que ele vê, como ele assina e como responder em inglês.'],
    receber: ['receber', 'Receber o pagamento', 'Anotar o que entrou, lembrar quem deve e fechar o ano.'],
    pagina: ['fotos-e-pagina', 'Fotos e página pública', 'Antes e depois, pedidos de orçamento e avaliações.'],
    conta: ['conta-e-plano', 'Conta e plano', 'Planos, cancelamento, senha e encerramento.'],
  },
  guias: {
    funciona: ['comecar', 'como-funciona', 'Como o Lider Contracts funciona', 'Como funciona', 'Você conta o serviço no WhatsApp, confere o resumo na sua língua e recebe o documento pronto em inglês.', `
O trabalho todo acontece em dois lugares. No **WhatsApp**, você conta o serviço e recebe o documento. Na **central**, que abre no navegador do celular ou do computador, ficam guardados os documentos, os pagamentos e os dados da empresa.

## Do serviço ao dinheiro
1. Mande um áudio ou um texto com o cliente, o serviço e o valor.
2. Confira o resumo, que chega em português, e responda **1**.
3. Encaminhe ao cliente o PDF e o link que voltam, em inglês.
4. Ele aceita ou assina pelo celular, e o aviso chega no seu WhatsApp.
5. No fim do serviço, peça a **invoice**. Quando o dinheiro entrar, escreva **pago**.

[conversa orcamento]

## Os quatro documentos
- **Orçamento** (estimate): o preço, antes de fechar.
- **Contrato**: o que foi combinado, para o cliente assinar.
- **Invoice**: a cobrança, com as formas de pagar.
- **Adendo** (change order): o trabalho a mais num contrato que já existe.

## O que confere com você
O texto é montado com a ajuda de inteligência artificial, que pode errar. Por isso nada sai sem o seu **1**. Leia o resumo antes: é ele que vira o documento.

! O Lider Contracts não é advogado. Para obra grande, ou caso fora do comum, procure um antes de assinar.
`, ['criar', 'orcamento', 'negocio']],
    criar: ['comecar', 'criar-conta', 'Como criar a sua conta', 'Criar a conta', 'Leva um minuto. A conta fica no seu número de WhatsApp, e o plano Grátis não pede cartão.', `
## Preencher os dados
1. Abra [lidercontracts.com/app](/app/?criar&lang=pt) e escolha o plano.
2. Escreva o seu nome e o da empresa.
3. Toque em {criar.confirmar}.

[img criar] A tela de criar a conta

- ((1)) O plano. No **Grátis** sai um documento de cada tipo, com marca d’água.
- ((2)) O seu nome completo, que assina os contratos.
- ((3)) O nome da empresa. Se ainda não tem uma, deixe em branco: os documentos saem no seu nome.
- ((4)) O seu e-mail, se quiser receber os avisos do plano e da segurança da conta.
- ((5)) O botão que abre o WhatsApp.

## Confirmar no WhatsApp
O WhatsApp abre com uma mensagem já escrita. **Envie sem mudar nada**, porque é por ela que o sistema reconhece o seu cadastro. A resposta traz um link que entra direto na central, e um código de 6 números para quem está com a página aberta no computador. Os dois valem por 15 minutos.

! Envie do número que você usa com os clientes. É nele que a conta fica.

## Dúvidas comuns
? Enviei a mensagem e nada aconteceu | Toque em {criar.a_mostra}, na mesma tela. A mensagem vai de novo, agora com o código à vista.
? Meu número é do Brasil. Funciona? | Funciona. Número de fora dos Estados Unidos começa com + e o código do país.
? Escolhi um plano pago. Quando pago? | Depois de confirmar o número. O link da resposta abre a página de pagamento, no cartão.
`, ['entrar', 'negocio', 'codigo']],
    entrar: ['comecar', 'entrar-na-central', 'Como entrar na central', 'Entrar na central', 'Entre com o número do WhatsApp, por código ou por senha, no celular ou no computador.', `
## Entrar com código
1. Abra [lidercontracts.com/app](/app/).
2. Digite o número do WhatsApp da conta.
3. Toque em {entrar.pedir}, e digite os 6 números que chegarem no WhatsApp e no e-mail da conta.

[img entrar] A tela de entrar

- ((1)) O número com que você criou a conta.
- ((2)) Pede o código, que vale por 10 minutos.
- ((3)) Entra com a senha, para quem já criou uma.
- ((4)) Para quem ainda não tem conta.

## Entrar com senha
Depois da primeira entrada, dá para [criar uma senha](senha) e não esperar mais o código.

! O código só chega a número que já tem conta, e a tela avisa quando o número não tem. Se for a sua primeira vez, [crie a conta](criar) antes.
`, ['codigo', 'senha', 'inicio']],
    inicio: ['comecar', 'tela-de-inicio', 'Conheça a tela de Início', 'A tela de Início', 'O último documento, o que falta receber, os números do ano e o que ainda falta preencher.', `
## O resumo do dia
[img inicio] O alto da tela de Início

- ((1)) O último documento. Toque nele para abrir.
- ((2)) {inicio.a_receber}: a soma das invoices em aberto, e quantas já venceram.
- ((3)) {inicio.recebido}: os pagamentos que você anotou neste mês.
- ((4)) O seu plano, e quantos documentos já saíram.

Enquanto faltar algum dado da empresa, como a logo ou o endereço, um aviso aparece no alto com o botão para preencher.

## Do orçamento ao dinheiro
[img numeros] Os números dos últimos 12 meses

- ((1)) O caminho do dinheiro: quanto você propôs, quanto fechou, quanto cobrou e quanto entrou.
- ((2)) A faixa de preço em que os seus clientes mais dizem sim.
- ((3)) O [relatório do ano](relatorio), para o contador.

! Os números saem do que passou pelo sistema. Um pagamento que você não anotou não aparece aqui.
`, ['documentos', 'pagamento', 'relatorio']],
    negocio: ['comecar', 'preparar-a-empresa', 'Como deixar a empresa pronta', 'Preparar a empresa', 'A logo, o endereço e as formas de pagar entram sozinhos em todo documento novo. Preencha uma vez só.', `
Abra {abas.negocio} na central. O que mudar ali vale para os próximos documentos; os que já saíram continuam como estão.

## Nome, logo e cor
[img negocio-topo] O que vai no alto do documento

- ((1)) O nome da empresa.
- ((2)) A logo, em JPG ou PNG.
- ((3)) A cor dos documentos. Sem escolher, vale a cor da logo.

A logo também pode ir pelo WhatsApp: mande a imagem e diga que é a sua logo.

## O que entra no contrato
[img negocio-contrato] Os dados do contrato

- ((1)) Quem assina pela empresa, com nome e sobrenome.
- ((2)) O sinal que você costuma pedir. Ele entra sozinho em todo orçamento e contrato.
- ((3)) A garantia da mão de obra.

Preencha também o endereço da empresa. A lei pede ele no aviso de cancelamento do contrato. Pode ser o de casa ou o de correspondência.

## Como o cliente paga
[img negocio-paga] As formas de pagar que saem na invoice

Preencha só as que você aceita. O cliente vê cada uma na invoice, com um botão de copiar.

! Nunca escreva o número da sua conta bancária. O Zelle, com telefone ou e-mail, resolve sem expor a conta.

## Os avisos por e-mail
[img acesso] O e-mail dos avisos, em Meu perfil

Toque no botão com o desenho de uma pessoa, que abre {perfil.titulo}. Em {perfil.dados}, escreva o e-mail em que você quer saber do vencimento do plano, do pagamento, do limite de documentos e da segurança da conta. O seu cliente nunca vê esse e-mail. Para parar de receber, desmarque {negocio.campo.avisos}.
`, ['orcamento', 'invoice', 'publica']],
    suporte: ['comecar', 'falar-com-o-suporte', 'Como falar com o suporte', 'Falar com o suporte', 'Uma pessoa responde pelo WhatsApp ou por e-mail.', `
## Por onde falar
- **WhatsApp**: [abra a conversa com o suporte](zap).
- **E-mail**: alessandro@lidercommerce.com.br. Use este para reembolso, cópia dos dados e assuntos de privacidade.

## O que escrever
1. O número de WhatsApp da sua conta.
2. O número do documento, que está no alto dele, como **1042**.
3. O que você fez e o que apareceu. Uma foto da tela ajuda.

! Nunca mande a sua senha nem o código de entrada, nem para o suporte. Ninguém do Lider Contracts pede isso.

O número que monta os documentos é outro. Nele você conta serviços; no do suporte, você fala com uma pessoa.
`, ['codigo', 'entendeu', 'cancelar']],

    orcamento: ['documentos', 'fazer-orcamento', 'Como fazer um orçamento em inglês', 'Fazer um orçamento', 'Conte o cliente, o serviço e o valor num áudio. O estimate volta em inglês, pronto para mandar.', `
## Contar o serviço
Fale do seu jeito, em português. Três coisas bastam: **o cliente, o serviço e o valor**.

[conversa orcamento]

O que mais ajuda, se você já souber:
- o dia em que começa e o dia em que termina;
- o sinal, em porcentagem ou em dólares;
- se o material está no preço, é cobrado à parte ou fica com o cliente;
- o que **não** está incluído.

Se faltar algo importante, o sistema pergunta. O que você não disser não entra: ele não inventa material, prazo nem garantia.

## Conferir e mandar
1. Leia o resumo, com o nome, os valores e as datas.
2. Responda **1** para gerar, ou **2** para ajustar.
3. Encaminhe ao cliente o PDF e a mensagem com o link, ou copie o texto e cole no SMS.

## O que o cliente recebe
[img cliente-orcamento] A página que o link abre, no celular do cliente

- ((1)) A sua marca e o número do documento.
- ((2)) O valor.
- ((3)) O botão de aceitar. Quando ele toca, você recebe o aviso.

## Dúvidas comuns
? Por quanto tempo o preço vale? | Por 30 dias. Para mudar, diga por quantos dias você segura o preço.
? Posso cobrar por hora ou por visita? | Pode. Diga, por exemplo, "45 por hora" ou "160 por limpeza, a cada duas semanas".
? O cliente aceitou. E agora? | Escreva **contrato**. Ele sai com os mesmos dados. [Veja como](contrato).
`, ['contrato', 'mudar', 'preco']],
    contrato: ['documentos', 'fazer-contrato', 'Como fazer um contrato', 'Fazer um contrato', 'Quando o cliente aceitar o orçamento, escreva contrato. Ele sai com os mesmos dados, para assinar pelo celular.', `
## Do orçamento ao contrato
1. Escreva **contrato** na conversa. Se tiver mais de um serviço, diga o nome do cliente.
2. Confira o resumo, com o endereço, o sinal e as cláusulas.
3. Responda **1**. Nessa hora você assina pela sua empresa.
4. Encaminhe o PDF e o link ao cliente.

[conversa contrato]

Também dá para começar direto pelo contrato, contando o serviço num áudio.

## As cláusulas
O resumo lista, em português, as que entram sozinhas: mudança só por escrito, problema escondido, atraso por chuva, pagamento atrasado e outras. Para tirar ou acrescentar uma, é só dizer.

Se você pretende postar as fotos do serviço, peça **autorização para postar fotos**. O sim do cliente já vem escrito.

## Antes de começar o serviço
Quando o contrato leva o prazo que a lei dá ao cliente para desistir, o aviso da assinatura diz até que dia ele vai. Espere esse dia passar antes de comprar material ou começar.

! Em reforma de casa, alguns estados limitam o sinal. Quando o seu passa do limite, o resumo avisa.
`, ['assinar', 'adendo', 'invoice']],
    invoice: ['documentos', 'fazer-invoice', 'Como fazer uma invoice', 'Fazer uma invoice', 'Cobre o sinal, uma parte ou o resto. O sistema desconta o que já entrou e mostra ao cliente como pagar.', `
## Cobrar
1. Escreva **invoice**, ou conte que terminou o serviço.
2. Confira quanto já foi pago e quanto falta.
3. Responda **1** e encaminhe ao cliente.

[conversa invoice]

## Cobrar só uma parte
Diga qual: "cobra o sinal da Karen", "cobra a metade" ou "cobra 800 agora". Cada cobrança vira uma invoice, e a do fim já desconta o que entrou antes.

## O que o cliente vê
[img cliente-pagar] Como pagar, na página da invoice

- ((1)) As suas formas de pagar, com o botão de copiar.
- ((2)) Onde ele avisa que já pagou.

Quando ele avisa, a mensagem chega no seu WhatsApp. **Confira a sua conta antes** e só então [anote o pagamento](pagamento).

## Dúvidas comuns
? Dá para pôr data de vencimento? | Dá. Diga "vence em 15 dias" ou o dia certo. Sem isso, ela vence ao receber.
? O cliente já pagou, e quer um recibo | Peça a invoice dizendo que já foi paga. Ela sai como paga e serve de recibo.
? E o que o cliente pediu a mais? | O [adendo](adendo) que ele aprovou entra sozinho na próxima invoice daquele contrato.
`, ['pagamento', 'lembretes', 'adendo']],
    adendo: ['documentos', 'fazer-adendo', 'Como cobrar o serviço extra com um adendo', 'Serviço extra (adendo)', 'O cliente pediu algo a mais no meio do serviço. Conte com o valor, e ele aprova pelo celular antes de você começar.', `
## Fazer o adendo
1. Conte o que ele pediu e quanto custa.
2. Confira o valor do extra e quanto o contrato passa a ser.
3. Responda **1** e encaminhe o link.

[conversa adendo]

## O que o cliente aprova
[img cliente-adendo] A página do adendo

- ((1)) O preço de antes e o novo preço do contrato.
- ((2)) O que está sendo acrescentado.
- ((3)) O botão de aprovar.

! Comece o extra só depois da aprovação. É ela que garante que o valor foi combinado.

## Dúvidas comuns
? O cliente ainda não assinou o contrato | Então o extra entra no próprio contrato, que sai como versão nova.
? É uma troca sem custo, como mudar a cor | Diga que não muda o preço. Sai um adendo de valor zero, e a mudança fica registrada.
? Quando ele paga o extra? | No fim, junto com o que falta do contrato. Para cobrar antes, diga isso ao pedir o adendo.
`, ['invoice', 'contrato', 'assinar']],
    mudar: ['documentos', 'mudar-um-documento', 'Como mudar um documento que já saiu', 'Mudar um documento', 'Diga o que está errado no WhatsApp. Sai uma versão nova, e o número continua o mesmo.', `
## Pedir a mudança
Escreva ou fale o que mudar. Se já mandou outros documentos depois, diga o nome do cliente ou o número.

[conversa ajuste]

Confira o resumo e responda **1**. A versão nova chega com o PDF e o link. Mande de novo ao cliente.

## Pela central
Abra o documento em {abas.documentos}. No fim da tela há um atalho que abre o WhatsApp com o número do documento já escrito.

## Dúvidas comuns
? O cliente já tinha assinado | A versão nova precisa ser assinada de novo, porque a assinatura valia para o texto anterior.
? Quero só receber o mesmo documento outra vez | Peça "manda de novo o contrato da Karen", ou baixe o PDF na central.
? Coloquei a logo depois. Dá para refazer? | Dá. Ao receber a logo, o sistema oferece mandar o último documento de novo, já com ela.
`, ['orcamento', 'documentos', 'entendeu']],
    preco: ['documentos', 'quanto-cobrar', 'Como descobrir quanto cobrar', 'Quanto cobrar', 'Pergunte a faixa de preço da região e veja quanto sobra para você depois do ajudante e do material.', `
## A faixa da região
Pergunte, por exemplo: **"quanto cobrar para pintar 3 quartos em Orlando?"**. A resposta traz a faixa que se cobra ali, a média, uma sugestão e o endereço das páginas de onde os números saíram.

Quanto mais você disser do tamanho e do que está incluído, melhor a faixa.

## Quanto sobra para você
Responda **2** e conte os seus custos. O sistema faz a conta.

[conversa preco]

Quando o valor estiver bom, responda **1**. Ele entra no orçamento.

! A faixa é uma referência tirada de páginas públicas. O preço certo depende do lugar, do acesso e do estado da casa.
`, ['orcamento', 'inicio', 'negocio']],

    assinar: ['cliente', 'como-o-cliente-assina', 'O que o cliente vê e como ele assina', 'Como o cliente assina', 'O link abre no celular, sem aplicativo e sem cadastro. O cliente lê, assina com o dedo ou digitando o nome, e baixa a cópia.', `
## A página do contrato
[img cliente-contrato] O contrato no celular do cliente

- ((1)) A sua logo e a sua cor.
- ((2)) O serviço e o valor.
- ((3)) O botão de assinar, sempre à vista.

Experimente você mesmo no [contrato de exemplo](https://sign.lidercontracts.com/demo). Dá para assinar à vontade: nada fica guardado.

## Assinar
[img cliente-assinar] A folha de assinatura

O cliente confirma o nome, assina e envia. O sistema registra a data, a hora e de onde foi assinado, que é o que prova a assinatura.

## Depois da assinatura
Você recebe no WhatsApp o aviso e a cópia assinada. O cliente baixa a dele na mesma página.

## Dúvidas comuns
? O cliente quer assinar no papel | Imprima o PDF. Se for em outro dia, peça o contrato de novo nesse dia, para o prazo de desistir sair certo.
? O cliente disse que o link não abre | Copie o link de novo na central, em {papel.copiar}, e mande por SMS.
? Preciso assinar também? | Você assina quando responde **1** no resumo do contrato, com o nome que está em {negocio.campo.responsavel}.
`, ['contrato', 'documentos', 'ingles']],
    documentos: ['cliente', 'acompanhar-documentos', 'Como acompanhar os seus documentos', 'Acompanhar documentos', 'Veja quem abriu, quem assinou e quem pagou, e baixe qualquer documento de novo.', `
## A lista
[img documentos] Os documentos na central

- ((1)) Procure pelo cliente, pelo serviço ou pelo número.
- ((2)) Mostre só um tipo de documento.
- ((3)) A situação de cada um.

## O que cada situação quer dizer
- {situacao.fechado}: o link ainda não foi aberto. A mensagem pode ter se perdido.
- {situacao.aberto}: ele viu, e ainda não respondeu.
- {situacao.aceito}, {situacao.assinado} ou {situacao.aprovado}: está fechado.
- {situacao.vencido}: o prazo do orçamento passou.
- {situacao.vencida}: a invoice passou do dia de pagar.
- {situacao.disse}: confira a sua conta antes de [anotar](pagamento).

## Dentro de um documento
[img documento] O contrato já assinado

- ((1)) O que aconteceu, com o dia e a hora.
- ((2)) Baixa o PDF.
- ((3)) Copia o link do cliente.
`, ['pagamento', 'mudar', 'assinar']],
    ingles: ['cliente', 'responder-em-ingles', 'Como responder o cliente em inglês', 'Responder em inglês', 'Encaminhe a mensagem do cliente. Volta a tradução e uma resposta pronta para mandar.', `
## Entender e responder
1. No WhatsApp, segure a mensagem do cliente e encaminhe para o Lider Contracts. Se veio por SMS, copie e cole.
2. Leia o que ele disse, na sua língua.
3. Encaminhe a resposta em inglês, ou copie e cole no SMS.

[conversa ingles]

## Mudar o tom
Se quiser a resposta mais firme, mais simpática ou mais curta, é só pedir. Também dá para dizer o que responder: "fala que eu só consigo na quinta".

## Fotos e papéis
Mande a foto de um serviço, de uma carta ou de uma etiqueta, e pergunte o que é.

! A leitura de uma foto não substitui a visita de um profissional licenciado. Em caso de gás, elétrica ou estrutura, chame um.
`, ['assinar', 'orcamento', 'lembretes']],

    pagamento: ['receber', 'anotar-pagamento', 'Como anotar um pagamento', 'Anotar um pagamento', 'Escreva pago no WhatsApp, ou anote na central. A invoice vira recibo no mesmo link.', `
## Pelo WhatsApp
Escreva **pago**. Com mais de uma invoice aberta, diga de quem: "a Karen pagou". Vale para uma parte também: "a Karen pagou 500 no Zelle".

## Pela central
1. Abra a invoice em {abas.documentos}.
2. Toque em {papel.recebi}.
3. Confira o valor, a forma e o dia, e toque em {papel.anotar}.

[img invoice] Uma invoice vencida

- ((1)) O que já aconteceu, e quando vem o próximo lembrete.
- ((2)) {papel.recebi}, para anotar o pagamento.
- ((3)) O texto de cobrança em inglês, pronto para mandar.

[img anotar] Anotar o que entrou

- ((1)) Quanto entrou. Se foi só uma parte, escreva só ela.
- ((2)) Como foi pago.
- ((3)) O dia.

## O recibo
Com tudo pago, o link que já está com o cliente passa a mostrar o recibo.

! Quando o cliente avisa que pagou, olhe primeiro a sua conta. Comprovante falso é um golpe comum.

## Dúvidas comuns
? Anotei errado | Abra a invoice e toque em {papel.desfazer}, ou conte no WhatsApp o valor certo.
? O sistema recebe o dinheiro? | Não. O cliente paga direto a você, por Zelle, cheque ou como preferir.
`, ['lembretes', 'invoice', 'relatorio']],
    lembretes: ['receber', 'lembretes-de-cobranca', 'Como funcionam os lembretes de cobrança', 'Lembretes de cobrança', 'No dia de cobrar, o texto em inglês chega pronto no seu WhatsApp. Quem manda ao cliente é você.', `
## Quando chegam
No vencimento, e depois com 7, 14 e 21 dias, enquanto a invoice estiver aberta. A que vence ao receber ganha o primeiro lembrete 3 dias depois de sair. Eles vêm em horário comercial, e nunca no domingo nem em feriado.

O tom sobe aos poucos: primeiro um lembrete curto, depois a pergunta se houve algum problema, em seguida um prazo e, por último, um aviso formal.

[conversa lembrete]

## O que responder
- **pago**: o dinheiro entrou, e os lembretes param.
- **não entrou**: o cliente disse que pagou, mas não apareceu na sua conta. Volta um texto pedindo para ele conferir.
- "ele ficou de pagar na sexta": o próximo lembrete vai para esse dia.
- **parar lembretes**: desliga todos. Para voltar, **ligar lembretes**.

## Dúvidas comuns
? O sistema cobra o meu cliente? | Não. Ele escreve o texto, e você decide se manda.
? Quero cobrar agora, sem esperar o dia | Escreva "cobra o Tom", ou toque em {papel.mandar_lembrete} na invoice.
? Quem está me devendo? | Pergunte isso no WhatsApp. A lista vem com o nome, o valor e há quanto tempo.
`, ['pagamento', 'invoice', 'ingles']],
    relatorio: ['receber', 'relatorio-do-ano', 'Como pegar o relatório do ano para o contador', 'Relatório do ano', 'O que entrou, por mês e por cliente, em PDF ou planilha.', `
## Baixar na central
1. Abra {abas.inicio} e desça até o relatório.
2. Escolha o ano.
3. Baixe em **PDF** ou em {numeros.planilha}, com um pagamento por linha.

[img relatorio] O relatório, na tela de Início

## Pedir no WhatsApp
Escreva **relatório**. Para outro ano, diga qual: "relatório de 2026".

! Só entra o pagamento que foi anotado. Se faltou algum, [anote](pagamento) e baixe de novo.

O relatório mostra o que você recebeu. Ele não calcula imposto: isso é com o seu contador.
`, ['pagamento', 'inicio', 'lembretes']],

    fotos: ['pagina', 'antes-e-depois', 'Como guardar o antes e depois do serviço', 'Antes e depois', 'Mande as fotos no WhatsApp. Elas saem na invoice e viram uma imagem e um vídeo prontos para postar.', `
## Mandar as fotos
1. Antes de começar, mande a foto do lugar e diga que é o **antes**.
2. No fim, mande a de como ficou e diga que é o **depois**.
3. Se tiver mais de um serviço aberto, diga o nome do cliente.

[conversa fotos]

Cabem 8 fotos de antes e 8 de depois em cada serviço.

## Onde elas aparecem
- As de antes saem no orçamento e no contrato, e as duas saem na invoice, com a data.
- Com o antes e o depois, você recebe no WhatsApp uma imagem e um vídeo prontos para postar.
- As que você escolher podem aparecer na sua [página pública](publica).

[img cliente-fotos] As fotos na invoice do cliente

! Antes de postar, tenha o sim do dono do lugar. Ele pode vir escrito no contrato: peça **autorização para postar fotos**.

## Dúvidas comuns
? A foto não abriu | Mande como foto, e não como arquivo.
? Mandei a foto errada | Peça para tirar, ou abra o documento na central e toque em {papel.tirar}. Foto que já saiu num documento fica com ele.
? O endereço da casa aparece? | Não. O lugar que o celular grava dentro da foto é apagado.
`, ['publica', 'invoice', 'pedidos']],
    publica: ['pagina', 'pagina-publica', 'Como colocar a sua página no ar', 'Sua página pública', 'Uma página em inglês com a sua marca e os seus trabalhos, onde o cliente pede um orçamento.', `
## Montar a página
Abra {abas.negocio} e vá até {vitrine.titulo}. Por enquanto ela é grátis em todos os planos.

[img publicar] Os dados da página

- ((1)) O link da sua página, para copiar e mandar.
- ((2)) O que você faz, até 4 opções.
- ((3)) As cidades que você atende.
- ((4)) Marque para aparecer também na busca.

[img trabalhos] Os trabalhos que aparecem

- ((1)) Escolha até 12 trabalhos com antes e depois.
- ((2)) Confirme que os donos dos lugares deixaram mostrar.
- ((3)) Coloque no ar, ou guarde o que mudou.

## Como o cliente vê
[img pagina-publica] A página de exemplo, no celular

Veja a [página de exemplo](https://sign.lidercontracts.com/pro/demo) inteira.

## A busca
Quem marca a opção aparece na [busca por cidade e serviço](https://sign.lidercontracts.com/pro/). Ninguém paga para ficar na frente.

! Escreva só o que é verdade sobre licença e seguro. A página é pública, e o cliente confere.

## Dúvidas comuns
? Não tenho fotos ainda | [Mande o antes e o depois](fotos) de um serviço pelo WhatsApp, e ele aparece na lista.
? Quero tirar do ar | Toque em {vitrine.desligar}. Os dados continuam guardados.
`, ['pedidos', 'fotos', 'avaliacoes']],
    pedidos: ['pagina', 'pedidos-de-orcamento', 'Como responder um pedido de orçamento', 'Pedidos de orçamento', 'O pedido feito na sua página chega no WhatsApp. Responda só o valor, e o orçamento sai pronto.', `
## Quando o pedido chega
A mensagem traz o nome, o telefone, o serviço e quando a pessoa quer. Junto vem um texto em inglês para você responder logo, por SMS.

[conversa pedido]

1. Responda só o valor, como **1800**.
2. Confira o resumo e responda **1**.
3. Mande o link ao cliente por SMS.

Se o serviço mudou depois de vocês conversarem, conte por áudio como ficou.

## Na central
[img pedidos] Os pedidos, em Meu negócio

Quem fechou aparece marcado como {vitrine.virou}.

! Responda no mesmo dia. Quem pede orçamento costuma pedir a mais de uma empresa.

## Dúvidas comuns
? Chegaram dois pedidos juntos | Escreva o nome com o valor: "Emily 1800".
? O Lider Contracts garante quantos pedidos chegam? | Não. Ele mostra a página e entrega os pedidos. Mandar o seu link aos clientes ajuda a trazer mais.
`, ['orcamento', 'publica', 'avaliacoes']],
    avaliacoes: ['pagina', 'avaliacoes', 'Como receber avaliações dos clientes', 'Avaliações', 'O cliente que fechou e pagou avalia na sua página, e o pedido para o Google chega pronto no seu WhatsApp.', `
## Na sua página
Quem aceitou o serviço pelo link e já pagou pode avaliar de 1 a 5 estrelas, no próprio recibo. Você recebe o aviso, e a avaliação aparece na sua [página pública](publica).

[img avaliacoes] As avaliações, em Meu negócio

A nota aparece como veio, boa ou ruim. A empresa não edita nem apaga. O cliente pode mudar a dele por 30 dias.

## No Google
1. Abra business.google.com com a conta da empresa.
2. Toque em **Ler avaliações** e depois em **Receba mais avaliações**.
3. Copie o link e cole no WhatsApp, ou em {negocio.campo.link_avaliacao}, em {abas.negocio}.

Dois dias depois de cada cliente pagar tudo, o pedido em inglês chega pronto, uma vez só para cada um. É só encaminhar.

! Não ofereça desconto nem brinde em troca de avaliação. O Google proíbe, e os Termos de Uso também.

## Dúvidas comuns
? Recebi uma avaliação falsa ou ofensiva | Escreva ao [suporte](suporte) com o nome que aparece nela. Só sai do ar a que for falsa, ofensiva ou tiver dado de alguém.
? Não quero receber esses avisos | Escreva **parar avaliações**.
`, ['publica', 'pedidos', 'pagamento']],

    planos: ['conta', 'planos', 'Os planos e quantos documentos cada um tem', 'Planos', 'Grátis para experimentar, Plus com 20 documentos por mês e Pro sem limite.', `
## O que cada um tem
- **Grátis**: um documento de cada tipo, com marca d’água, sem cartão.
- **Plus**: $9 por mês, com 20 documentos por mês, ou $48 por ano, com 120 documentos por ano.
- **Pro**: $23 por mês, ou $216 por ano, com documentos ilimitados.

Nos planos pagos, os documentos saem só com a sua marca, inclusive os que você já mandou.

## Assinar ou mudar
1. Abra {abas.plano} na central.
2. Escolha {plano.anual} ou {plano.mensal}.
3. Toque no plano que quer e pague no cartão.

[img planos] Os planos, na central

- ((1)) O ano ou o mês.
- ((2)) O preço e o que vem em cada plano.
- ((3)) O botão de assinar.

[img plano] O seu plano

- ((1)) Quantos documentos já saíram neste período.
- ((2)) Troca o cartão e mostra as faturas.
- ((3)) [Cancela o plano](cancelar).

## Dúvidas comuns
? O que conta como documento? | Cada orçamento, contrato, invoice ou adendo novo que sai em PDF. A versão nova de um documento que já saiu não conta. Pergunte **meu plano** no WhatsApp para ver quantos restam.
? O banco cobrou uma taxa | A empresa fica no Brasil, e o banco do seu cartão pode cobrar taxa de compra internacional.
? O cartão foi recusado | O plano continua por até 3 semanas enquanto a cobrança é tentada de novo. Troque o cartão em {plano.cuidar}.
`, ['cancelar', 'criar', 'suporte']],
    cancelar: ['conta', 'cancelar-e-reembolso', 'Como cancelar o plano e pedir reembolso', 'Cancelar e reembolso', 'Cancele quando quiser, sem multa. Em até 7 dias depois do primeiro pagamento, o valor volta inteiro.', `
## Cancelar
Pelo **WhatsApp**: escreva **cancelar plano** e responda **1**.

Pela **central**: abra {abas.plano}, toque em {plano.cancelar} e confirme.

O plano vale até o fim do período que já foi pago, e nada mais é cobrado. Os seus documentos continuam guardados.

## Pedir reembolso
Em até 7 dias depois do primeiro pagamento, escreva para alessandro@lidercommerce.com.br com o número do seu WhatsApp. O valor volta inteiro para o mesmo cartão.

Depois disso, cancelar impede a próxima cobrança, e o período em andamento não é devolvido, a não ser quando a lei mandar. A regra completa está nos [Termos de Uso](/app/termos/).

! Cancelar o plano não apaga a conta. Para apagar tudo, veja [como encerrar a conta](encerrar).
`, ['planos', 'encerrar', 'suporte']],
    senha: ['conta', 'senha', 'Como criar ou trocar a senha', 'Senha', 'Com senha você entra direto, sem esperar o código. Se esquecer, o código que chega no WhatsApp e no e-mail continua valendo.', `
## Criar a senha
Na primeira entrada, a central oferece criar uma. Se você deixou para depois, toque no botão com o desenho de uma pessoa, que abre {perfil.titulo}, e desça até {negocio.parte.acesso}. Use pelo menos 6 letras ou números.

[img acesso] A saída, o e-mail dos avisos e a senha, em Meu perfil

## Esqueci a senha
1. Na tela de entrar, peça o código. Ele chega no WhatsApp e no e-mail da conta.
2. Entre com o código.
3. Crie outra senha em {perfil.titulo}.

! Não use o seu telefone nem 123456. A central recusa senha fácil de adivinhar.

## Dúvidas comuns
? A senha ficou trancada | Depois de muitas tentativas erradas, espere 15 minutos ou entre com um código.
? Usei um computador que não é meu | Abra {perfil.titulo} e toque em {perfil.sair} antes de ir embora.
`, ['entrar', 'codigo', 'negocio']],
    encerrar: ['conta', 'encerrar-a-conta', 'Como encerrar a conta e apagar os dados', 'Encerrar a conta', 'Você tem 30 dias para voltar atrás. Depois disso, tudo é apagado.', `
## Antes de encerrar
Baixe os documentos que quiser guardar. Quando os dados são apagados, os links que estão com os seus clientes deixam de abrir.

## Encerrar
Pela **central**: abra {perfil.titulo}, desça até o fim e toque em {negocio.fim.titulo}.

Pelo **WhatsApp**: escreva **encerrar conta** e responda **1**.

[img encerrar] O encerramento, no fim de Meu perfil

A central e os lembretes param na hora. Se houver um plano pago, ele para junto, e o que falta dele não é devolvido.

## Voltar atrás
Em até 30 dias, escreva para o WhatsApp do sistema e responda **1**. A conta volta com tudo no lugar.

Depois desse prazo, os dados são apagados, e somem das cópias de segurança em até 7 meses. Fica só o que a lei manda guardar. Veja a [Política de Privacidade](/app/privacidade/).
`, ['cancelar', 'documentos', 'suporte']],
    codigo: ['conta', 'codigo-nao-chega', 'O código não chega: o que fazer', 'O código não chega', 'Quando o número não tem conta, a tela avisa. Se ela pediu o código e ele não veio, confira estes pontos.', `
## Confira nesta ordem
1. **O número tem conta?** Número sem cadastro não recebe código, e a tela diz que a conta não existe. Se for a sua primeira vez, [crie a conta](criar).
2. **É o mesmo número?** Veja se é o WhatsApp em que você recebe os documentos.
3. **Falta o código do país?** Número de fora dos Estados Unidos começa com +, como +55 para o Brasil.
4. **O WhatsApp está aberto e com internet?** O código chega como mensagem no WhatsApp, e não por SMS.
5. **Olhou o e-mail?** O mesmo código vai para o e-mail da conta. Confira também o spam. Sem e-mail em {perfil.titulo}, vale o da empresa. Quem desligou os avisos por e-mail não recebe o código por lá.
6. **Peça outro.** O botão {codigo.de_novo} aparece na mesma tela.

[img codigo] A tela do código

## "O código não confere"
Vale só o último código pedido, por 10 minutos. Se você pediu mais de um, use o que chegou por último.

## Se tiver senha
Entre com ela: toque em {entrar.tenho}. O código não é necessário.

Se nada resolveu, [fale com o suporte](suporte) e diga o número da conta.
`, ['entrar', 'criar', 'suporte']],
    entendeu: ['documentos', 'nao-entendeu', 'O sistema entendeu errado: o que fazer', 'Entendeu errado', 'Nada sai sem você conferir. Diga o que está errado, e o resumo volta certo.', `
## Corrigir antes de gerar
Quando o resumo chegar com algo errado, não responda 1. Diga a correção: "o nome é Karen, com K", "são 4 quartos", "o valor é 4600". O resumo volta corrigido.

## O áudio não foi entendido
- Grave num lugar mais silencioso, longe da serra e do vento.
- Fale o valor por inteiro: "quatro mil e oitocentos".
- Soletre o nome do cliente, ou mande por texto.

## O valor não bate
Se o total que você falou for diferente da soma dos itens, o sistema para e pergunta qual está certo.

## Já mandei ao cliente
[Peça a mudança](mudar) e mande a versão nova. Avise o cliente que a anterior não vale mais.

! Aqui dá para mandar áudio, texto, foto ou PDF. Vídeo e figurinha não são lidos.
`, ['mudar', 'orcamento', 'suporte']],
  },
};
