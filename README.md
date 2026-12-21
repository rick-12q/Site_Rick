# Site do Luiz Henrique

Portfólio e página de vendas. No ar em https://rick-12q.github.io/Site_Rick/

## Mudar os planos

1. Abra [`planos.json`](https://github.com/rick-12q/Site_Rick/edit/main/planos.json).
2. Edite e clique em **Commit changes**.
3. Em cerca de um minuto o site atualiza sozinho: a chave giratória, a lista, o formulário e a mensagem do WhatsApp.

Modelo de um plano:

```json
{
  "nome": "Loja",
  "resumo": "Uma frase curta sobre para quem é.",
  "preco": "A partir de R$ 0.000",
  "destaque": false,
  "ativo": true,
  "itens": ["Primeiro item", "Segundo item", "Terceiro item"]
}
```

- **Adicionar:** cole o modelo dentro de `"planos": [ ... ]`, separado do anterior por vírgula.
- **Remover:** apague o bloco, ou use `"ativo": false` para só esconder.
- **Preço vazio** (`""`) mostra "Sob consulta".
- **`destaque`** define qual plano aparece selecionado ao abrir a página.
- A ordem do arquivo é a ordem do site. De dois a cinco planos fica melhor na chave.

Errou uma vírgula? A publicação para, o site antigo continua no ar e a aba **Actions** mostra o motivo em português.

## Colocar sua foto

Envie um arquivo chamado `luiz.jpg` (ou `.png`, `.webp`) para `public/images`. Ela aparece na página Luiz H., desenhada na parede de pinos. Foto em pé, com o rosto no centro, funciona melhor.

## Destacar palavras

Funciona nos textos de `src/pages.js`, nos textos dos projetos em `src/data/site.js` e no `resumo` do `planos.json`:

| Escreva | Efeito |
| --- | --- |
| `==texto==` | Marca-texto vermelho que passa por cima |
| `^^texto^^` | Palavra gigante e vermelha que sobe letra por letra |
| `~~texto~~` | Sublinhado ondulado que cai no lugar |

Dá para pôr um dentro do outro: `~~sites pensados ^^para você^^~~`. O efeito toca quando o texto aparece na tela. Use pouco: um ou dois por frase.

## Mudar textos, contatos e projetos

Contatos, mensagens do WhatsApp e projetos ficam em `src/data/site.js`. Os textos das páginas ficam em `src/pages.js`.

**Projeto novo:** adicione um item em `projects` e envie as telas para `public/images/projetos`:
`nome-1-d.webp` (computador, 1920×1200) e `nome-1-m.webp` (celular, 780×1690), uma dupla por cena. O tambor foi desenhado para seis projetos; para trocar um conceito por um cliente real, substitua o item.

**Stefanelli:** quando o site voltar ao ar, preencha `url` no projeto e o botão "Visitar o site" aparece.

## Rodar no computador

```bash
npm install
npm run dev
```

## Como é feito

Vite e JavaScript puro, sem framework e sem biblioteca de animação.

| Arquivo | O que faz |
| --- | --- |
| `src/field.js` | A parede de pinos 3D (WebGL2) |
| `src/scenes.js` | O que os pinos formam em cada página |
| `src/reel.js` | Tambor de projetos e mergulho nas telas |
| `src/pages.js` | HTML das páginas, gerado no build |
