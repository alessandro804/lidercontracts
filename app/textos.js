// ═══════════════════════════════════════════════════════════════════════════
// TEXTOS · tudo o que a Central diz, nas tres linguas
// ═══════════════════════════════════════════════════════════════════════════
// Sem travessao, sem emoji, sem palavra tecnica e sem primeira pessoa. A suite cobra as
// tres linguas completas, com os mesmos espacos para preencher.
'use strict';
window.LC_TEXTOS = {
  pt: {
    nome: 'Português', central: 'Central', tentar: 'Tentar de novo',
    abas: { inicio: 'Início', documentos: 'Documentos', negocio: 'Meu negócio' },
    tipo: { estimate: 'Orçamento', contrato: 'Contrato', invoice: 'Invoice', adendo: 'Adendo' },
    tipos: { todos: 'Todos', estimate: 'Orçamentos', contrato: 'Contratos', invoice: 'Invoices', adendo: 'Adendos' },
    situacao: { fechado: 'Ainda não abriu', aberto: 'Cliente abriu', aceito: 'Aceito', assinado: 'Assinado', aprovado: 'Aprovado', paga: 'Paga', vencido: 'Fora do prazo', vencida: 'Venceu' },
    por: { hora: 'por hora', dia: 'por dia', semana: 'por semana', mes: 'por mês', visita: 'por visita', pe_quadrado: 'por pé quadrado', pe_linear: 'por pé linear', comodo: 'por cômodo', unidade: 'cada' },
    entrar: {
      titulo: 'Entrar na sua central', sub: 'Todos os seus documentos, com o número que você usa no WhatsApp.',
      numero: 'Número do WhatsApp', fora: 'Se o número não é dos Estados Unidos, comece com + e o código do país.', senha: 'Senha', entrar: 'Entrar', pedir: 'Receber código no WhatsApp', tenho: 'Entrar com a senha', esqueci: 'Primeira vez aqui, ou esqueceu a senha? Receba um código',
      nova: 'Ainda não usa o Lider Contracts?', oi: 'Mande um oi no WhatsApp', oi_texto: 'Oi, vim pelo site',
    },
    codigo: { titulo: 'Digite o código', sub: 'Se o número {numero} já conversou com o Lider Contracts, o código chega no WhatsApp dele em instantes.', campo: 'Código de 6 números', trocar: 'Trocar o número', de_novo: 'Mandar outro código', espera: 'Mandar outro código em {s} segundos' },
    senha: {
      criar: 'Crie uma senha', criar_sub: 'Nas próximas vezes você entra direto com ela, sem esperar o código.', nova: 'Senha nova', atual: 'Senha atual', ver: 'Mostrar', esconder: 'Esconder', minimo: 'Pelo menos 6 letras ou números.', guardar: 'Guardar senha', depois: 'Agora não', trocar: 'Trocar a senha', guardada: 'Senha guardada',
    },
    inicio: {
      ola: 'Olá, {nome}', ola_sem: 'Olá', ativo: 'Ativo', plano: 'Plano', planos: { gratis: 'Grátis', plus: 'Plus', pro: 'Pro' }, neste_mes: 'Neste mês', documentos: ['1 documento', '{n} documentos'], recentes: 'Documentos recentes', todos: 'Ver todos',
      vazio: 'O primeiro documento começa no WhatsApp', vazio_sub: 'Mande um áudio com o cliente, o serviço e o valor. O documento volta pronto em inglês, e fica guardado aqui.', abrir: 'Abrir o WhatsApp',
      falta: { nome: ['Falta o nome da sua empresa', 'Ele sai no topo de todo documento.', 'Colocar o nome'], logo: ['Falta a sua logo', 'Ela sai no topo de todo documento, e o papel inteiro fica na cor dela.', 'Colocar a logo'],
        endereco: ['Falta o endereço da empresa', 'A lei pede ele no contrato, no aviso de cancelamento.', 'Colocar o endereço'], pagamento: ['Falta dizer como o cliente paga', 'O Zelle, o Venmo ou o cheque saem na invoice, e o cliente paga na hora.', 'Colocar'], senha: ['Crie uma senha', 'Assim a próxima entrada não espera o código.', 'Criar senha'] },
    },
    documentos: { busca: 'Cliente, serviço ou número', nada: 'Nenhum documento com esse nome ou número.', nada_ainda: 'Os documentos aparecem aqui assim que saem no WhatsApp.', nada_do_tipo: 'Nenhum documento deste tipo ainda.', mais: 'Mostrar mais', versao: 'versão {n}' },
    papel: {
      baixar: 'Baixar PDF', baixando: 'Baixando', mandar: 'Mandar para o cliente', copiar: 'Copiar o link', copiado: 'Link copiado', texto_copiado: 'Texto copiado. Cole na mensagem para o cliente.', fechar: 'Fechar', o_que: 'O que aconteceu',
      criado: 'Documento pronto', aberto: 'Aberto pelo cliente', nao_aberto: 'O cliente ainda não abriu o link', assinado: { contrato: 'Assinado por {nome}', estimate: 'Aceito por {nome}', adendo: 'Aprovado por {nome}' }, pago: 'Paga', espera: { contrato: 'Esperando a assinatura', estimate: 'Esperando o cliente aceitar', adendo: 'Esperando o cliente aprovar', invoice: 'Esperando o pagamento' },
      vence: 'Vence em {data}', venceu: 'Venceu em {data}', vale: 'Vale até {data}', ao_receber: 'Vence ao receber', ajuste: 'Para mudar algo neste documento, [peça no WhatsApp]. Sai uma versão nova.', ajuste_texto: 'Quero mudar o documento {numero}: ', virou: 'Virou contrato', ver: 'Ver a página do cliente',
    },
    negocio: {
      titulo: 'Meu negócio', sub: 'Isto entra em todo documento novo. Os que já saíram continuam como estão.', amostra: 'É assim que o seu cliente vê',
      parte: { topo: 'No topo do documento', contato: 'Contato e endereço', contrato: 'No contrato', paga: 'Como o cliente paga', acesso: 'Acesso' },
      campo: { nome: 'Nome da empresa', logo: 'Logo', cor: 'Cor dos documentos', telefone: 'Telefone', email: 'E-mail', endereco: 'Endereço', cidade: 'Cidade', estado: 'Estado', cep: 'ZIP', responsavel: 'Quem assina pela empresa', sinal_padrao: 'Sinal padrão, em %', garantia: 'Garantia', seguro: 'Seguro', licenca: 'Número da licença', zelle: 'Zelle', cheque: 'Cheque em nome de', venmo: 'Venmo', cashapp: 'Cash App', link_cartao: 'Link para pagar com cartão', dinheiro: 'Aceito dinheiro' },
      dica: { responsavel: 'Nome e sobrenome.', sinal_padrao: 'Entra sozinho em todo orçamento e contrato. Vazio, só entra quando você disser.', zelle: 'O telefone ou o e-mail do Zelle.', paga: 'Aparece na invoice. Nunca coloque número de conta bancária aqui.', cor: 'Sem escolher, vale a cor da logo.' },
      escolher_logo: 'Escolher imagem', trocar_logo: 'Trocar', tirar_logo: 'Tirar', cor_da_logo: 'Usar a cor da logo', tirar_cor: 'Tirar a cor', sem: 'Nenhuma', nao_dito: 'Não informado', seguro: { sim: 'A empresa tem seguro', nao: 'A empresa não tem seguro' },
      garantias: { '30 days on labor': '30 dias na mão de obra', '90 days on labor': '90 dias na mão de obra', '6 months on labor': '6 meses na mão de obra', '1 year on labor': '1 ano na mão de obra', '2 years on labor': '2 anos na mão de obra' },
      guardar: 'Guardar', desfazer: 'Desfazer', mudou: ['1 campo mudou', '{n} campos mudaram'], guardado: 'Guardado', logo_guardada: 'Logo guardada', numero: 'Número de entrada', sair: 'Sair',
    },
    exemplo: { faixa: 'Este é um exemplo, com dados inventados. Nada do que mudar aqui fica guardado.', nao: 'No exemplo nada é guardado.' },
    erro: {
      numero: 'Confira o número: faltam ou sobram algarismos.', demais: 'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.', whatsapp_fora: 'O WhatsApp do sistema está fora do ar agora. Tente de novo em alguns minutos.',
      codigo: 'O código não confere ou já venceu. Confira o último que chegou, ou peça outro.', senha_errada: 'O número ou a senha não confere. Se esqueceu a senha, entre com um código.', trancada: 'A senha foi errada muitas vezes. Espere 15 minutos, ou entre com um código.',
      atual_errada: 'A senha atual não confere.', codigo_antes: 'Para criar a senha, saia e entre de novo com um código.', senha_curta: 'A senha precisa ter pelo menos 6 letras ou números.', senha_comprida: 'Essa senha é longa demais.', senha_facil: 'Essa senha é fácil de adivinhar. Escolha outra.',
      entrar: 'A sua entrada venceu. Entre de novo para continuar.', documento: 'Esse documento não foi encontrado.', campos: 'Confira os campos marcados em vermelho.', logo: 'Essa imagem não dá para usar. Escolha a logo em JPG ou PNG.', rede: 'Sem conexão com o sistema. Confira a internet e tente de novo.', outro: 'Não foi possível concluir agora. Tente de novo em instantes.',
      campo: { nome: 'O nome da empresa não pode ficar vazio.', telefone: 'Confira o telefone.', email: 'Confira o e-mail.', cep: 'O ZIP tem 5 números.', estado: 'Escolha o estado.', responsavel: 'Escreva o nome com letras.', sinal_padrao: 'Um número de 0 a 100.', garantia: 'Escolha uma da lista.', cor: 'Escolha uma cor.', zelle: 'Só o telefone ou o e-mail do Zelle.', cheque: 'Só o nome que vai no cheque, sem números.', venmo: 'O usuário do Venmo, como @rivera-painting.', cashapp: 'O usuário do Cash App, como $rivera.', link_cartao: 'O endereço da página de pagamento, começando com https.' },
    },
  },
  es: {
    nome: 'Español', central: 'Central', tentar: 'Intentar de nuevo',
    abas: { inicio: 'Inicio', documentos: 'Documentos', negocio: 'Mi negocio' },
    tipo: { estimate: 'Presupuesto', contrato: 'Contrato', invoice: 'Invoice', adendo: 'Orden de cambio' },
    tipos: { todos: 'Todos', estimate: 'Presupuestos', contrato: 'Contratos', invoice: 'Invoices', adendo: 'Órdenes de cambio' },
    situacao: { fechado: 'Aún no lo abre', aberto: 'Cliente lo abrió', aceito: 'Aceptado', assinado: 'Firmado', aprovado: 'Aprobado', paga: 'Pagado', vencido: 'Fuera de plazo', vencida: 'Venció' },
    por: { hora: 'por hora', dia: 'por día', semana: 'por semana', mes: 'por mes', visita: 'por visita', pe_quadrado: 'por pie cuadrado', pe_linear: 'por pie lineal', comodo: 'por cuarto', unidade: 'cada uno' },
    entrar: {
      titulo: 'Entrar a tu central', sub: 'Todos tus documentos, con el número que usas en WhatsApp.',
      numero: 'Número de WhatsApp', fora: 'Si el número no es de Estados Unidos, empieza con + y el código del país.', senha: 'Contraseña', entrar: 'Entrar', pedir: 'Recibir código por WhatsApp', tenho: 'Entrar con la contraseña', esqueci: '¿Primera vez aquí, o olvidaste la contraseña? Recibe un código',
      nova: '¿Todavía no usas Lider Contracts?', oi: 'Manda un hola por WhatsApp', oi_texto: 'Hola, vengo del sitio',
    },
    codigo: { titulo: 'Escribe el código', sub: 'Si el número {numero} ya conversó con Lider Contracts, el código llega a su WhatsApp en instantes.', campo: 'Código de 6 números', trocar: 'Cambiar el número', de_novo: 'Mandar otro código', espera: 'Mandar otro código en {s} segundos' },
    senha: {
      criar: 'Crea una contraseña', criar_sub: 'Las próximas veces entras directo con ella, sin esperar el código.', nova: 'Contraseña nueva', atual: 'Contraseña actual', ver: 'Mostrar', esconder: 'Ocultar', minimo: 'Al menos 6 letras o números.', guardar: 'Guardar contraseña', depois: 'Ahora no', trocar: 'Cambiar la contraseña', guardada: 'Contraseña guardada',
    },
    inicio: {
      ola: 'Hola, {nome}', ola_sem: 'Hola', ativo: 'Activo', plano: 'Plan', planos: { gratis: 'Gratis', plus: 'Plus', pro: 'Pro' }, neste_mes: 'Este mes', documentos: ['1 documento', '{n} documentos'], recentes: 'Documentos recientes', todos: 'Ver todos',
      vazio: 'El primer documento empieza en WhatsApp', vazio_sub: 'Manda un audio con el cliente, el trabajo y el precio. El documento vuelve listo en inglés, y queda guardado aquí.', abrir: 'Abrir WhatsApp',
      falta: { nome: ['Falta el nombre de tu empresa', 'Sale arriba de todo documento.', 'Poner el nombre'], logo: ['Falta tu logo', 'Sale arriba de todo documento, y el papel entero queda en su color.', 'Poner el logo'],
        endereco: ['Falta la dirección de la empresa', 'La ley la pide en el contrato, en el aviso de cancelación.', 'Poner la dirección'], pagamento: ['Falta decir cómo paga el cliente', 'Zelle, Venmo o el cheque salen en el invoice, y el cliente paga al momento.', 'Poner'], senha: ['Crea una contraseña', 'Así la próxima entrada no espera el código.', 'Crear contraseña'] },
    },
    documentos: { busca: 'Cliente, trabajo o número', nada: 'Ningún documento con ese nombre o número.', nada_ainda: 'Los documentos aparecen aquí en cuanto salen por WhatsApp.', nada_do_tipo: 'Ningún documento de este tipo todavía.', mais: 'Mostrar más', versao: 'versión {n}' },
    papel: {
      baixar: 'Descargar PDF', baixando: 'Descargando', mandar: 'Mandar al cliente', copiar: 'Copiar el enlace', copiado: 'Enlace copiado', texto_copiado: 'Texto copiado. Pégalo en el mensaje para el cliente.', fechar: 'Cerrar', o_que: 'Qué ha pasado',
      criado: 'Documento listo', aberto: 'Abierto por el cliente', nao_aberto: 'El cliente todavía no abre el enlace', assinado: { contrato: 'Firmado por {nome}', estimate: 'Aceptado por {nome}', adendo: 'Aprobado por {nome}' }, pago: 'Pagado', espera: { contrato: 'Esperando la firma', estimate: 'Esperando que el cliente acepte', adendo: 'Esperando que el cliente apruebe', invoice: 'Esperando el pago' },
      vence: 'Vence el {data}', venceu: 'Venció el {data}', vale: 'Válido hasta el {data}', ao_receber: 'Vence al recibirlo', ajuste: 'Para cambiar algo de este documento, [pídelo por WhatsApp]. Sale una versión nueva.', ajuste_texto: 'Quiero cambiar el documento {numero}: ', virou: 'Se convirtió en contrato', ver: 'Ver la página del cliente',
    },
    negocio: {
      titulo: 'Mi negocio', sub: 'Esto entra en todo documento nuevo. Los que ya salieron quedan como están.', amostra: 'Así lo ve tu cliente',
      parte: { topo: 'Arriba del documento', contato: 'Contacto y dirección', contrato: 'En el contrato', paga: 'Cómo paga el cliente', acesso: 'Acceso' },
      campo: { nome: 'Nombre de la empresa', logo: 'Logo', cor: 'Color de los documentos', telefone: 'Teléfono', email: 'Correo', endereco: 'Dirección', cidade: 'Ciudad', estado: 'Estado', cep: 'ZIP', responsavel: 'Quién firma por la empresa', sinal_padrao: 'Anticipo habitual, en %', garantia: 'Garantía', seguro: 'Seguro', licenca: 'Número de licencia', zelle: 'Zelle', cheque: 'Cheque a nombre de', venmo: 'Venmo', cashapp: 'Cash App', link_cartao: 'Enlace para pagar con tarjeta', dinheiro: 'Acepto efectivo' },
      dica: { responsavel: 'Nombre y apellido.', sinal_padrao: 'Va automático en todo presupuesto y contrato. Vacío, solo va cuando tú lo digas.', zelle: 'El teléfono o el correo de Zelle.', paga: 'Aparece en el invoice. Nunca pongas aquí el número de una cuenta de banco.', cor: 'Si no eliges, vale el color del logo.' },
      escolher_logo: 'Elegir imagen', trocar_logo: 'Cambiar', tirar_logo: 'Quitar', cor_da_logo: 'Usar el color del logo', tirar_cor: 'Quitar el color', sem: 'Ninguna', nao_dito: 'Sin informar', seguro: { sim: 'La empresa tiene seguro', nao: 'La empresa no tiene seguro' },
      garantias: { '30 days on labor': '30 días en la mano de obra', '90 days on labor': '90 días en la mano de obra', '6 months on labor': '6 meses en la mano de obra', '1 year on labor': '1 año en la mano de obra', '2 years on labor': '2 años en la mano de obra' },
      guardar: 'Guardar', desfazer: 'Deshacer', mudou: ['Cambió 1 campo', 'Cambiaron {n} campos'], guardado: 'Guardado', logo_guardada: 'Logo guardado', numero: 'Número de entrada', sair: 'Salir',
    },
    exemplo: { faixa: 'Este es un ejemplo, con datos inventados. Nada de lo que cambies aquí se guarda.', nao: 'En el ejemplo no se guarda nada.' },
    erro: {
      numero: 'Revisa el número: faltan o sobran cifras.', demais: 'Muchos intentos seguidos. Espera unos minutos e inténtalo de nuevo.', whatsapp_fora: 'El WhatsApp del sistema está fuera de servicio ahora. Inténtalo de nuevo en unos minutos.',
      codigo: 'El código no coincide o ya venció. Revisa el último que llegó, o pide otro.', senha_errada: 'El número o la contraseña no coincide. Si olvidaste la contraseña, entra con un código.', trancada: 'La contraseña se escribió mal muchas veces. Espera 15 minutos, o entra con un código.',
      atual_errada: 'La contraseña actual no coincide.', codigo_antes: 'Para crear la contraseña, sal y entra de nuevo con un código.', senha_curta: 'La contraseña necesita al menos 6 letras o números.', senha_comprida: 'Esa contraseña es demasiado larga.', senha_facil: 'Esa contraseña es fácil de adivinar. Elige otra.',
      entrar: 'Tu entrada venció. Entra de nuevo para continuar.', documento: 'Ese documento no se encontró.', campos: 'Revisa los campos marcados en rojo.', logo: 'Esa imagen no se puede usar. Elige el logo en JPG o PNG.', rede: 'Sin conexión con el sistema. Revisa tu internet e inténtalo de nuevo.', outro: 'No fue posible terminar ahora. Inténtalo de nuevo en un momento.',
      campo: { nome: 'El nombre de la empresa no puede quedar vacío.', telefone: 'Revisa el teléfono.', email: 'Revisa el correo.', cep: 'El ZIP tiene 5 números.', estado: 'Elige el estado.', responsavel: 'Escribe el nombre con letras.', sinal_padrao: 'Un número de 0 a 100.', garantia: 'Elige una de la lista.', cor: 'Elige un color.', zelle: 'Solo el teléfono o el correo de Zelle.', cheque: 'Solo el nombre que va en el cheque, sin números.', venmo: 'El usuario de Venmo, como @rivera-painting.', cashapp: 'El usuario de Cash App, como $rivera.', link_cartao: 'La dirección de la página de pago, que empiece con https.' },
    },
  },
  en: {
    nome: 'English', central: 'Dashboard', tentar: 'Try again',
    abas: { inicio: 'Home', documentos: 'Documents', negocio: 'My business' },
    tipo: { estimate: 'Estimate', contrato: 'Contract', invoice: 'Invoice', adendo: 'Change order' },
    tipos: { todos: 'All', estimate: 'Estimates', contrato: 'Contracts', invoice: 'Invoices', adendo: 'Change orders' },
    situacao: { fechado: 'Not opened yet', aberto: 'Client opened it', aceito: 'Accepted', assinado: 'Signed', aprovado: 'Approved', paga: 'Paid', vencido: 'Expired', vencida: 'Past due' },
    por: { hora: 'per hour', dia: 'per day', semana: 'per week', mes: 'per month', visita: 'per visit', pe_quadrado: 'per sq ft', pe_linear: 'per linear ft', comodo: 'per room', unidade: 'each' },
    entrar: {
      titulo: 'Sign in to your dashboard', sub: 'Every document you have sent, with the number you use on WhatsApp.',
      numero: 'WhatsApp number', fora: 'For a number outside the United States, start with + and the country code.', senha: 'Password', entrar: 'Sign in', pedir: 'Get a code on WhatsApp', tenho: 'Sign in with a password', esqueci: 'First time here, or forgot your password? Get a code',
      nova: 'Not using Lider Contracts yet?', oi: 'Say hi on WhatsApp', oi_texto: 'Hi, I came from the website',
    },
    codigo: { titulo: 'Enter the code', sub: 'If the number {numero} has talked to Lider Contracts, the code reaches its WhatsApp in a moment.', campo: '6-digit code', trocar: 'Change the number', de_novo: 'Send another code', espera: 'Send another code in {s} seconds' },
    senha: {
      criar: 'Create a password', criar_sub: 'Next time you sign in with it, with no code to wait for.', nova: 'New password', atual: 'Current password', ver: 'Show', esconder: 'Hide', minimo: 'At least 6 letters or numbers.', guardar: 'Save password', depois: 'Not now', trocar: 'Change password', guardada: 'Password saved',
    },
    inicio: {
      ola: 'Hello, {nome}', ola_sem: 'Hello', ativo: 'Active', plano: 'Plan', planos: { gratis: 'Free', plus: 'Plus', pro: 'Pro' }, neste_mes: 'This month', documentos: ['1 document', '{n} documents'], recentes: 'Recent documents', todos: 'See all',
      vazio: 'Your first document starts on WhatsApp', vazio_sub: 'Send a voice note with the client, the job and the price. The document comes back ready, and stays here.', abrir: 'Open WhatsApp',
      falta: { nome: ['Your company name is missing', 'It goes at the top of every document.', 'Add the name'], logo: ['Your logo is missing', 'It goes at the top of every document, and the whole page takes its color.', 'Add your logo'],
        endereco: ['Your company address is missing', 'The law asks for it in the contract, on the cancellation notice.', 'Add the address'], pagamento: ['Say how clients pay you', 'Your Zelle, Venmo or check details go on the invoice, so they can pay right away.', 'Add it'], senha: ['Create a password', 'That way your next sign-in needs no code.', 'Create password'] },
    },
    documentos: { busca: 'Client, job or number', nada: 'No document with that name or number.', nada_ainda: 'Documents show up here as soon as they come out on WhatsApp.', nada_do_tipo: 'No documents of this kind yet.', mais: 'Show more', versao: 'version {n}' },
    papel: {
      baixar: 'Download PDF', baixando: 'Downloading', mandar: 'Send to the client', copiar: 'Copy the link', copiado: 'Link copied', texto_copiado: 'Text copied. Paste it in a message to the client.', fechar: 'Close', o_que: 'What has happened',
      criado: 'Document ready', aberto: 'Opened by the client', nao_aberto: 'The client has not opened the link yet', assinado: { contrato: 'Signed by {nome}', estimate: 'Accepted by {nome}', adendo: 'Approved by {nome}' }, pago: 'Paid', espera: { contrato: 'Waiting for the signature', estimate: 'Waiting for the client to accept', adendo: 'Waiting for the client to approve', invoice: 'Waiting for the payment' },
      vence: 'Due {data}', venceu: 'Was due {data}', vale: 'Good until {data}', ao_receber: 'Due on receipt', ajuste: 'To change something in this document, [ask on WhatsApp]. A new version comes out.', ajuste_texto: 'I want to change document {numero}: ', virou: 'Turned into a contract', ver: 'See the client page',
    },
    negocio: {
      titulo: 'My business', sub: 'This goes into every new document. The ones already sent stay as they are.', amostra: 'This is what your client sees',
      parte: { topo: 'At the top of the document', contato: 'Contact and address', contrato: 'In the contract', paga: 'How clients pay you', acesso: 'Sign-in' },
      campo: { nome: 'Company name', logo: 'Logo', cor: 'Document color', telefone: 'Phone', email: 'Email', endereco: 'Street address', cidade: 'City', estado: 'State', cep: 'ZIP', responsavel: 'Who signs for the company', sinal_padrao: 'Usual deposit, in %', garantia: 'Warranty', seguro: 'Insurance', licenca: 'License number', zelle: 'Zelle', cheque: 'Checks payable to', venmo: 'Venmo', cashapp: 'Cash App', link_cartao: 'Card payment link', dinheiro: 'I take cash' },
      dica: { responsavel: 'First and last name.', sinal_padrao: 'Goes into every estimate and contract by itself. Leave it empty to set it each time.', zelle: 'The phone or email of your Zelle.', paga: 'Shown on the invoice. Never put a bank account number here.', cor: 'If you do not pick one, the color of your logo is used.' },
      escolher_logo: 'Choose an image', trocar_logo: 'Change', tirar_logo: 'Remove', cor_da_logo: 'Use the logo color', tirar_cor: 'Remove the color', sem: 'None', nao_dito: 'Not set', seguro: { sim: 'The company is insured', nao: 'The company is not insured' },
      garantias: { '30 days on labor': '30 days on labor', '90 days on labor': '90 days on labor', '6 months on labor': '6 months on labor', '1 year on labor': '1 year on labor', '2 years on labor': '2 years on labor' },
      guardar: 'Save', desfazer: 'Undo', mudou: ['1 field changed', '{n} fields changed'], guardado: 'Saved', logo_guardada: 'Logo saved', numero: 'Sign-in number', sair: 'Sign out',
    },
    exemplo: { faixa: 'This is a sample, with made-up data. Nothing you change here is saved.', nao: 'Nothing is saved in the sample.' },
    erro: {
      numero: 'Check the number: there are digits missing or extra ones.', demais: 'Too many tries in a row. Wait a few minutes and try again.', whatsapp_fora: 'The WhatsApp of the system is down right now. Try again in a few minutes.',
      codigo: 'The code does not match or has expired. Check the latest one, or ask for another.', senha_errada: 'The number or the password does not match. If you forgot it, sign in with a code.', trancada: 'Too many wrong passwords. Wait 15 minutes, or sign in with a code.',
      atual_errada: 'The current password does not match.', codigo_antes: 'To create a password, sign out and sign in again with a code.', senha_curta: 'The password needs at least 6 letters or numbers.', senha_comprida: 'That password is too long.', senha_facil: 'That password is easy to guess. Choose another one.',
      entrar: 'Your session has expired. Sign in again to continue.', documento: 'That document was not found.', campos: 'Check the fields marked in red.', logo: 'That image cannot be used. Choose your logo as a JPG or PNG.', rede: 'No connection to the system. Check your internet and try again.', outro: 'This could not be done right now. Try again in a moment.',
      campo: { nome: 'The company name cannot be empty.', telefone: 'Check the phone number.', email: 'Check the email.', cep: 'The ZIP has 5 digits.', estado: 'Choose the state.', responsavel: 'Write the name with letters.', sinal_padrao: 'A number from 0 to 100.', garantia: 'Choose one from the list.', cor: 'Choose a color.', zelle: 'Only the phone or email of your Zelle.', cheque: 'Only the name for the check, with no numbers.', venmo: 'Your Venmo username, like @rivera-painting.', cashapp: 'Your Cash App username, like $rivera.', link_cartao: 'The address of the payment page, starting with https.' },
    },
  },
};
