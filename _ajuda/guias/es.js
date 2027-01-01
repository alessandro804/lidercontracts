// A AJUDA, EM ESPANHOL. Mesmos guias e mesmas imagens de pt.js, na mesma ordem
'use strict';
module.exports = {
  raiz: 'es/ayuda', lang: 'es', app: 'es',
  tela: { ajuda: 'Ayuda', titulo: '¿Cómo podemos ayudarte?', sub: '{n} guías cortas, con las pantallas del sistema por dentro.', procurar: '¿Qué quieres hacer?', mais: 'Lo más buscado', assuntos: 'Por tema', todos: 'Todos los temas', nesta: 'En esta página', atualizado: 'Actualizado el {data}', copiar: 'Copiar el enlace', copiado: 'Enlace copiado', ampliar: 'Ampliar', fechar: 'Cerrar', nada: 'Nada con esas palabras. Prueba otra, o pregunta por WhatsApp.', veja: 'Sigue por aquí', conversa: 'La conversación en WhatsApp', exemplo: 'Ejemplo con personas inventadas. Las respuestas son las del sistema.', encaminhada: 'Reenviado', audio: 'Audio', falta: '¿No encontraste lo que buscabas?', falta_sub: 'Cuenta qué pasó, y una persona te responde.', falar: 'Hablar por WhatsApp', testar: 'Crear cuenta gratis', testar_sub: 'El primer documento de cada tipo es gratis, sin tarjeta.', tela: 'Pantalla de Lider Contracts', inicio: 'Inicio', desc: 'Centro de ayuda de Lider Contracts: paso a paso con las pantallas del sistema para hacer presupuestos, contratos e invoices por WhatsApp y cobrarle al cliente.', guias: ['1 guía', '{n} guías'], numero: 'número {n} en la imagen' },
  mais: ['criar', 'orcamento', 'codigo', 'pagamento', 'adendo', 'assinar', 'publica', 'cancelar'],
  assuntos: {
    comecar: ['primeros-pasos', 'Primeros pasos', 'Crear la cuenta, entrar y dejar lista la empresa.'],
    documentos: ['documentos', 'Documentos por WhatsApp', 'Presupuesto, contrato, invoice y orden de cambio, contando por audio.'],
    cliente: ['tu-cliente', 'Tu cliente', 'Qué ve, cómo firma y cómo responderle en inglés.'],
    receber: ['cobrar', 'Recibir el pago', 'Anotar lo que entró, recordar a quien debe y cerrar el año.'],
    pagina: ['fotos-y-pagina', 'Fotos y página pública', 'Antes y después, pedidos de presupuesto y reseñas.'],
    conta: ['cuenta-y-plan', 'Cuenta y plan', 'Planes, cancelación, contraseña y cierre.'],
  },
  guias: {
    funciona: ['comecar', 'como-funciona', 'Cómo funciona Lider Contracts', 'Cómo funciona', 'Cuentas el trabajo por WhatsApp, revisas el resumen en tu idioma y recibes el documento listo en inglés.', `
Todo pasa en dos lugares. En **WhatsApp**, cuentas el trabajo y recibes el documento. En la **central**, que se abre en el navegador del celular o de la computadora, quedan guardados los documentos, los pagos y los datos de la empresa.

## Del trabajo al dinero
1. Manda un audio o un texto con el cliente, el trabajo y el precio.
2. Revisa el resumen, que llega en español, y responde **1**.
3. Reenvía al cliente el PDF y el enlace que vuelven, en inglés.
4. Él acepta o firma desde el celular, y el aviso llega a tu WhatsApp.
5. Al terminar el trabajo, pide el **invoice**. Cuando entre el dinero, escribe **pagado**.

[conversa orcamento]

## Los cuatro documentos
- **Presupuesto** (estimate): el precio, antes de cerrar.
- **Contrato**: lo que se acordó, para que el cliente lo firme.
- **Invoice**: el cobro, con las formas de pagar.
- **Orden de cambio** (change order): el trabajo extra en un contrato que ya existe.

## Lo que te toca revisar
El texto se arma con ayuda de inteligencia artificial, que puede equivocarse. Por eso nada sale sin tu **1**. Lee el resumen antes: eso es lo que se vuelve el documento.

! Lider Contracts no es abogado. Para una obra grande, o un caso fuera de lo común, consulta a uno antes de firmar.
`, ['criar', 'orcamento', 'negocio']],
    criar: ['comecar', 'crear-cuenta', 'Cómo crear tu cuenta', 'Crear la cuenta', 'Toma un minuto. La cuenta queda en tu número de WhatsApp, y el plan Gratis no pide tarjeta.', `
## Completar los datos
1. Abre [lidercontracts.com/app](/app/?criar&lang=es) y elige el plan.
2. Escribe tu nombre y el de la empresa.
3. Toca {criar.confirmar}.

[img criar] La pantalla para crear la cuenta

- ((1)) El plan. En el **Gratis** sale un documento de cada tipo, con marca de agua.
- ((2)) Tu nombre completo, que firma los contratos.
- ((3)) El nombre de la empresa. Si todavía no tienes una, déjalo en blanco: los documentos salen a tu nombre.
- ((4)) Tu correo, si quieres recibir los avisos del plan y de la seguridad de la cuenta.
- ((5)) El botón que abre WhatsApp.

## Confirmar en WhatsApp
WhatsApp se abre con un mensaje ya escrito. **Envíalo sin cambiar nada**, porque así el sistema reconoce tu registro. La respuesta trae un enlace que entra directo a la central, y un código de 6 números para quien tiene la página abierta en la computadora. Los dos valen por 15 minutos.

! Envíalo desde el número que usas con tus clientes. Ahí queda la cuenta.

## Preguntas comunes
? Envié el mensaje y no pasó nada | Toca {criar.a_mostra}, en la misma pantalla. El mensaje va de nuevo, ahora con el código a la vista.
? Mi número es de otro país. ¿Funciona? | Sí. Un número de fuera de Estados Unidos empieza con + y el código del país.
? Elegí un plan de pago. ¿Cuándo pago? | Después de confirmar el número. El enlace de la respuesta abre la página de pago, con tarjeta.
`, ['entrar', 'negocio', 'codigo']],
    entrar: ['comecar', 'entrar-a-la-central', 'Cómo entrar a la central', 'Entrar a la central', 'Entra con tu número de WhatsApp, con código o contraseña, en el celular o la computadora.', `
## Entrar con código
1. Abre [lidercontracts.com/app](/app/).
2. Escribe el número de WhatsApp de la cuenta.
3. Toca {entrar.pedir}, y escribe los 6 números que lleguen por WhatsApp y al correo de la cuenta.

[img entrar] La pantalla para entrar

- ((1)) El número con el que creaste la cuenta.
- ((2)) Pide el código, que vale por 10 minutos.
- ((3)) Entra con la contraseña, si ya creaste una.
- ((4)) Para quien todavía no tiene cuenta.

## Entrar con contraseña
Después de la primera entrada, puedes [crear una contraseña](senha) y no esperar más el código.

! El código solo llega a un número que ya tiene cuenta, y la pantalla avisa cuando no la tiene. Si es tu primera vez, [crea la cuenta](criar) antes.
`, ['codigo', 'senha', 'inicio']],
    inicio: ['comecar', 'pantalla-de-inicio', 'Conoce la pantalla de Inicio', 'La pantalla de Inicio', 'El último documento, lo que falta cobrar, los números del año y lo que falta completar.', `
## El resumen del día
[img inicio] La parte de arriba de Inicio

- ((1)) El último documento. Tócalo para abrirlo.
- ((2)) {inicio.a_receber}: la suma de los invoices abiertos, y cuántos ya vencieron.
- ((3)) {inicio.recebido}: los pagos que anotaste este mes.
- ((4)) Tu plan, y cuántos documentos salieron.

Mientras falte algún dato de la empresa, como el logo o la dirección, aparece un aviso arriba con el botón para completarlo.

## Del presupuesto al dinero
[img numeros] Los números de los últimos 12 meses

- ((1)) El camino del dinero: cuánto propusiste, cerraste, cobraste y recibiste.
- ((2)) El rango de precio en el que tus clientes más dicen que sí.
- ((3)) El [informe del año](relatorio), para el contador.

! Los números salen de lo que pasó por el sistema. Un pago que no anotaste no aparece aquí.
`, ['documentos', 'pagamento', 'relatorio']],
    negocio: ['comecar', 'preparar-la-empresa', 'Cómo dejar lista tu empresa', 'Preparar la empresa', 'El logo, la dirección y las formas de pago entran solos en todo documento nuevo. Complétalos una sola vez.', `
Abre {abas.negocio} en la central. Lo que cambies ahí vale para los próximos documentos; los que ya salieron quedan como están.

## Nombre, logo y color
[img negocio-topo] Lo que va arriba del documento

- ((1)) El nombre de la empresa.
- ((2)) El logo, en JPG o PNG.
- ((3)) El color de los documentos. Si no eliges, vale el color del logo.

El logo también puede ir por WhatsApp: manda la imagen y di que es tu logo.

## Lo que entra en el contrato
[img negocio-contrato] Los datos del contrato

- ((1)) Quién firma por la empresa, con nombre y apellido.
- ((2)) El anticipo que sueles pedir. Entra solo en todo presupuesto y contrato.
- ((3)) La garantía de la mano de obra.

Completa también la dirección de la empresa. La ley la pide en el aviso de cancelación del contrato. Puede ser la de tu casa o la de correspondencia.

## Cómo paga el cliente
[img negocio-paga] Las formas de pago que salen en el invoice

Completa solo las que aceptas. El cliente ve cada una en el invoice, con un botón para copiar.

! Nunca escribas el número de tu cuenta de banco. Zelle, con teléfono o correo, resuelve sin exponer la cuenta.

## Los avisos por correo
[img acesso] El correo de los avisos, en Mi perfil

Toca el botón con el dibujo de una persona, que abre {perfil.titulo}. En {perfil.dados}, escribe el correo donde quieres enterarte del vencimiento del plan, del pago, del límite de documentos y de la seguridad de la cuenta. Tu cliente nunca ve ese correo. Para dejar de recibirlos, desmarca {negocio.campo.avisos}.
`, ['orcamento', 'invoice', 'publica']],
    suporte: ['comecar', 'hablar-con-soporte', 'Cómo hablar con soporte', 'Hablar con soporte', 'Una persona responde por WhatsApp o por correo.', `
## Por dónde escribir
- **WhatsApp**: [abre la conversación con soporte](zap).
- **Correo**: alessandro@lidercommerce.com.br. Usa este para reembolsos, copia de tus datos y temas de privacidad.

## Qué escribir
1. El número de WhatsApp de tu cuenta.
2. El número del documento, que está arriba de él, como **1042**.
3. Lo que hiciste y lo que apareció. Una foto de la pantalla ayuda.

! Nunca mandes tu contraseña ni el código de entrada, ni siquiera a soporte. Nadie de Lider Contracts los pide.

El número que arma los documentos es otro. Ahí cuentas trabajos; en el de soporte, hablas con una persona.
`, ['codigo', 'entendeu', 'cancelar']],

    orcamento: ['documentos', 'hacer-presupuesto', 'Cómo hacer un presupuesto en inglés', 'Hacer un presupuesto', 'Cuenta el cliente, el trabajo y el precio en un audio. El estimate vuelve en inglés, listo para mandar.', `
## Contar el trabajo
Habla a tu manera, en español. Tres cosas bastan: **el cliente, el trabajo y el precio**.

[conversa orcamento]

Lo que más ayuda, si ya lo sabes:
- el día en que empiezas y el día en que terminas;
- el anticipo, en porcentaje o en dólares;
- si el material está en el precio, se cobra aparte o lo compra el cliente;
- lo que **no** está incluido.

Si falta algo importante, el sistema pregunta. Lo que no digas no entra: no inventa material, plazo ni garantía.

## Revisar y mandar
1. Lee el resumen, con el nombre, los valores y las fechas.
2. Responde **1** para generar, o **2** para ajustar.
3. Reenvía al cliente el PDF y el mensaje con el enlace, o copia el texto y pégalo en un SMS.

## Lo que recibe el cliente
[img cliente-orcamento] La página que abre el enlace, en el celular del cliente

- ((1)) Tu marca y el número del documento.
- ((2)) El precio.
- ((3)) El botón para aceptar. Cuando lo toca, recibes el aviso.

## Preguntas comunes
? ¿Por cuánto tiempo vale el precio? | Por 30 días. Para cambiarlo, di por cuántos días mantienes el precio.
? ¿Puedo cobrar por hora o por visita? | Sí. Di, por ejemplo, "45 por hora" o "160 por limpieza, cada dos semanas".
? El cliente aceptó. ¿Y ahora? | Escribe **contrato**. Sale con los mismos datos. [Mira cómo](contrato).
`, ['contrato', 'mudar', 'preco']],
    contrato: ['documentos', 'hacer-contrato', 'Cómo hacer un contrato', 'Hacer un contrato', 'Cuando el cliente acepte el presupuesto, escribe contrato. Sale con los mismos datos, para firmar desde el celular.', `
## Del presupuesto al contrato
1. Escribe **contrato** en la conversación. Si tienes más de un trabajo, di el nombre del cliente.
2. Revisa el resumen, con la dirección, el anticipo y las cláusulas.
3. Responde **1**. En ese momento firmas por tu empresa.
4. Reenvía el PDF y el enlace al cliente.

[conversa contrato]

También puedes empezar directo por el contrato, contando el trabajo en un audio.

## Las cláusulas
El resumen lista, en español, las que entran solas: cambios solo por escrito, problema escondido, atraso por lluvia, pago atrasado y otras. Para quitar o agregar una, solo dilo.

Si piensas publicar las fotos del trabajo, pide **autorización para publicar fotos**. El sí del cliente ya viene escrito.

## Antes de empezar el trabajo
Cuando el contrato lleva el plazo que la ley da al cliente para cancelar, el aviso de la firma dice hasta qué día va. Espera a que pase ese día antes de comprar material o empezar.

! En remodelación de casas, algunos estados limitan el anticipo. Cuando el tuyo pasa del límite, el resumen avisa.
`, ['assinar', 'adendo', 'invoice']],
    invoice: ['documentos', 'hacer-invoice', 'Cómo hacer un invoice', 'Hacer un invoice', 'Cobra el anticipo, una parte o el resto. El sistema descuenta lo que ya entró y le muestra al cliente cómo pagar.', `
## Cobrar
1. Escribe **invoice**, o cuenta que terminaste el trabajo.
2. Revisa cuánto ya se pagó y cuánto falta.
3. Responde **1** y reenvíalo al cliente.

[conversa invoice]

## Cobrar solo una parte
Di cuál: "cobra el anticipo de Karen", "cobra la mitad" o "cobra 800 ahora". Cada cobro se vuelve un invoice, y el del final ya descuenta lo que entró antes.

## Lo que ve el cliente
[img cliente-pagar] Cómo pagar, en la página del invoice

- ((1)) Tus formas de pago, con el botón para copiar.
- ((2)) Donde él avisa que ya pagó.

Cuando avisa, el mensaje llega a tu WhatsApp. **Revisa tu cuenta antes** y solo entonces [anota el pago](pagamento).

## Preguntas comunes
? ¿Puedo poner fecha de vencimiento? | Sí. Di "vence en 15 días" o el día exacto. Sin eso, vence al recibirlo.
? El cliente ya pagó, y quiere un recibo | Pide el invoice diciendo que ya se pagó. Sale como pagado y sirve de recibo.
? ¿Y lo que el cliente pidió de más? | La [orden de cambio](adendo) que aprobó entra sola en el próximo invoice de ese contrato.
`, ['pagamento', 'lembretes', 'adendo']],
    adendo: ['documentos', 'hacer-orden-de-cambio', 'Cómo cobrar el trabajo extra con una orden de cambio', 'Trabajo extra (orden de cambio)', 'El cliente pidió algo más a mitad del trabajo. Cuéntalo con el precio, y él lo aprueba desde el celular antes de que empieces.', `
## Hacer la orden de cambio
1. Cuenta qué pidió y cuánto cuesta.
2. Revisa el precio del extra y cuánto pasa a ser el contrato.
3. Responde **1** y reenvía el enlace.

[conversa adendo]

## Lo que aprueba el cliente
[img cliente-adendo] La página de la orden de cambio

- ((1)) El precio de antes y el nuevo precio del contrato.
- ((2)) Lo que se agrega.
- ((3)) El botón para aprobar.

! Empieza el extra solo después de la aprobación. Eso prueba que el precio se acordó.

## Preguntas comunes
? El cliente todavía no firmó el contrato | Entonces el extra entra en el mismo contrato, que sale como versión nueva.
? Es un cambio sin costo, como otro color | Di que el precio no cambia. Sale una orden de cambio en cero, y el cambio queda registrado.
? ¿Cuándo paga el extra? | Al final, junto con lo que falta del contrato. Para cobrarlo antes, dilo al pedir la orden de cambio.
`, ['invoice', 'contrato', 'assinar']],
    mudar: ['documentos', 'cambiar-un-documento', 'Cómo cambiar un documento que ya salió', 'Cambiar un documento', 'Di qué está mal por WhatsApp. Sale una versión nueva, y el número sigue siendo el mismo.', `
## Pedir el cambio
Escribe o di qué cambiar. Si ya mandaste otros documentos después, di el nombre del cliente o el número.

[conversa ajuste]

Revisa el resumen y responde **1**. La versión nueva llega con el PDF y el enlace. Mándala de nuevo al cliente.

## Desde la central
Abre el documento en {abas.documentos}. Al final de la pantalla hay un atajo que abre WhatsApp con el número del documento ya escrito.

## Preguntas comunes
? El cliente ya había firmado | La versión nueva se tiene que firmar otra vez, porque la firma valía para el texto anterior.
? Solo quiero recibir el mismo documento otra vez | Pide "manda de nuevo el contrato de Karen", o descarga el PDF en la central.
? Puse el logo después. ¿Se puede rehacer? | Sí. Al recibir el logo, el sistema ofrece mandar el último documento otra vez, ya con él.
`, ['orcamento', 'documentos', 'entendeu']],
    preco: ['documentos', 'cuanto-cobrar', 'Cómo saber cuánto cobrar', 'Cuánto cobrar', 'Pregunta el rango de precio de la zona y mira cuánto te queda después del ayudante y del material.', `
## El rango de la zona
Pregunta, por ejemplo: **"¿cuánto cobrar por pintar 3 cuartos en Orlando?"**. La respuesta trae el rango que se cobra ahí, el promedio, una sugerencia y la dirección de las páginas de donde salieron los números.

Mientras más digas del tamaño y de lo que está incluido, mejor el rango.

## Cuánto te queda
Responde **2** y cuenta tus costos. El sistema hace la cuenta.

[conversa preco]

Cuando el precio te convenza, responde **1**. Entra en el presupuesto.

! El rango es una referencia tomada de páginas públicas. El precio correcto depende del lugar, del acceso y del estado de la casa.
`, ['orcamento', 'inicio', 'negocio']],

    assinar: ['cliente', 'como-firma-el-cliente', 'Qué ve el cliente y cómo firma', 'Cómo firma el cliente', 'El enlace se abre en el celular, sin aplicación y sin registro. El cliente lee, firma con el dedo o escribiendo su nombre, y descarga su copia.', `
## La página del contrato
[img cliente-contrato] El contrato en el celular del cliente

- ((1)) Tu logo y tu color.
- ((2)) El trabajo y el precio.
- ((3)) El botón para firmar, siempre a la vista.

Pruébalo tú mismo en el [contrato de ejemplo](https://sign.lidercontracts.com/demo). Firma las veces que quieras: no se guarda nada.

## Firmar
[img cliente-assinar] La hoja de firma

El cliente confirma el nombre, firma y envía. El sistema registra la fecha, la hora y desde dónde se firmó, que es lo que prueba la firma.

## Después de la firma
Recibes por WhatsApp el aviso y la copia firmada. El cliente descarga la suya en la misma página.

## Preguntas comunes
? El cliente quiere firmar en papel | Imprime el PDF. Si va a ser otro día, pide el contrato de nuevo ese día, para que el plazo de cancelación salga bien.
? El cliente dice que el enlace no abre | Copia el enlace otra vez en la central, en {papel.copiar}, y mándalo por SMS.
? ¿Yo también tengo que firmar? | Firmas cuando respondes **1** al resumen del contrato, con el nombre que está en {negocio.campo.responsavel}.
`, ['contrato', 'documentos', 'ingles']],
    documentos: ['cliente', 'seguir-documentos', 'Cómo seguir tus documentos', 'Seguir tus documentos', 'Mira quién abrió, quién firmó y quién pagó, y descarga cualquier documento otra vez.', `
## La lista
[img documentos] Los documentos en la central

- ((1)) Busca por cliente, trabajo o número.
- ((2)) Muestra solo un tipo de documento.
- ((3)) La situación de cada uno.

## Qué quiere decir cada situación
- {situacao.fechado}: nadie abrió el enlace todavía. El mensaje se pudo haber perdido.
- {situacao.aberto}: lo vio, y todavía no responde.
- {situacao.aceito}, {situacao.assinado} o {situacao.aprovado}: está cerrado.
- {situacao.vencido}: pasó el plazo del presupuesto.
- {situacao.vencida}: el invoice pasó del día de pago.
- {situacao.disse}: revisa tu cuenta antes de [anotarlo](pagamento).

## Dentro de un documento
[img documento] Un contrato ya firmado

- ((1)) Lo que pasó, con el día y la hora.
- ((2)) Descarga el PDF.
- ((3)) Copia el enlace del cliente.
`, ['pagamento', 'mudar', 'assinar']],
    ingles: ['cliente', 'responder-en-ingles', 'Cómo responder al cliente en inglés', 'Responder en inglés', 'Reenvía el mensaje del cliente. Vuelve la traducción y una respuesta lista para mandar.', `
## Entender y responder
1. En WhatsApp, mantén presionado el mensaje del cliente y reenvíalo a Lider Contracts. Si llegó por SMS, cópialo y pégalo.
2. Lee lo que dijo, en tu idioma.
3. Reenvía la respuesta en inglés, o cópiala en un SMS.

[conversa ingles]

## Cambiar el tono
Si quieres la respuesta más firme, más amable o más corta, solo pídelo. También puedes decir qué responder: "dile que solo puedo el jueves".

## Fotos y papeles
Manda la foto de un trabajo, de una carta o de una etiqueta, y pregunta qué es.

! Leer una foto no reemplaza la visita de un profesional con licencia. En casos de gas, electricidad o estructura, llama a uno.
`, ['assinar', 'orcamento', 'lembretes']],

    pagamento: ['receber', 'anotar-un-pago', 'Cómo anotar un pago', 'Anotar un pago', 'Escribe pagado por WhatsApp, o anótalo en la central. El invoice se vuelve recibo en el mismo enlace.', `
## Por WhatsApp
Escribe **pagado**. Con más de un invoice abierto, di de quién: "Karen pagó". También vale para una parte: "Karen pagó 500 por Zelle".

## En la central
1. Abre el invoice en {abas.documentos}.
2. Toca {papel.recebi}.
3. Revisa el valor, la forma y el día, y toca {papel.anotar}.

[img invoice] Un invoice vencido

- ((1)) Lo que ya pasó, y cuándo viene el próximo recordatorio.
- ((2)) {papel.recebi}, para anotar el pago.
- ((3)) El texto de cobro en inglés, listo para mandar.

[img anotar] Anotar lo que entró

- ((1)) Cuánto entró. Si fue solo una parte, escribe solo eso.
- ((2)) Cómo se pagó.
- ((3)) El día.

## El recibo
Con todo pagado, el enlace que ya tiene el cliente pasa a mostrar el recibo.

! Cuando el cliente avisa que pagó, mira primero tu cuenta. El comprobante falso es una estafa común.

## Preguntas comunes
? Lo anoté mal | Abre el invoice y toca {papel.desfazer}, o cuenta el valor correcto por WhatsApp.
? ¿El sistema recibe el dinero? | No. El cliente te paga directo a ti, por Zelle, cheque o como prefieras.
`, ['lembretes', 'invoice', 'relatorio']],
    lembretes: ['receber', 'recordatorios-de-cobro', 'Cómo funcionan los recordatorios de cobro', 'Recordatorios de cobro', 'El día de cobrar, el texto en inglés llega listo a tu WhatsApp. Quien lo manda al cliente eres tú.', `
## Cuándo llegan
En el vencimiento, y después a los 7, 14 y 21 días, mientras el invoice siga abierto. El que vence al recibirlo tiene su primer recordatorio 3 días después de salir. Llegan en horario de trabajo, y nunca en domingo ni feriado.

El tono sube de a poco: primero un recordatorio corto, luego la pregunta de si hubo algún problema, después un plazo y, por último, un aviso formal.

[conversa lembrete]

## Qué responder
- **pagado**: el dinero entró, y los recordatorios paran.
- **no llegó**: el cliente dijo que pagó, pero no aparece en tu cuenta. Vuelve un texto para pedirle que lo revise.
- "quedó de pagar el viernes": el próximo recordatorio pasa a ese día.
- **parar recordatorios**: los apaga todos. Para volver, **activar recordatorios**.

## Preguntas comunes
? ¿El sistema le cobra a mi cliente? | No. Escribe el texto, y tú decides si lo mandas.
? Quiero cobrar ahora, sin esperar el día | Escribe "cóbrale a Tom", o toca {papel.mandar_lembrete} en el invoice.
? ¿Quién me debe? | Pregúntalo por WhatsApp. La lista trae el nombre, el valor y desde cuándo.
`, ['pagamento', 'invoice', 'ingles']],
    relatorio: ['receber', 'informe-del-ano', 'Cómo sacar el informe del año para el contador', 'Informe del año', 'Lo que entró, por mes y por cliente, en PDF u hoja de cálculo.', `
## Descargarlo en la central
1. Abre {abas.inicio} y baja hasta el informe.
2. Elige el año.
3. Descarga el **PDF** o la {numeros.planilha}, con un pago por línea.

[img relatorio] El informe, en la pantalla de Inicio

## Pedirlo por WhatsApp
Escribe **informe**. Para otro año, di cuál: "informe de 2026".

! Solo entra el pago que se anotó. Si faltó alguno, [anótalo](pagamento) y descarga de nuevo.

El informe muestra lo que recibiste. No calcula impuestos: eso le toca a tu contador.
`, ['pagamento', 'inicio', 'lembretes']],

    fotos: ['pagina', 'antes-y-despues', 'Cómo guardar el antes y después del trabajo', 'Antes y después', 'Manda las fotos por WhatsApp. Salen en el invoice y se vuelven una imagen y un video listos para publicar.', `
## Mandar las fotos
1. Antes de empezar, manda la foto del lugar y di que es el **antes**.
2. Al final, manda la de cómo quedó y di que es el **después**.
3. Si tienes más de un trabajo abierto, di el nombre del cliente.

[conversa fotos]

Caben 8 fotos de antes y 8 de después en cada trabajo.

## Dónde aparecen
- Las de antes salen en el presupuesto y el contrato, y las dos salen en el invoice, con la fecha.
- Con el antes y el después, recibes por WhatsApp una imagen y un video listos para publicar.
- Las que elijas pueden aparecer en tu [página pública](publica).

[img cliente-fotos] Las fotos en el invoice del cliente

! Antes de publicar, ten el sí del dueño del lugar. Puede venir escrito en el contrato: pide **autorización para publicar fotos**.

## Preguntas comunes
? La foto no abrió | Mándala como foto, y no como archivo.
? Mandé la foto equivocada | Pide que la quiten, o abre el documento en la central y toca {papel.tirar}. La foto que ya salió en un documento se queda con él.
? ¿Aparece la dirección de la casa? | No. El lugar que el celular guarda dentro de la foto se borra.
`, ['publica', 'invoice', 'pedidos']],
    publica: ['pagina', 'pagina-publica', 'Cómo publicar tu página', 'Tu página pública', 'Una página en inglés con tu marca y tus trabajos, donde el cliente pide un presupuesto.', `
## Armar la página
Abre {abas.negocio} y ve hasta {vitrine.titulo}. Por ahora es gratis en todos los planes.

[img publicar] Los datos de la página

- ((1)) El enlace de tu página, para copiar y mandar.
- ((2)) Lo que haces, hasta 4 opciones.
- ((3)) Las ciudades que atiendes.
- ((4)) Márcalo para aparecer también en el buscador.

[img trabalhos] Los trabajos que se muestran

- ((1)) Elige hasta 12 trabajos con antes y después.
- ((2)) Confirma que los dueños de los lugares lo permitieron.
- ((3)) Publica, o guarda lo que cambió.

## Cómo la ve el cliente
[img pagina-publica] La página de ejemplo, en el celular

Mira la [página de ejemplo](https://sign.lidercontracts.com/pro/demo) completa.

## El buscador
Quien marca la opción aparece en el [buscador por ciudad y trabajo](https://sign.lidercontracts.com/pro/). Nadie paga para salir primero.

! Escribe solo lo que es verdad sobre licencia y seguro. La página es pública, y el cliente lo revisa.

## Preguntas comunes
? Todavía no tengo fotos | [Manda el antes y el después](fotos) de un trabajo por WhatsApp, y aparece en la lista.
? Quiero quitarla | Toca {vitrine.desligar}. Los datos siguen guardados.
`, ['pedidos', 'fotos', 'avaliacoes']],
    pedidos: ['pagina', 'pedidos-de-presupuesto', 'Cómo responder un pedido de presupuesto', 'Pedidos de presupuesto', 'El pedido hecho en tu página llega por WhatsApp. Responde solo el precio, y el presupuesto sale listo.', `
## Cuando llega el pedido
El mensaje trae el nombre, el teléfono, el trabajo y para cuándo lo quiere. Junto viene un texto en inglés para que respondas pronto, por SMS.

[conversa pedido]

1. Responde solo el precio, como **1800**.
2. Revisa el resumen y responde **1**.
3. Manda el enlace al cliente por SMS.

Si el trabajo cambió después de hablar, cuenta por audio cómo quedó.

## En la central
[img pedidos] Los pedidos, en Mi negocio

Quien cerró aparece marcado como {vitrine.virou}.

! Responde el mismo día. Quien pide un presupuesto suele pedirlo a más de una empresa.

## Preguntas comunes
? Llegaron dos pedidos juntos | Escribe el nombre con el precio: "Emily 1800".
? ¿Lider Contracts garantiza cuántos pedidos llegan? | No. Muestra la página y entrega los pedidos. Mandar tu enlace a los clientes ayuda a traer más.
`, ['orcamento', 'publica', 'avaliacoes']],
    avaliacoes: ['pagina', 'resenas', 'Cómo recibir reseñas de los clientes', 'Reseñas', 'El cliente que cerró y pagó te califica en tu página, y el pedido para Google llega listo a tu WhatsApp.', `
## En tu página
Quien aceptó el trabajo por el enlace y ya pagó puede calificar de 1 a 5 estrellas, en el mismo recibo. Recibes el aviso, y la reseña aparece en tu [página pública](publica).

[img avaliacoes] Las reseñas, en Mi negocio

La nota aparece como vino, buena o mala. La empresa no la edita ni la borra. El cliente puede cambiar la suya por 30 días.

## En Google
1. Abre business.google.com con la cuenta de la empresa.
2. Toca **Leer reseñas** y después **Consigue más reseñas**.
3. Copia el enlace y pégalo en WhatsApp, o en {negocio.campo.link_avaliacao}, en {abas.negocio}.

Dos días después de que cada cliente pague todo, el pedido en inglés llega listo, una sola vez para cada uno. Solo reenvíalo.

! No ofrezcas descuento ni regalo a cambio de una reseña. Google lo prohíbe, y los Términos de Uso también.

## Preguntas comunes
? Recibí una reseña falsa u ofensiva | Escribe a [soporte](suporte) con el nombre que aparece en ella. Solo se quita la que sea falsa, ofensiva o tenga datos de alguien.
? No quiero recibir esos avisos | Escribe **parar reseñas**.
`, ['publica', 'pedidos', 'pagamento']],

    planos: ['conta', 'planes', 'Los planes y cuántos documentos tiene cada uno', 'Planes', 'Gratis para probar, Plus con 20 documentos al mes y Pro sin límite.', `
## Qué tiene cada uno
- **Gratis**: un documento de cada tipo, con marca de agua, sin tarjeta.
- **Plus**: $9 al mes, con 20 documentos al mes, o $48 al año, con 120 documentos al año.
- **Pro**: $23 al mes, o $216 al año, con documentos ilimitados.

En los planes de pago, los documentos salen solo con tu marca, también los que ya mandaste.

## Suscribirte o cambiar
1. Abre {abas.plano} en la central.
2. Elige {plano.anual} o {plano.mensal}.
3. Toca el plan que quieres y paga con tarjeta.

[img planos] Los planes, en la central

- ((1)) Por año o por mes.
- ((2)) El precio y lo que trae cada plan.
- ((3)) El botón para suscribirte.

[img plano] Tu plan

- ((1)) Cuántos documentos salieron en este período.
- ((2)) Cambia la tarjeta y muestra las facturas.
- ((3)) [Cancela el plan](cancelar).

## Preguntas comunes
? ¿Qué cuenta como documento? | Cada presupuesto, contrato, invoice u orden de cambio nuevo que sale en PDF. La versión nueva de un documento que ya salió no cuenta. Pregunta **mi plan** por WhatsApp para ver cuántos quedan.
? El banco cobró una comisión | La empresa está en Brasil, y el banco de tu tarjeta puede cobrar una comisión por compra internacional.
? La tarjeta fue rechazada | El plan sigue hasta por 3 semanas mientras se intenta el cobro de nuevo. Cambia la tarjeta en {plano.cuidar}.
`, ['cancelar', 'criar', 'suporte']],
    cancelar: ['conta', 'cancelar-y-reembolso', 'Cómo cancelar el plan y pedir reembolso', 'Cancelar y reembolso', 'Cancela cuando quieras, sin multa. Dentro de los 7 días después del primer pago, se devuelve todo.', `
## Cancelar
Por **WhatsApp**: escribe **cancelar plan** y responde **1**.

En la **central**: abre {abas.plano}, toca {plano.cancelar} y confirma.

El plan vale hasta el final del período ya pagado, y no se cobra nada más. Tus documentos siguen guardados.

## Pedir reembolso
Dentro de los 7 días después del primer pago, escribe a alessandro@lidercommerce.com.br con tu número de WhatsApp. El valor completo vuelve a la misma tarjeta.

Después, cancelar evita el próximo cobro, y el período en curso no se devuelve, salvo cuando la ley lo ordene. La regla completa está en los [Términos de Uso](/app/terminos/).

! Cancelar el plan no borra la cuenta. Para borrar todo, mira [cómo cerrar la cuenta](encerrar).
`, ['planos', 'encerrar', 'suporte']],
    senha: ['conta', 'contrasena', 'Cómo crear o cambiar la contraseña', 'Contraseña', 'Con contraseña entras directo, sin esperar el código. Si la olvidas, el código que llega por WhatsApp y por correo sigue funcionando.', `
## Crear la contraseña
En la primera entrada, la central ofrece crear una. Si lo dejaste para después, toca el botón con el dibujo de una persona, que abre {perfil.titulo}, y baja hasta {negocio.parte.acesso}. Usa al menos 6 letras o números.

[img acesso] La salida, el correo de los avisos y la contraseña, en Mi perfil

## Olvidé la contraseña
1. En la pantalla para entrar, pide el código. Llega por WhatsApp y al correo de la cuenta.
2. Entra con el código.
3. Crea otra contraseña en {perfil.titulo}.

! No uses tu teléfono ni 123456. La central rechaza una contraseña fácil de adivinar.

## Preguntas comunes
? La contraseña se bloqueó | Después de muchos intentos errados, espera 15 minutos o entra con un código.
? Usé una computadora que no es mía | Abre {perfil.titulo} y toca {perfil.sair} antes de irte.
`, ['entrar', 'codigo', 'negocio']],
    encerrar: ['conta', 'cerrar-la-cuenta', 'Cómo cerrar la cuenta y borrar los datos', 'Cerrar la cuenta', 'Tienes 30 días para arrepentirte. Después, todo se borra.', `
## Antes de cerrar
Descarga los documentos que quieras guardar. Cuando los datos se borran, los enlaces que tienen tus clientes dejan de abrir.

## Cerrar
En la **central**: abre {perfil.titulo}, baja hasta el final y toca {negocio.fim.titulo}.

Por **WhatsApp**: escribe **cerrar cuenta** y responde **1**.

[img encerrar] El cierre, al final de Mi perfil

La central y los recordatorios paran en el momento. Si hay un plan de pago, también para, y lo que falta de él no se devuelve.

## Volver atrás
Dentro de los 30 días, escribe al WhatsApp del sistema y responde **1**. La cuenta vuelve con todo en su lugar.

Después de ese plazo, los datos se borran, y desaparecen de las copias de seguridad en hasta 7 meses. Queda solo lo que la ley obliga a guardar. Mira la [Política de Privacidad](/app/privacidad/).
`, ['cancelar', 'documentos', 'suporte']],
    codigo: ['conta', 'el-codigo-no-llega', 'El código no llega: qué hacer', 'El código no llega', 'Cuando el número no tiene cuenta, la pantalla avisa. Si pidió el código y no llegó, revisa estos puntos.', `
## Revisa en este orden
1. **¿El número tiene cuenta?** Un número sin registro no recibe código, y la pantalla dice que la cuenta no existe. Si es tu primera vez, [crea la cuenta](criar).
2. **¿Es el mismo número?** Fíjate si es el WhatsApp donde recibes los documentos.
3. **¿Falta el código del país?** Un número de fuera de Estados Unidos empieza con +, como +52 para México.
4. **¿WhatsApp está abierto y con internet?** El código llega como mensaje de WhatsApp, y no por SMS.
5. **¿Revisaste el correo?** El mismo código va al correo de la cuenta. Revisa también el spam. Sin correo en {perfil.titulo}, vale el de la empresa. Si apagaste los avisos por correo, el código no llega ahí.
6. **Pide otro.** El botón {codigo.de_novo} aparece en la misma pantalla.

[img codigo] La pantalla del código

## "El código no coincide"
Vale solo el último código pedido, por 10 minutos. Si pediste más de uno, usa el que llegó de último.

## Si tienes contraseña
Entra con ella: toca {entrar.tenho}. No necesitas el código.

Si nada funcionó, [habla con soporte](suporte) y di el número de la cuenta.
`, ['entrar', 'criar', 'suporte']],
    entendeu: ['documentos', 'entendio-mal', 'El sistema entendió mal: qué hacer', 'Entendió mal', 'Nada sale sin que lo revises. Di qué está mal, y el resumen vuelve correcto.', `
## Corregir antes de generar
Cuando el resumen llegue con algo mal, no respondas 1. Di la corrección: "el nombre es Karen, con K", "son 4 cuartos", "el precio es 4600". El resumen vuelve corregido.

## El audio no se entendió
- Graba en un lugar más silencioso, lejos de la sierra y del viento.
- Di el valor completo: "cuatro mil ochocientos".
- Deletrea el nombre del cliente, o mándalo por texto.

## El valor no cuadra
Si el total que dijiste es distinto a la suma de las partes, el sistema se detiene y pregunta cuál es el correcto.

## Ya lo mandé al cliente
[Pide el cambio](mudar) y manda la versión nueva. Avísale al cliente que la anterior ya no vale.

! Aquí puedes mandar audio, texto, foto o PDF. Los videos y stickers no se leen.
`, ['mudar', 'orcamento', 'suporte']],
  },
};
