# CIFA Leme

Landing page da escolinha de futebol CIFA Leme, na Vila Joest, em Leme/SP. Demonstração comercial da Arroiz para o professor Robertinho.

O site é estático. Não usa framework, npm, banco de dados nem processo de build. Abra o `index.html` no navegador ou publique a pasta em uma hospedagem estática.

## Estrutura

```
/
├── index.html
├── robots.txt
├── README.md
└── assets/
    ├── css/
    │   ├── reset.css
    │   ├── style.css
    │   └── responsive.css
    ├── js/
    │   ├── config.js
    │   └── main.js
    ├── images/
    ├── fonts/
    └── icons/
```

- `index.html` guarda o conteúdo visível, pensado para leitura e busca.
- `assets/js/config.js` concentra WhatsApp, Instagram, mapa e mensagens.
- `assets/css/style.css` concentra cores, espaçamento e tipografia em `:root`.
- As fotografias são ilustrativas, com licença Pexels. Não são registros da CIFA Leme.
- As fontes Barlow Condensed e Manrope estão em `assets/fonts`, sob a licença SIL Open Font License.

## Executar localmente

1. Abra o arquivo `index.html` no Chrome, Edge, Firefox ou Safari.
2. Ou, na pasta do projeto, suba um servidor simples:

```bash
python -m http.server 5500
```

Depois acesse `http://localhost:5500`.

Não é necessário `npm install` nem `npm run dev`.

## Deploy na Vercel

1. Crie um projeto novo na Vercel e envie esta pasta.
2. Framework preset: Other.
3. Build command: vazio.
4. Output directory: a raiz do projeto (`.`).
5. Faça o deploy. A Vercel serve o `index.html` como site estático.

O mesmo pacote funciona em Netlify, GitHub Pages ou qualquer hospedagem de arquivos estáticos.

## Cores e identidade

No início de `assets/css/style.css`, o bloco `:root` define a paleta provisória:

- `--black`: `#080D0A`
- `--green`: `#22C55E`
- `--green-dark`: `#10251A`
- `--white`: `#FFFFFF`
- `--gray`: `#A1A1AA`
- `--off`: `#F4F5F0`

Troque esses valores para atualizar botões, fundos e detalhes. Títulos usam Barlow Condensed. Textos usam Manrope. Os arquivos estão em `assets/fonts`.

O escudo usado no cabeçalho é o arquivo enviado pela CIFA (`assets/images/logo-cifa.webp`). Para substituir a marca, troque esse arquivo mantendo o nome, ou atualize o `src` no HTML. O favicon provisório está em `assets/icons/favicon.svg`.

## Substituir fotografias

Troque os arquivos em `assets/images` mantendo o mesmo nome e, de preferência, o formato WebP:

| Arquivo | Uso |
| --- | --- |
| `hero.webp` | Primeira dobra |
| `sobre.webp` | Seção sobre a CIFA |
| `turma-01.webp` a `turma-04.webp` | Categorias |
| `galeria-01.webp` a `galeria-06.webp` | Galeria |
| `campanha.webp` | Matrículas 2027 |
| `og.jpg` | Imagem de compartilhamento (1200×630) |

Atualize o texto `alt` de cada imagem no `index.html`. Quando entrarem fotos reais da escolinha, retire o aviso de que as imagens são ilustrativas.

A foto do professor Robertinho não foi inventada. O espaço está reservado na seção "Quem ensina futebol". Coloque o arquivo oficial nesse bloco e descreva a imagem no `alt`.

## WhatsApp

O número oficial desta versão é `5519988233683`.

1. Altere `whatsappNumber` e as mensagens em `assets/js/config.js`. Com JavaScript ativo, os botões passam a usar esse arquivo.
2. Atualize também os links `https://wa.me/5519988233683` do `index.html`. Eles são a reserva para quando o JavaScript estiver desligado.

O formulário de aula experimental não grava dados. Ele só abre o WhatsApp com a mensagem preenchida.

## Categorias

Os textos das turmas ficam no `index.html`, na seção `#turmas`. As mensagens de cada botão "Consultar turma" ficam em `messages` dentro de `config.js`, nas chaves `turma-3-5`, `turma-6-8`, `turma-9-11` e `turma-12-15`.

As faixas etárias desta página são demonstrativas. Não publique horário nem quantidade de vagas sem confirmação da escolinha.

## Liberar a indexação

A demonstração está fora do Google de propósito:

- `index.html` usa `<meta name="robots" content="noindex, follow">`.
- `robots.txt` bloqueia os robôs.

Depois da aprovação do cliente:

1. Troque a meta robots para `index, follow`.
2. Substitua o `robots.txt` por:

```
User-agent: *
Allow: /

Sitemap: https://SEU-DOMINIO/sitemap.xml
```

3. Inclua a tag canonical com o domínio oficial:

```html
<link rel="canonical" href="https://SEU-DOMINIO/">
```

4. Atualize `og:url` e `og:image` para URLs absolutas, por exemplo `https://SEU-DOMINIO/assets/images/og.jpg`.
5. No JSON-LD, acrescente `"url": "https://SEU-DOMINIO/"`.
6. Publique um `sitemap.xml` com a página inicial e informe o endereço no Google Search Console.

## Confirmar com o cliente

Antes de tratar esta página como o site oficial, confirme:

- Horários de cada turma.
- Valor da mensalidade.
- Endereço completo e ponto de treino na Vila Joest.
- Fotografia oficial do professor Robertinho.
- Faixas etárias, nomes das turmas e o que de fato é oferecido em 2027.
- Disponibilidade de vagas, sem números inventados.
- Se o Instagram `https://www.instagram.com/cifaleme/` continua sendo o perfil oficial.
- Se o WhatsApp `(19) 98823-3683` continua sendo o canal de matrícula.
- Domínio que será usado no ar.
- Texto final da metodologia, hoje apresentada como proposta.

Não há preço de desenvolvimento nem plano comercial dentro da página.
