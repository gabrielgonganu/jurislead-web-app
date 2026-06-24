# JurisLead Web App

Interface front-end do projeto JurisLead CRM, desenvolvida com React e Vite.

O projeto consome uma API backend criada com Node.js, Express, Prisma e SQLite, permitindo visualizar, filtrar, cadastrar, editar e excluir leads jurídicos por meio de uma interface administrativa.

## Objetivo do projeto

Este projeto foi desenvolvido como parte do meu portfólio de desenvolvimento front-end, com foco em praticar:

* Criação de interfaces com React;
* Organização de componentes e estados;
* Consumo de API REST;
* Uso de variáveis de ambiente no Vite;
* Manipulação de formulários controlados;
* Filtros com query params;
* Tratamento de loading, erro e sucesso;
* Integração entre front-end e backend;
* Layout responsivo e interface administrativa.

## Tecnologias utilizadas

* React
* Vite
* JavaScript
* CSS
* Fetch API
* Git e GitHub

## Funcionalidades

* Visualização de dashboard com indicadores de leads;
* Listagem de leads vindos da API;
* Busca textual;
* Filtros por status, prioridade, origem e área jurídica;
* Cadastro de novos leads;
* Edição de leads existentes;
* Exclusão de leads;
* Mensagens de sucesso e erro;
* Estados de carregamento;
* Layout responsivo.

## Integração com a API

Este front-end consome a API do projeto JurisLead CRM.

Repositório da API:

```txt
https://github.com/gabrielgonganu/jurislead-crm
```

A API precisa estar rodando localmente para que o front-end consiga carregar os dados.

Endereço padrão da API:

```txt
http://localhost:3333
```

## Como rodar o projeto

### 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd jurislead-web-app
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Criar o arquivo `.env`

Crie um arquivo `.env` na raiz do projeto com base no arquivo `.env.example`.

Exemplo:

```env
VITE_API_URL=http://localhost:3333
```

### 4. Rodar o front-end

```bash
npm run dev
```

O projeto ficará disponível em:

```txt
http://localhost:5173
```

## Como rodar junto com o backend

Para usar o sistema completo, primeiro rode a API backend:

```bash
cd jurislead-crm/backend
npm run dev
```

Depois rode o front-end:

```bash
cd jurislead-web-app
npm run dev
```

Com os dois projetos rodando, o front-end poderá consumir os endpoints da API.

## Principais endpoints consumidos

### Dashboard

```http
GET /dashboard
```

Usado para carregar os cards de resumo do sistema.

### Listagem de leads

```http
GET /leads
```

Usado para exibir a tabela de leads.

### Filtros de leads

```http
GET /leads?status=Novo
GET /leads?priority=Alta
GET /leads?source=Google Ads
GET /leads?legalArea=Cível
GET /leads?search=acidente
```

Usados para filtrar a lista de leads pela interface.

### Cadastro de lead

```http
POST /leads
```

Usado pelo formulário de novo lead.

### Edição de lead

```http
PUT /leads/:id
```

Usado para atualizar informações de um lead existente.

### Exclusão de lead

```http
DELETE /leads/:id
```

Usado para remover um lead da base.

## Estrutura do projeto

```txt
jurislead-web-app/
├── public/
├── src/
│   ├── services/
│   │   └── api.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

## Principais aprendizados

Durante o desenvolvimento deste projeto, foram praticados conceitos importantes de front-end moderno, como:

* Criação de estados com `useState`;
* Carregamento inicial com `useEffect`;
* Requisições HTTP com `fetch`;
* Formulários controlados;
* Renderização condicional;
* Atualização da interface após ações de cadastro, edição e exclusão;
* Separação da camada de comunicação com a API;
* Uso de variáveis de ambiente com Vite;
* Organização de commits no Git.

## Status do projeto

Projeto front-end funcional, integrado com API própria, com dashboard, listagem, filtros e CRUD completo de leads.

## Autor

Gabriel Gonçalves Nunes
