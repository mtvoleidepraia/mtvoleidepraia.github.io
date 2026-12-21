<p align="center">
  <img src="img/logo-horizontal.png" alt="MT Vôlei de Praia" width="360">
</p>

<h1 align="center">MT Vôlei de Praia — site oficial</h1>

<p align="center">
  Site do centro de treinamento de vôlei de praia <strong>MT Vôlei de Praia</strong>, em Campina Grande – PB.<br>
  <a href="https://mtvoleidepraia.github.io"><strong>mtvoleidepraia.github.io</strong></a>
</p>

---

## Sobre o projeto

Página única (*one-page*), responsiva, feita só com HTML, CSS e JavaScript. Não tem framework, etapa de build nem dependências para instalar. Ela é hospedada de graça no **GitHub Pages**.

### Seções do site

| Seção | O que mostra |
|---|---|
| **Topo** | Nome do CT, chamada principal e botão para agendar a aula experimental |
| **O Projeto** | História, objetivo, propósito e os pilares Saúde, Lazer e Competição |
| **Categorias** | Kids/Infantil, Iniciante/Intermediário, Intermediário/Avançado e Atletas de Base |
| **Horários** | Grade semanal de treinos |
| **Professor** | Apresentação do professor Mateus Truta |
| **Galeria** | Fotos dos treinos |
| **Planos** | Valores mensais por frequência semanal |
| **Inscrição** | Formulário que monta uma mensagem e abre o WhatsApp |
| **Local** | Endereço da Arena Maré Alta, mapa e contatos |

### Recursos

- Layout adaptado para celular, tablet e computador
- Botão flutuante de WhatsApp e links com mensagem pronta
- Formulário de pré-inscrição enviado pelo WhatsApp, que pede o nome do responsável automaticamente para menores de 18 anos
- Mapa do Google Maps incorporado
- Animações suaves, desativadas para quem prefere menos movimento (`prefers-reduced-motion`)
- Metatags para compartilhamento em redes sociais e ícone do site (favicon)

---

## Estrutura

```
.
├── index.html          # Conteúdo de todas as seções
├── css/
│   └── style.css       # Visual (cores e fontes nas variáveis de :root)
├── js/
│   └── main.js         # WhatsApp, menu do celular, formulário e animações
├── img/
│   ├── hero.jpg            # Imagem de fundo do topo
│   ├── logo-horizontal.png # Logo do cabeçalho
│   ├── logo.png            # Logo do rodapé
│   ├── favicon.png         # Ícone da aba do navegador
│   ├── professor.jpg
│   └── treino-1.jpg, treino-2.jpg, treino-3.jpg
└── .nojekyll           # Faz o GitHub Pages publicar os arquivos como estão
```

No `index.html`, cada seção começa com um comentário como `<!-- ===== PLANOS ===== -->`, para facilitar a busca.

---

## Como editar

As alterações podem ser feitas direto pelo GitHub: abra o arquivo, clique no ícone de lápis, edite e clique em **Commit changes**. O site é atualizado em 1 a 5 minutos.

### Alterações mais comuns

| Quero mudar… | Onde |
|---|---|
| **Número do WhatsApp** | Em **dois lugares**: na constante `WHATSAPP`, no início do `js/main.js` (só dígitos, com 55 e DDD, ex.: `5583991659475`), e no número exibido na seção **LOCAL** do `index.html` |
| **Horário de uma turma** | Em **dois lugares** do `index.html`: no card da turma, na seção **CATEGORIAS**, e na tabela da seção **GRADE DE HORÁRIOS** |
| **Preços** | Seção **PLANOS** do `index.html`. Se mudar o nome de um plano, ajuste também as opções do campo "Plano" na seção **PRÉ-INSCRIÇÃO** |
| **Textos** | Na seção correspondente do `index.html` |
| **Instagram** | Procure `instagram.com/mtvoleidepraia` no `index.html` |
| **Endereço e mapa** | Seção **LOCAL** do `index.html`: o texto, o link "Abrir no Google Maps" e o `src` do mapa (`iframe`) |
| **Cores** | Variáveis no topo do `css/style.css` (`--navy`, `--orange` etc.) |

### Trocar fotos

Para trocar uma foto, substitua o arquivo em `img/` **mantendo o mesmo nome**. Antes de enviar, reduza o tamanho da imagem: até uns 1600 px de largura e menos de 500 KB. Imagens grandes deixam o site lento no celular. O [Squoosh](https://squoosh.app) faz isso de graça no navegador.

---

## Rodar no computador

Como o site é estático, basta abrir o `index.html` no navegador. Para testar como no servidor, rode na pasta do projeto:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`. No VS Code, a extensão **Live Server** também funciona.

---

## Publicação

O site é publicado pelo **GitHub Pages** a partir da branch `main`, pasta raiz (`/`), conforme configurado em **Settings → Pages**. Todo commit na `main` atualiza o site automaticamente.

Se uma mudança não aparecer, espere alguns minutos e recarregue a página com **Ctrl + F5**, para não usar a versão guardada em cache.

---

## Contato

- **WhatsApp:** [(83) 99165-9475](https://wa.me/5583991659475)
- **Instagram:** [@mtvoleidepraia](https://www.instagram.com/mtvoleidepraia/)
- **Local:** Arena Maré Alta — Rua Vig. Virgínio, 650, Jardim Tavares, Campina Grande – PB
