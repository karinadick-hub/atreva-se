# Atreva-se Companhia de Teatro — site oficial

Site estático (HTML, CSS e JavaScript puros, sem build) da **Atreva-se Companhia de Teatro**, de Santa Maria/RS. Pode ser aberto direto no navegador e é publicado pelo GitHub Pages.

## O que tem aqui

| Arquivo | Para que serve |
| --- | --- |
| `index.html` | Página única do site: início, a companhia, espetáculos com fichas técnicas, Lendas Africanas nas Escolas, Sarau dxs Atrevidxs, serviços para contratar, equipe, diário de palco e contato. |
| `assets/css/styles.css` | Identidade visual completa (cores, tipografia, componentes, responsividade, acessibilidade e impressão). |
| `assets/js/site.js` | Menu móvel, filtros dos espetáculos, janelas de ficha técnica, formulário que abre o WhatsApp/e-mail já preenchido, animações de entrada e navegação ativa. |
| `assets/img/` | Logotipo, símbolo, imagens Open Graph e fotos otimizadas dos espetáculos e projetos. |
| `assets/fonts/` | Fontes Fraunces e DM Sans auto-hospedadas (licença SIL Open Font License). |
| `404.html` | Página de erro amigável para endereços que não existem. |
| `robots.txt`, `sitemap.xml` | Indexação para buscadores. |
| `site.webmanifest` | Nome, cores e ícones ao adicionar o site à tela inicial. |
| `.github/workflows/deploy-pages.yml` | Publicação automática no GitHub Pages a cada envio para a branch `main`. |
| `.nojekyll` | Faz o Pages entregar os arquivos exatamente como estão. |

## Como editar o conteúdo

- **Textos, preços e datas:** direto no `index.html`, em português. Cada seção está marcada com comentários do tipo `<!-- 02 · ESPETÁCULOS -->`.
- **Espetáculos:** cada card tem `data-category="adulto" | "infantil" | "infantojuvenil"` (usado pelo filtro) e um botão `data-dialog="dialog-…"` que abre a ficha correspondente no fim da seção. A ficha fica em um `<dialog>` com o mesmo `id`.
- **Cores e fontes:** no bloco `:root` de `assets/css/styles.css`.
- **Fotos:** substitua o arquivo em `assets/img/` mantendo o mesmo nome ou atualize o `src` no HTML. Prefira imagens leves (até ~250 KB) e sempre escreva um bom `alt`.
- **Formulário:** não depende de servidor. Ao enviar, ele monta a mensagem e abre o WhatsApp `(55) 99164-3155`; o botão de e-mail abre o aplicativo de e-mail com o texto pronto para `atrevasecompanhiadeteatro@gmail.com`. Para trocar o número, altere `WHATSAPP` no início de `assets/js/site.js` e os links `wa.me` no HTML.
- **Interesse pré-preenchido:** botões com `data-interest="…"` (e, opcionalmente, `data-assunto="…"`) levam o visitante ao formulário com o interesse já anotado.

## Ver o site localmente

Basta abrir o `index.html` no navegador (duplo clique). Para simular um servidor de verdade, rode na pasta do projeto:

```powershell
# Se tiver Python:
python -m http.server 8080
# Depois abra http://localhost:8080
```

## Publicação

O site usa o domínio próprio `https://companhiadeteatroatrevase.com/` (canonical, Open Graph, `robots.txt`, `sitemap.xml` e `site.webmanifest` estão configurados para ele).

1. Envie os arquivos para a branch `main` do repositório `karinadick-hub/atreva-se`.
2. No GitHub, o repositório precisa estar **público** para o GitHub Pages gratuito (ou use um plano que permita Pages em repositório privado).
3. Em **Settings → Pages → Build and deployment → Source**, escolha **GitHub Actions**.
4. Em **Settings → Actions → General**, permita os workflows e, na aba **Actions**, reative o workflow “Publicar site no GitHub Pages” se ele estiver desativado.
5. Enquanto o DNS do domínio próprio não apontar para o GitHub Pages, o site fica disponível em `https://karinadick-hub.github.io/atreva-se/` (com o domínio próprio configurado, os links de estilo e imagem em `/assets/…` do `404.html` e do manifest pressupõem a raiz do domínio).

### Domínio próprio

- No DNS do `companhiadeteatroatrevase.com`, crie os registros apontando para o GitHub Pages (registros `A` para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`, e um `CNAME` para `www` apontando para `karinadick-hub.github.io`).
- Em **Settings → Pages → Custom domain**, informe `companhiadeteatroatrevase.com` e aguarde a verificação de DNS.
- Marque **Enforce HTTPS** quando a opção estiver disponível.
- Um arquivo `CNAME` com o domínio pode ser adicionado à raiz quando o domínio for confirmado no Pages.

## Créditos

- Fotos do acervo da Atreva-se Companhia de Teatro, com créditos individuais nas legendas e fichas: **Ronald Mendes** (Desconcerto Palhacístico Musical), **Karina Maia Dick** (Contos de Ananse), **Pratício Freitas** (Kiriku), **equipe Atreva-se** (Memórias de Céu e Terra) e demais registros do acervo.
- Fontes **Fraunces** e **DM Sans**, distribuídas sob a SIL Open Font License.
- Site e identidade visual desenvolvidos em 2026 a partir do logotipo e das cores da companhia.
