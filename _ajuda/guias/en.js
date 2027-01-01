// A AJUDA, EM INGLES. Mesmos guias e mesmas imagens de pt.js, na mesma ordem
'use strict';
module.exports = {
  raiz: 'en/help', lang: 'en', app: 'en',
  tela: { ajuda: 'Help', titulo: 'How can we help?', sub: '{n} short guides, with the real screens inside.', procurar: 'What do you want to do?', mais: 'Most searched', assuntos: 'By topic', todos: 'All topics', nesta: 'On this page', atualizado: 'Updated {data}', copiar: 'Copy the link', copiado: 'Link copied', ampliar: 'Enlarge', fechar: 'Close', nada: 'Nothing with those words. Try another one, or ask on WhatsApp.', veja: 'Keep going', conversa: 'The WhatsApp chat', exemplo: 'A sample with made-up people. The answers are the ones the system gives.', encaminhada: 'Forwarded', audio: 'Voice note', falta: 'Did not find what you need?', falta_sub: 'Tell us what happened, and a person answers.', falar: 'Chat on WhatsApp', testar: 'Create a free account', testar_sub: 'The first document of each type is free, no card needed.', tela: 'Lider Contracts screen', inicio: 'Home', desc: 'Lider Contracts help center: step by step, with the real screens, to make estimates, contracts and invoices on WhatsApp and get paid.', guias: ['1 guide', '{n} guides'], numero: 'number {n} on the image' },
  mais: ['criar', 'orcamento', 'codigo', 'pagamento', 'adendo', 'assinar', 'publica', 'cancelar'],
  assuntos: {
    comecar: ['getting-started', 'Getting started', 'Create your account, sign in and set up your company.'],
    documentos: ['documents', 'Documents on WhatsApp', 'Estimates, contracts, invoices and change orders from a voice note.'],
    cliente: ['your-client', 'Your client', 'What they see, how they sign and how to reply to them.'],
    receber: ['getting-paid', 'Getting paid', 'Record payments, follow up and close the year.'],
    pagina: ['photos-and-page', 'Photos and public page', 'Before and after, estimate requests and reviews.'],
    conta: ['account-and-plan', 'Account and plan', 'Plans, canceling, password and closing the account.'],
  },
  guias: {
    funciona: ['comecar', 'how-it-works', 'How Lider Contracts works', 'How it works', 'You tell the job on WhatsApp, check the summary and get the document ready to send.', `
Everything happens in two places. On **WhatsApp**, you tell the job and get the document. In your **dashboard**, which opens in the browser of your phone or computer, you keep the documents, the payments and your company details.

## From the job to the money
1. Send a voice note or a text with the client, the job and the price.
2. Check the summary and reply **1**.
3. Forward the PDF and the link to your client.
4. They accept or sign on their phone, and you hear about it on WhatsApp.
5. When the job is done, ask for the **invoice**. When the money comes in, write **paid**.

[conversa orcamento]

## The four documents
- **Estimate**: the price, before the deal is closed.
- **Contract**: what was agreed, for the client to sign.
- **Invoice**: the bill, with the ways to pay.
- **Change order**: extra work on a contract that already exists.

## What is up to you
The text is put together with artificial intelligence, which can make mistakes. That is why nothing goes out without your **1**. Read the summary first: it is what becomes the document.

! Lider Contracts is not a lawyer. For a large job, or an unusual case, talk to one before you sign.
`, ['criar', 'orcamento', 'negocio']],
    criar: ['comecar', 'create-account', 'How to create your account', 'Create your account', 'It takes a minute. The account stays on your WhatsApp number, and the Free plan needs no card.', `
## Fill in your details
1. Open [lidercontracts.com/app](/app/?criar&lang=en) and choose a plan.
2. Write your name and your company name.
3. Tap {criar.confirmar}.

[img criar] The screen to create an account

- ((1)) The plan. On **Free** you get one document of each type, with a watermark.
- ((2)) Your full name, which signs the contracts.
- ((3)) The company name. If you do not have one yet, leave it blank: documents go out under your name.
- ((4)) Your email, if you want the notices about your plan and account security.
- ((5)) The button that opens WhatsApp.

## Confirm on WhatsApp
WhatsApp opens with a message already written. **Send it without changing anything**, because that is how the system recognizes your sign-up. The reply brings a link that takes you straight to your dashboard, and a 6-digit code if you have the page open on a computer. Both are good for 15 minutes.

! Send it from the number you use with your clients. That is where the account stays.

## Common questions
? I sent the message and nothing happened | Tap {criar.a_mostra} on the same screen. The message goes again, now with the code in plain sight.
? My number is not from the United States. Does it work? | Yes. A number from another country starts with + and the country code.
? I chose a paid plan. When do I pay? | After you confirm the number. The link in the reply opens the payment page, by card.
`, ['entrar', 'negocio', 'codigo']],
    entrar: ['comecar', 'sign-in', 'How to sign in to your dashboard', 'Sign in', 'Use your WhatsApp number, with a code or a password, on your phone or computer.', `
## Sign in with a code
1. Open [lidercontracts.com/app](/app/).
2. Enter the WhatsApp number of your account.
3. Tap {entrar.pedir}, and type the 6 digits that arrive on WhatsApp and at the account email.

[img entrar] The sign-in screen

- ((1)) The number you created the account with.
- ((2)) Asks for the code, which is good for 10 minutes.
- ((3)) Signs in with a password, if you already set one.
- ((4)) If you do not have an account yet.

## Sign in with a password
After your first sign-in, you can [create a password](senha) and stop waiting for the code.

! The code only reaches a number that already has an account, and the screen tells you when it has none. If this is your first time, [create the account](criar) first.
`, ['codigo', 'senha', 'inicio']],
    inicio: ['comecar', 'home-screen', 'Get to know the Home screen', 'The Home screen', 'The latest document, what you have to collect, the numbers of your year and what is still missing.', `
## The day at a glance
[img inicio] The top of the Home screen

- ((1)) The latest document. Tap it to open.
- ((2)) {inicio.a_receber}: the total of your open invoices, and how many are past due.
- ((3)) {inicio.recebido}: the payments you recorded this month.
- ((4)) Your plan, and how many documents went out.

While a company detail is missing, such as the logo or the address, a notice shows at the top with a button to fill it in.

## From estimate to cash
[img numeros] The numbers of the last 12 months

- ((1)) The path of the money: how much you quoted, won, billed and received.
- ((2)) The price range where your clients say yes most often.
- ((3)) The [report for the year](relatorio), for your accountant.

! The numbers come from what went through the system. A payment you did not record does not show here.
`, ['documentos', 'pagamento', 'relatorio']],
    negocio: ['comecar', 'set-up-your-company', 'How to set up your company', 'Set up your company', 'Your logo, address and ways to pay go into every new document by themselves. Fill them in once.', `
Open {abas.negocio} in the dashboard. What you change there applies to the next documents; the ones already sent stay as they are.

## Name, logo and color
[img negocio-topo] What goes at the top of the document

- ((1)) The company name.
- ((2)) The logo, in JPG or PNG.
- ((3)) The color of your documents. If you do not pick one, the color of the logo is used.

You can also send the logo on WhatsApp: send the image and say it is your logo.

## What goes in the contract
[img negocio-contrato] The contract details

- ((1)) Who signs for the company, first and last name.
- ((2)) The deposit you usually ask for. It goes into every estimate and contract by itself.
- ((3)) The warranty on labor.

Fill in the company address too. The law asks for it on the cancellation notice of the contract. It can be your home or mailing address.

## How clients pay you
[img negocio-paga] The ways to pay shown on the invoice

Fill in only the ones you take. The client sees each one on the invoice, with a copy button.

! Never write your bank account number. Zelle, with a phone or email, does the job without exposing the account.

## Notices by email
[img acesso] The email for notices, in My profile

Tap the button with a person on it, which opens {perfil.titulo}. Under {perfil.dados}, write the email where you want to hear about plan renewal, payments, document limits and account security. Your client never sees this email. To stop getting them, uncheck {negocio.campo.avisos}.
`, ['orcamento', 'invoice', 'publica']],
    suporte: ['comecar', 'contact-support', 'How to contact support', 'Contact support', 'A person answers on WhatsApp or by email.', `
## Where to write
- **WhatsApp**: [open the chat with support](zap).
- **Email**: alessandro@lidercommerce.com.br. Use this one for refunds, a copy of your data and privacy matters.

## What to say
1. The WhatsApp number of your account.
2. The document number, shown at the top of it, like **1042**.
3. What you did and what came up. A picture of the screen helps.

! Never send your password or sign-in code, not even to support. Nobody at Lider Contracts asks for them.

The number that makes your documents is a different one. There you tell your jobs; on the support number, you talk to a person.
`, ['codigo', 'entendeu', 'cancelar']],

    orcamento: ['documentos', 'make-an-estimate', 'How to make an estimate', 'Make an estimate', 'Say the client, the job and the price in a voice note. The estimate comes back ready to send.', `
## Tell the job
Say it your way. Three things are enough: **the client, the job and the price**.

[conversa orcamento]

What helps most, if you already know it:
- the day you start and the day you finish;
- the deposit, as a percentage or in dollars;
- whether materials are in the price, billed separately or bought by the client;
- what is **not** included.

If something important is missing, the system asks. What you do not say does not go in: it does not make up materials, dates or a warranty.

## Check and send
1. Read the summary, with the name, the amounts and the dates.
2. Reply **1** to generate it, or **2** to change something.
3. Forward the PDF and the message with the link to your client, or copy the text and paste it in a text message.

## What the client gets
[img cliente-orcamento] The page the link opens, on the client’s phone

- ((1)) Your brand and the document number.
- ((2)) The price.
- ((3)) The button to accept. When they tap it, you get a message.

## Common questions
? How long is the price good for? | 30 days. To change it, say how many days you hold the price.
? Can I charge by the hour or by the visit? | Yes. Say, for example, "45 an hour" or "160 per cleaning, every two weeks".
? The client accepted. What now? | Write **contract**. It comes out with the same information. [See how](contrato).
`, ['contrato', 'mudar', 'preco']],
    contrato: ['documentos', 'make-a-contract', 'How to make a contract', 'Make a contract', 'When the client accepts the estimate, write contract. It comes out with the same information, ready to sign on the phone.', `
## From estimate to contract
1. Write **contract** in the chat. If you have more than one job, say the client’s name.
2. Check the summary, with the address, the deposit and the clauses.
3. Reply **1**. That is when you sign for your company.
4. Forward the PDF and the link to your client.

[conversa contrato]

You can also start straight from the contract, telling the job in a voice note.

## The clauses
The summary lists the ones that go in by themselves: changes only in writing, hidden conditions, weather delays, late payment and others. To remove or add one, just say so.

If you plan to post photos of the job, ask for **permission to post photos**. The client’s OK then comes in writing.

## Before you start the job
When the contract carries the days the law gives the client to cancel, the message about the signature says when that ends. Wait for that day to pass before buying materials or starting.

! In home improvement, some states limit the deposit. When yours is over the limit, the summary tells you.
`, ['assinar', 'adendo', 'invoice']],
    invoice: ['documentos', 'make-an-invoice', 'How to make an invoice', 'Make an invoice', 'Bill the deposit, a part or the rest. The system takes off what was already paid and shows the client how to pay.', `
## Bill the client
1. Write **invoice**, or say you finished the job.
2. Check how much was already paid and how much is left.
3. Reply **1** and forward it to your client.

[conversa invoice]

## Bill only a part
Say which one: "bill Karen’s deposit", "bill half" or "bill 800 now". Each one becomes an invoice, and the last one takes off what came in before.

## What the client sees
[img cliente-pagar] How to pay, on the invoice page

- ((1)) Your ways to pay, with a copy button.
- ((2)) Where they tell you they already paid.

When they do, the message reaches your WhatsApp. **Check your account first** and only then [record the payment](pagamento).

## Common questions
? Can I set a due date? | Yes. Say "due in 15 days" or the exact day. Without it, the invoice is due on receipt.
? The client already paid and wants a receipt | Ask for the invoice and say it was paid. It comes out as paid and works as a receipt.
? What about the extra work they asked for? | The [change order](adendo) they approved goes by itself into the next invoice for that contract.
`, ['pagamento', 'lembretes', 'adendo']],
    adendo: ['documentos', 'make-a-change-order', 'How to charge for extra work with a change order', 'Extra work (change order)', 'The client asked for something extra during the job. Tell it with the price, and they approve it on their phone before you start.', `
## Make the change order
1. Say what they asked for and how much it costs.
2. Check the price of the extra and the new contract total.
3. Reply **1** and forward the link.

[conversa adendo]

## What the client approves
[img cliente-adendo] The change order page

- ((1)) The price before and the new contract price.
- ((2)) What is being added.
- ((3)) The button to approve.

! Start the extra work only after they approve. That is what proves the price was agreed.

## Common questions
? The client has not signed the contract yet | Then the extra goes into the contract itself, which comes out as a new version.
? It is a swap at no cost, like changing the color | Say the price does not change. You get a change order for zero, and the change is on record.
? When do they pay for the extra? | At the end, with what is left of the contract. To bill it sooner, say so when you ask for the change order.
`, ['invoice', 'contrato', 'assinar']],
    mudar: ['documentos', 'change-a-document', 'How to change a document you already sent', 'Change a document', 'Say what is wrong on WhatsApp. A new version comes out, and the number stays the same.', `
## Ask for the change
Write or say what to change. If you sent other documents after it, say the client’s name or the number.

[conversa ajuste]

Check the summary and reply **1**. The new version comes with the PDF and the link. Send it to the client again.

## From the dashboard
Open the document in {abas.documentos}. At the bottom there is a shortcut that opens WhatsApp with the document number already written.

## Common questions
? The client had already signed | The new version has to be signed again, because the signature was for the earlier text.
? I just want the same document again | Ask "send me Karen’s contract again", or download the PDF from the dashboard.
? I added my logo later. Can it be redone? | Yes. When it gets the logo, the system offers to send the last document again with it.
`, ['orcamento', 'documentos', 'entendeu']],
    preco: ['documentos', 'how-much-to-charge', 'How to find out how much to charge', 'How much to charge', 'Ask for the price range in the area and see what is left for you after your helper and materials.', `
## The range in the area
Ask, for example: **"how much to charge to paint 3 bedrooms in Orlando?"**. The answer brings the range people charge there, the average, a suggestion and the address of the pages the numbers came from.

The more you say about the size and what is included, the better the range.

## What is left for you
Reply **2** and say your costs. The system does the math.

[conversa preco]

When the price looks right, reply **1**. It goes into the estimate.

! The range is a reference taken from public pages. The right price depends on the place, the access and the condition of the house.
`, ['orcamento', 'inicio', 'negocio']],

    assinar: ['cliente', 'how-clients-sign', 'What the client sees and how they sign', 'How clients sign', 'The link opens on the phone, with no app and no account. The client reads, signs with a finger or by typing, and downloads a copy.', `
## The contract page
[img cliente-contrato] The contract on the client’s phone

- ((1)) Your logo and your color.
- ((2)) The job and the price.
- ((3)) The button to sign, always in sight.

Try it yourself on the [sample contract](https://sign.lidercontracts.com/demo). Sign as many times as you like: nothing is saved.

## Signing
[img cliente-assinar] The signature sheet

The client confirms the name, signs and sends. The system records the date, the time and where it was signed from, which is what proves the signature.

## After they sign
You get the message and the signed copy on WhatsApp. The client downloads theirs on the same page.

## Common questions
? The client wants to sign on paper | Print the PDF. If it is on another day, ask for the contract again that day, so the cancellation date comes out right.
? The client says the link does not open | Copy the link again in the dashboard, with {papel.copiar}, and send it by text message.
? Do I have to sign too? | You sign when you reply **1** to the contract summary, with the name set in {negocio.campo.responsavel}.
`, ['contrato', 'documentos', 'ingles']],
    documentos: ['cliente', 'track-documents', 'How to keep track of your documents', 'Track your documents', 'See who opened, who signed and who paid, and download any document again.', `
## The list
[img documentos] Your documents in the dashboard

- ((1)) Search by client, job or number.
- ((2)) Show only one type of document.
- ((3)) Where each one stands.

## What each status means
- {situacao.fechado}: nobody opened the link yet. The message may have been missed.
- {situacao.aberto}: they saw it and have not answered.
- {situacao.aceito}, {situacao.assinado} or {situacao.aprovado}: it is a deal.
- {situacao.vencido}: the estimate is past its date.
- {situacao.vencida}: the invoice is past the day to pay.
- {situacao.disse}: check your account before you [record it](pagamento).

## Inside a document
[img documento] A contract already signed

- ((1)) What happened, with the day and time.
- ((2)) Downloads the PDF.
- ((3)) Copies the client’s link.
`, ['pagamento', 'mudar', 'assinar']],
    ingles: ['cliente', 'reply-to-clients', 'How to reply to your client', 'Reply to clients', 'Forward the client’s message. You get back what it means and a reply ready to send.', `
## Understand and reply
1. On WhatsApp, hold the client’s message and forward it to Lider Contracts. If it came as a text message, copy and paste it.
2. Read what it is about.
3. Forward the reply, or copy it into a text message.

[conversa ingles]

## Change the tone
If you want the reply firmer, friendlier or shorter, just ask. You can also say what to answer: "tell her I can only do Thursday".

## Photos and papers
Send a photo of a job, a letter or a label, and ask what it is.

! Reading a photo does not replace a visit by a licensed professional. For gas, electrical or structural work, call one.
`, ['assinar', 'orcamento', 'lembretes']],

    pagamento: ['receber', 'record-a-payment', 'How to record a payment', 'Record a payment', 'Write paid on WhatsApp, or record it in the dashboard. The invoice becomes the receipt on the same link.', `
## On WhatsApp
Write **paid**. With more than one open invoice, say whose: "Karen paid". It works for a part too: "Karen paid 500 by Zelle".

## In the dashboard
1. Open the invoice in {abas.documentos}.
2. Tap {papel.recebi}.
3. Check the amount, the way it was paid and the day, and tap {papel.anotar}.

[img invoice] An invoice past due

- ((1)) What has happened so far, and when the next reminder comes.
- ((2)) {papel.recebi}, to record the payment.
- ((3)) The reminder text, ready to send.

[img anotar] Recording what came in

- ((1)) How much came in. If it was only a part, write just that.
- ((2)) How it was paid.
- ((3)) The day.

## The receipt
Once it is all paid, the link your client already has shows the receipt.

! When a client says they paid, look at your account first. Fake payment screenshots are a common scam.

## Common questions
? I recorded it wrong | Open the invoice and tap {papel.desfazer}, or say the right amount on WhatsApp.
? Does the system receive the money? | No. The client pays you directly, by Zelle, check or however you prefer.
`, ['lembretes', 'invoice', 'relatorio']],
    lembretes: ['receber', 'payment-reminders', 'How payment reminders work', 'Payment reminders', 'On the day to follow up, the text comes ready to your WhatsApp. You are the one who sends it to the client.', `
## When they come
On the due date, and then 7, 14 and 21 days later, while the invoice is open. An invoice due on receipt gets its first reminder 3 days after it goes out. They come during business hours, never on a Sunday or holiday.

The tone goes up little by little: first a short reminder, then a question about whether something went wrong, then a deadline and, last, a formal notice.

[conversa lembrete]

## What to reply
- **paid**: the money came in, and the reminders stop.
- **not received**: the client says they paid, but it is not in your account. You get a text asking them to check.
- "he will pay on Friday": the next reminder moves to that day.
- **stop reminders**: turns them all off. To get them back, **turn on reminders**.

## Common questions
? Does the system contact my client? | No. It writes the text, and you decide whether to send it.
? I want to follow up now, without waiting for the day | Write "remind Tom", or tap {papel.mandar_lembrete} on the invoice.
? Who owes me money? | Ask that on WhatsApp. The list comes with the name, the amount and for how long.
`, ['pagamento', 'invoice', 'ingles']],
    relatorio: ['receber', 'yearly-report', 'How to get the yearly report for your accountant', 'Yearly report', 'What came in, by month and by client, as a PDF or a spreadsheet.', `
## Download it from the dashboard
1. Open {abas.inicio} and scroll down to the report.
2. Choose the year.
3. Download the **PDF** or the {numeros.planilha}, with one payment per line.

[img relatorio] The report, on the Home screen

## Ask on WhatsApp
Write **report**. For another year, say which: "report for 2026".

! Only payments you recorded are included. If one is missing, [record it](pagamento) and download again.

The report shows what you received. It does not calculate taxes: that is for your accountant.
`, ['pagamento', 'inicio', 'lembretes']],

    fotos: ['pagina', 'before-and-after', 'How to save the before and after of a job', 'Before and after', 'Send the photos on WhatsApp. They go on the invoice and become an image and a video ready to post.', `
## Send the photos
1. Before you start, send a photo of the place and say it is the **before**.
2. At the end, send one of how it turned out and say it is the **after**.
3. If you have more than one job going, say the client’s name.

[conversa fotos]

Each job holds 8 before photos and 8 after photos.

## Where they show up
- The before photos go on the estimate and the contract, and both go on the invoice, with the date.
- With a before and an after, you get an image and a video on WhatsApp, ready to post.
- The ones you choose can show on your [public page](publica).

[img cliente-fotos] The photos on the client’s invoice

! Before you post, get the OK of the owner of the place. It can come in writing in the contract: ask for **permission to post photos**.

## Common questions
? The photo did not open | Send it as a photo, not as a file.
? I sent the wrong photo | Ask to remove it, or open the document in the dashboard and tap {papel.tirar}. A photo that already went out in a document stays with it.
? Does the address of the house show? | No. The location your phone saves inside the photo is erased.
`, ['publica', 'invoice', 'pedidos']],
    publica: ['pagina', 'public-page', 'How to put your page online', 'Your public page', 'A page with your brand and your jobs, where clients ask for an estimate.', `
## Set up the page
Open {abas.negocio} and go to {vitrine.titulo}. For now it is free on every plan.

[img publicar] The page details

- ((1)) The link of your page, to copy and send.
- ((2)) What you do, up to 4 options.
- ((3)) The cities you serve.
- ((4)) Check this to show up in the search too.

[img trabalhos] The jobs to show

- ((1)) Choose up to 12 jobs with a before and an after.
- ((2)) Confirm that the owners of the places agreed.
- ((3)) Put it online, or save what you changed.

## What the client sees
[img pagina-publica] The sample page, on a phone

See the whole [sample page](https://sign.lidercontracts.com/pro/demo).

## The search
If you check the option, you show up in the [search by city and trade](https://sign.lidercontracts.com/pro/). Nobody pays to come first.

! Write only what is true about your license and insurance. The page is public, and clients check.

## Common questions
? I have no photos yet | [Send the before and after](fotos) of a job on WhatsApp, and it shows up in the list.
? I want to take it offline | Tap {vitrine.desligar}. Your details stay saved.
`, ['pedidos', 'fotos', 'avaliacoes']],
    pedidos: ['pagina', 'estimate-requests', 'How to answer an estimate request', 'Estimate requests', 'A request made on your page arrives on WhatsApp. Reply with just the price, and the estimate comes out ready.', `
## When a request arrives
The message brings the name, the phone, the job and when they want it. A text comes with it so you can reply right away by text message.

[conversa pedido]

1. Reply with just the price, like **1800**.
2. Check the summary and reply **1**.
3. Send the link to the client by text message.

If the job changed after you talked, say how it is now in a voice note.

## In the dashboard
[img pedidos] The requests, in My business

The ones who hired you are marked {vitrine.virou}.

! Reply the same day. People who ask for an estimate usually ask more than one company.

## Common questions
? Two requests came at the same time | Write the name with the price: "Emily 1800".
? Does Lider Contracts guarantee how many requests come? | No. It shows the page and delivers the requests. Sending your link to clients helps bring more.
`, ['orcamento', 'publica', 'avaliacoes']],
    avaliacoes: ['pagina', 'reviews', 'How to get reviews from clients', 'Reviews', 'Clients who hired and paid you leave a review on your page, and the Google request comes ready to your WhatsApp.', `
## On your page
A client who accepted the job through the link and already paid can rate you from 1 to 5 stars, right on the receipt. You get a message, and the review shows on your [public page](publica).

[img avaliacoes] The reviews, in My business

The rating shows as it came, good or bad. The company cannot edit or delete it. The client can change theirs for 30 days.

## On Google
1. Open business.google.com with your company account.
2. Tap **Read reviews**, then **Get more reviews**.
3. Copy the link and paste it on WhatsApp, or in {negocio.campo.link_avaliacao}, in {abas.negocio}.

Two days after each client pays in full, the request comes ready, only once for each client. Just forward it.

! Do not offer a discount or a gift for a review. Google does not allow it, and neither do the Terms of Use.

## Common questions
? I got a false or offensive review | Write to [support](suporte) with the name shown on it. Only a review that is false, offensive or has someone’s personal details comes down.
? I do not want these messages | Write **stop reviews**.
`, ['publica', 'pedidos', 'pagamento']],

    planos: ['conta', 'plans', 'The plans and how many documents each one has', 'Plans', 'Free to try, Plus with 20 documents a month and Pro with no limit.', `
## What each one has
- **Free**: one document of each type, with a watermark, no card.
- **Plus**: $9 a month, with 20 documents a month, or $48 a year, with 120 documents a year.
- **Pro**: $23 a month, or $216 a year, with unlimited documents.

On paid plans, documents carry only your brand, including the ones you already sent.

## Subscribe or change
1. Open {abas.plano} in the dashboard.
2. Choose {plano.anual} or {plano.mensal}.
3. Tap the plan you want and pay by card.

[img planos] The plans, in the dashboard

- ((1)) By the year or by the month.
- ((2)) The price and what comes with each plan.
- ((3)) The button to subscribe.

[img plano] Your plan

- ((1)) How many documents went out this period.
- ((2)) Changes the card and shows the invoices.
- ((3)) [Cancels the plan](cancelar).

## Common questions
? What counts as a document? | Each new estimate, contract, invoice or change order that comes out as a PDF. A new version of one you already sent does not count. Ask **my plan** on WhatsApp to see how many are left.
? My bank charged a fee | The company is in Brazil, and your card’s bank may charge a foreign transaction fee.
? My card was declined | The plan stays on for up to 3 weeks while the charge is tried again. Change the card in {plano.cuidar}.
`, ['cancelar', 'criar', 'suporte']],
    cancelar: ['conta', 'cancel-and-refund', 'How to cancel your plan and ask for a refund', 'Cancel and refund', 'Cancel anytime, with no fee. Within 7 days of your first payment, you get the full amount back.', `
## Cancel
On **WhatsApp**: write **cancel plan** and reply **1**.

In the **dashboard**: open {abas.plano}, tap {plano.cancelar} and confirm.

The plan works until the end of the period you already paid for, and nothing else is charged. Your documents stay saved.

## Ask for a refund
Within 7 days of your first payment, write to alessandro@lidercommerce.com.br with your WhatsApp number. The full amount goes back to the same card.

After that, canceling stops the next charge, and the current period is not refunded, unless the law requires it. The full rule is in the [Terms of Use](/app/terms/).

! Canceling the plan does not delete the account. To delete everything, see [how to close your account](encerrar).
`, ['planos', 'encerrar', 'suporte']],
    senha: ['conta', 'password', 'How to create or change your password', 'Password', 'With a password you sign in right away, with no code to wait for. If you forget it, the code sent to your WhatsApp and email still works.', `
## Create a password
The first time you sign in, the dashboard offers to create one. If you left it for later, tap the button with a person on it, which opens {perfil.titulo}, and scroll down to {negocio.parte.acesso}. Use at least 6 letters or numbers.

[img acesso] Sign out, the email for notices and your password, in My profile

## I forgot my password
1. On the sign-in screen, ask for a code. It arrives on WhatsApp and at the account email.
2. Sign in with the code.
3. Create another password in {perfil.titulo}.

! Do not use your phone number or 123456. The dashboard refuses a password that is easy to guess.

## Common questions
? The password got locked | After many wrong tries, wait 15 minutes or sign in with a code.
? I used a computer that is not mine | Open {perfil.titulo} and tap {perfil.sair} before you leave.
`, ['entrar', 'codigo', 'negocio']],
    encerrar: ['conta', 'close-account', 'How to close your account and delete your data', 'Close your account', 'You have 30 days to change your mind. After that, everything is deleted.', `
## Before you close it
Download any documents you want to keep. When the data is deleted, the links your clients have stop opening.

## Close it
In the **dashboard**: open {perfil.titulo}, scroll to the end and tap {negocio.fim.titulo}.

On **WhatsApp**: write **close account** and reply **1**.

[img encerrar] Closing the account, at the end of My profile

The dashboard and the reminders stop right away. If you have a paid plan, it stops too, and the time left on it is not refunded.

## Change your mind
Within 30 days, write to the system on WhatsApp and reply **1**. The account comes back with everything in place.

After that, the data is deleted, and it leaves the backups within 7 months. Only what the law requires is kept. See the [Privacy Policy](/app/privacy/).
`, ['cancelar', 'documentos', 'suporte']],
    codigo: ['conta', 'code-not-arriving', 'The code does not arrive: what to do', 'The code does not arrive', 'When the number has no account, the screen tells you. If it asked for the code and nothing came, check these points.', `
## Check in this order
1. **Does the number have an account?** A number that never signed up does not get a code, and the screen says there is no account. If this is your first time, [create the account](criar).
2. **Is it the same number?** Make sure it is the WhatsApp where you get your documents.
3. **Is the country code missing?** A number from outside the United States starts with +, like +55 for Brazil.
4. **Is WhatsApp open and online?** The code comes as a WhatsApp message, not as a text message.
5. **Did you check your email?** The same code goes to the account email. Check the spam folder too. With no email in {perfil.titulo}, the company email is used. If you turned email notices off, the code does not go there.
6. **Ask for another one.** The button {codigo.de_novo} shows on the same screen.

[img codigo] The code screen

## "The code does not match"
Only the last code you asked for works, for 10 minutes. If you asked for more than one, use the one that came last.

## If you have a password
Sign in with it: tap {entrar.tenho}. You do not need the code.

If nothing worked, [contact support](suporte) and say the number of your account.
`, ['entrar', 'criar', 'suporte']],
    entendeu: ['documentos', 'got-it-wrong', 'The system got it wrong: what to do', 'It got it wrong', 'Nothing goes out before you check it. Say what is wrong, and the summary comes back right.', `
## Fix it before generating
When the summary has something wrong, do not reply 1. Say the correction: "the name is Karen, with a K", "it is 4 bedrooms", "the price is 4600". The summary comes back corrected.

## The voice note was not understood
- Record it somewhere quieter, away from the saw and the wind.
- Say the whole amount: "four thousand eight hundred".
- Spell the client’s name, or send it as text.

## The amount does not add up
If the total you said is different from the sum of the items, the system stops and asks which one is right.

## I already sent it to the client
[Ask for the change](mudar) and send the new version. Tell the client the earlier one is no longer good.

! You can send a voice note, a text, a photo or a PDF. Videos and stickers are not read.
`, ['mudar', 'orcamento', 'suporte']],
  },
};
