# lidercontracts.com

Site do **Lider Contracts**, o produto que transforma um áudio no WhatsApp
em contrato e invoice em inglês, para prestador de serviço nos Estados
Unidos.

Publicado pelo GitHub Pages a partir do branch `main`, na raiz, em
**https://lidercontracts.com**.

## O que tem aqui

Esta pasta é a **saída do build**, não a fonte. A fonte fica no projeto
`lider-contracts` (com os arquivos comentados, o `textos.py` com o copy
nas três línguas e o `gerar-tudo.py`), e cada leva é gerada lá e enviada
para cá inteira.

```
index.html      português
en/index.html   inglês
es/index.html   espanhol
ferramentas-gratis/  a página do menu com as 15 ferramentas (e os pares)
gerador-*/      os cinco geradores de PDF (e os pares em en/ e es/)
calculadora-*/  as dez calculadoras (e os pares em en/ e es/)
assets/         estilo, scripts, marca e favicon
CNAME           o domínio, para o GitHub Pages
sitemap.xml     as páginas do site e da ajuda, cada uma declarada com as traduções dela
robots.txt      barra os robôs que raspam para treinar
llms.txt        a apresentação do produto para as IAs de busca
404.html        manda a pessoa para a língua dela
ajuda/          a central de ajuda (e os pares em en/help/ e es/ayuda/), com telas
                de verdade. Feita aqui, veja abaixo
_ajuda/         o que monta a ajuda. Não vai ao ar (nome com `_`)
app/            a central do prestador. NÃO nasce aqui nem no gerador: vem pronta
                do repositório `lidercontracts-backend`, pasta `front/app`. Nunca
                apague esta pasta ao subir o site
```

**Exceção: `assets/medir.js`** é escrito à mão aqui. É a medição de visitas (Google
Analytics), que só liga depois do "Aceitar" e põe no rodapé o botão de mudar de ideia.
Cada página o chama antes do `</body>`; o gerador ainda não sabe dele, então um site
gerado de novo precisa receber essa linha no molde. O `?v=` é o começo do sha256 do
arquivo. O que ele mede está escrito na Política de Privacidade.

**Exceção: a ajuda.** Nasce de `_ajuda/`, neste repositório:

```
_ajuda/guias/       os textos, um arquivo por língua, com os mesmos guias na mesma ordem
_ajuda/imagens.js   fotografa as telas do exemplo no ar e põe os números (precisa do Playwright)
_ajuda/conversas.js refaz as respostas do WhatsApp com o código do backend
_ajuda/montar.js    escreve as 105 páginas, a busca, o sitemap e o link "Ajuda" nas outras páginas
```

Mudou um texto: `node _ajuda/montar.js`. Mudou uma tela da Central: `node _ajuda/imagens.js` e
depois o montar. Ele para com erro se faltar imagem, guia ou nome de botão. Se o site for gerado
de novo, rode o montar em seguida: ele devolve o link "Ajuda" e o pedaço do sitemap.

**Fora essas exceções, não edite arquivo direto aqui.** O que está nesta pasta é gerado: uma
alteração feita à mão some no próximo build, sem avisar.
