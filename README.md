# Luiz Henrique — Site profissional

Site institucional/portfólio para apresentação dos serviços de criação de sites.

## Tecnologias
- Vite + JavaScript (sem framework adicional)
- CSS responsivo
- Tema claro/escuro com preferência salva no navegador
- Animações de entrada com Intersection Observer

## Rodar localmente
```bash
npm install
npm run dev
```
Abra o endereço informado pelo Vite (por padrão, http://localhost:3000).

Para gerar a versão de produção:
```bash
npm run build
npm run preview
```

## Onde editar o conteúdo
Quase todo o conteúdo fica centralizado em **`src/data/site.js`**:
- Nome, localização e redes sociais
- Textos da Home e apresentação
- Projetos, descrições e links
- Planos e lista de entregáveis
- Texto de contato

O número de WhatsApp é opcional. Em `profile.whatsapp`, informe DDI + DDD + número, somente dígitos (ex.: `5515999999999`). Enquanto estiver vazio, os botões de conversa direcionam para o Instagram profissional.

## Onde trocar imagens
Substitua os arquivos dentro de **`public/images/`**, mantendo os nomes:
- `hero-workspace.jpg`
- `projeto-stefanelli.jpg`
- `projeto-nathalia.jpg`
- `projeto-id.jpg`
- `favicon.svg`

A pasta contém um README com a lista. As imagens são independentes do código: basta substituir o arquivo mantendo o nome.

## Estrutura
```
public/
  images/
    README.md
    favicon.svg
src/
  data/
    site.js
  main.js
  styles.css
index.html
vite.config.js
package.json
```

## Observações
- Projeto somente front-end: não possui banco de dados, painel administrativo nem envio de formulário para servidor.
- Os links e textos são exemplos editáveis. Revise os destinos e substitua as imagens antes da divulgação.
- Planos sem preços fixos: o orçamento é definido conforme o escopo.
