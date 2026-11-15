# Carrinho E-commerce

Mini loja virtual com listagem de produtos, página de detalhes e carrinho de compras.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

## Sobre o projeto

Projeto de estudo que reproduz o fluxo básico de um e-commerce: o usuário vê os produtos, abre a página de detalhes de um item e o adiciona ao carrinho. Os dados vêm de uma API local feita com JSON Server.

## Funcionalidades

- Listagem de produtos
- Página de detalhes de cada produto
- Carrinho de compras com os itens adicionados
- Avisos na tela (toasts) ao adicionar itens
- Navegação entre páginas com React Router
- Estado do carrinho compartilhado com Context API

## Tecnologias

| Área | Ferramentas |
| --- | --- |
| Interface | React 19, TypeScript |
| Estilo | Tailwind CSS 4, React Icons |
| Rotas | React Router |
| Estado | Context API |
| Requisições | Axios |
| Notificações | React Hot Toast |
| API de teste | JSON Server (`db.json`) |
| Build | Vite |

## Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org/) 20+.

```bash
# clonar o repositório
git clone https://github.com/ThiagoFelix22/carrinho-ecommerce.git
cd carrinho-ecommerce

# instalar dependências
npm install

# terminal 1: subir a API fake com os produtos (porta 3000)
npx json-server@0.17.4 --watch db.json --port 3000

# terminal 2: iniciar a aplicação
npm run dev
```

Abra o endereço que o Vite mostrar no terminal (normalmente `http://localhost:5173`).

## Estrutura

```
src/
├── components/   # header e layout
├── contexts/     # estado global do carrinho
├── pages/        # home, detalhes e carrinho
└── services/     # configuração do Axios
```

## Autor

**Thiago Felix** · [GitHub](https://github.com/ThiagoFelix22)
