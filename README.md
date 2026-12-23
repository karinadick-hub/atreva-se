# Projeto Padrão — Site no GitHub Pages

Esta pasta já está preparada para colocar o site no ar de forma gratuita usando o **GitHub Pages**.

## O que já está pronto aqui

- `index.html` — Página principal do site.
- `.github/workflows/deploy-pages.yml` — Automação que publica o site sozinho toda vez que os arquivos forem enviados para o GitHub.
- `.nojekyll` — Garante que o GitHub entregue o site exatamente como ele foi criado.
- `.gitignore` — Evita enviar arquivos desnecessários do computador (como temporários do Windows).

## Como colocar o site no ar (passo a passo simples)

### Opção 1: Pelo navegador (sem instalar nada)

1. Crie uma conta gratuita em [github.com](https://github.com) (se ainda não tiver).
2. Clique em **New** (novo repositório), escolha um nome (por exemplo, `meu-site`), deixe como **Public** e clique em **Create repository**.
3. Envie os arquivos desta pasta para o repositório (**Add file → Upload files**), lembrando de incluir a pasta `.github` (ou use a Opção 2, que já sobe tudo certinho).
4. No repositório, vá em **Settings → Pages**.
5. Em **Build and deployment → Source**, selecione **GitHub Actions**.
6. Pronto! Em cerca de 1 minuto o link do seu site aparece ali mesmo na tela (algo como `https://seu-usuario.github.io/meu-site/`).

### Opção 2: Pelo OpenCode / Git (mais rápido depois de configurar)

1. Instale o **Git** e o **GitHub CLI** no computador (ou peça para o OpenCode instalar).
2. Faça login na sua conta do GitHub uma única vez (`gh auth login`).
3. Depois disso, sempre que você pedir uma mudança no site aqui no OpenCode, basta pedir para **salvar e publicar no GitHub** — o site atualiza sozinho.

## Dica para domínio próprio (opcional)

Depois que o site estiver no ar, dá para ligar um endereço próprio (tipo `www.seunome.com.br`) direto em **Settings → Pages → Custom domain**.
