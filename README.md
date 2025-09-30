# 🧠 Mente & Pensamento - Blog de Filosofia e Neurociências

![Mente & Pensamento](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)
![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?logo=vue.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-38B2AC?logo=tailwind-css&logoColor=white)

Uma plataforma moderna de blog que integra filosofia e neurociências com ferramentas interativas de neuroavaliação. Desenvolvido com Express.js (backend) e Vue.js 3 (frontend), utilizando armazenamento em arquivos JSON para simplicidade e performance.

## ✨ Características Principais

### 🎯 Conteúdo Especializado
- **Artigos de Filosofia**: Estoicismo, existencialismo e outras correntes de pensamento
- **Conteúdo de Neurociência**: Neuroplasticidade, transtornos neurológicos, desenvolvimento cognitivo
- **Livros Recomendados**: Curadoria de obras essenciais em ambas as áreas

### 🧪 Ferramentas de Neuroavaliação
- **Questionário TEA**: Identificação de traços do espectro autista
- **Avaliação de Superdotação**: Características de altas habilidades
- **Screening TDAH**: Sinais de transtorno de déficit de atenção
- **Pontuação Cientificamente Embasada**: Algoritmos baseados em literatura médica

### 🏗️ Arquitetura Técnica
- **Backend**: Express.js com TypeScript
- **Frontend**: Vue.js 3 + Composition API + TypeScript
- **Estado**: Pinia (stores reativas)
- **Estilização**: Tailwind CSS + Componentes customizados
- **Armazenamento**: Sistema de arquivos (JSON + HTML)
- **Roteamento**: Vue Router com lazy loading

## 📊 Diagrama da Arquitetura

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │  File System    │
│   Vue.js 3      │◄──►│   Express.js    │◄──►│   JSON/HTML     │
│                 │    │   TypeScript    │    │                 │
│ • Componentes   │    │                 │    │ • articles.json │
│ • Stores (Pinia)│    │ • REST API      │    │ • books.json    │
│ • Router        │    │ • Middleware    │    │ • content/*.html│
│ • Tailwind CSS  │    │ • Validation    │    │ • images/       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Instalação e Desenvolvimento

### Pré-requisitos
- Node.js 18+ e npm
- Git

### 1. Clonar e Configurar Backend

```bash
# Clone o repositório
git clone <repository-url>
cd mente-pensamento-blog

# Instalar dependências do backend
npm install

# Configurar variáveis de ambiente (opcional)
cp .env.example .env
```

### 2. Configurar Frontend

```bash
# Entrar na pasta do frontend
cd frontend

# Instalar dependências
npm install

# Configurar arquivo de ambiente do frontend
echo "VITE_API_URL=http://localhost:3001/api" > .env.local
```

### 3. Executar em Modo de Desenvolvimento

```bash
# Voltar para a raiz do projeto
cd ..

# Executar backend e frontend simultaneamente
npm run dev

# OU executar separadamente:
# Terminal 1 (Backend):
npm run dev:backend

# Terminal 2 (Frontend):
npm run dev:frontend
```

### 4. Acessar a Aplicação

- **Frontend**: http://localhost:3000 (ou http://localhost:5173 se usando Vite)
- **API Backend**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/api/health

## 📁 Estrutura do Projeto

```
mente-pensamento-blog/
├── src/                          # Backend (Express.js + TypeScript)
│   ├── types/                    # Interfaces TypeScript
│   ├── services/                 # Lógica de negócio
│   │   ├── ArticleService.ts     # Gerenciamento de artigos
│   │   ├── BookService.ts        # Gerenciamento de livros
│   │   └── AssessmentService.ts  # Lógica das avaliações
│   ├── routes/                   # Rotas da API REST
│   │   ├── articles.ts           # Endpoints de artigos
│   │   ├── books.ts              # Endpoints de livros
│   │   └── assessments.ts        # Endpoints de avaliações
│   └── server.ts                 # Servidor Express principal
├── data/                         # Armazenamento de dados
│   ├── articles.json             # Metadados dos artigos
│   ├── books.json                # Lista de livros
│   └── content/                  # Conteúdo HTML dos artigos
│       ├── filosofia-estoica.html
│       └── neuroplasticidade.html
├── public/                       # Assets estáticos
│   └── images/                   # Imagens e thumbnails
├── frontend/                     # Frontend (Vue.js 3 + TypeScript)
│   ├── src/
│   │   ├── components/          # Componentes Vue reutilizáveis
│   │   ├── views/              # Páginas/rotas principais
│   │   ├── stores/             # Estados Pinia
│   │   ├── services/           # Cliente API
│   │   └── types/              # Interfaces TypeScript
│   ├── public/                 # Assets públicos do frontend
│   └── dist/                   # Build de produção
├── package.json                # Dependências e scripts
└── README.md                   # Esta documentação
```

## 🛠️ Scripts Disponíveis

### Backend
```bash
npm run dev:backend      # Desenvolvimento backend (nodemon)
npm run build:backend    # Build TypeScript para JavaScript
npm run start           # Executar versão de produção
npm run lint           # ESLint no código backend
```

### Frontend
```bash
npm run dev:frontend    # Desenvolvimento frontend (Vite)
npm run build:frontend  # Build de produção
npm run preview        # Preview da build de produção
```

### Gerais
```bash
npm run dev            # Backend + Frontend simultaneamente
npm run build          # Build completo (backend + frontend)
```

## 📡 Documentação da API

### Endpoints de Artigos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/articles` | Lista artigos com filtros |
| GET | `/api/articles/:slug` | Artigo específico + conteúdo |
| GET | `/api/articles/category/:category` | Artigos por categoria |
| GET | `/api/articles/search/:term` | Busca em artigos |

**Exemplo de resposta (`/api/articles`):**
```json
{
  "success": true,
  "data": {
    "articles": [...],
    "total": 4,
    "page": 1,
    "limit": 10,
    "categories": ["filosofia", "neurociencia"],
    "tags": ["estoicismo", "neuroplasticidade", ...]
  }
}
```

### Endpoints de Livros

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/books` | Todos os livros |
| GET | `/api/books/category/:category` | Livros por categoria |
| GET | `/api/books/recommended/:limit?` | Livros recomendados |

### Endpoints de Avaliações

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/assessments` | Tipos de avaliação disponíveis |
| GET | `/api/assessments/:type` | Questionário específico |
| POST | `/api/assessments/:type/submit` | Submeter respostas |

**Tipos de avaliação:** `tea`, `superdotacao`, `tdah`

## 🎨 Personalização

### Temas e Cores
As cores principais estão definidas no `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0f9ff',
        500: '#0ea5e9',
        600: '#0284c7',
        // ...
      }
    }
  }
}
```

### Adicionando Novo Conteúdo

#### Novo Artigo:
1. Adicione metadados em `data/articles.json`
2. Crie arquivo HTML em `data/content/{slug}.html`
3. Adicione thumbnail em `public/images/thumbs/`

#### Novo Livro:
1. Adicione entrada em `data/books.json` com todos os campos obrigatórios

## ⚠️ Considerações Importantes

### Avaliações Neuropsicológicas
- **NÃO são diagnósticos médicos**
- Baseadas em questionários científicos validados
- Servem apenas para orientação e autoconhecimento
- Sempre incluem disclaimer sobre necessidade de avaliação profissional

### Segurança
- Rate limiting implementado (especialmente para avaliações)
- Headers de segurança (Helmet.js)
- Validação de entrada em todos os endpoints
- CORS configurado adequadamente

### Performance
- Lazy loading de rotas no frontend
- Compressão gzip no backend
- Armazenamento em arquivos para rapidez de acesso
- Cache de imagens e assets estáticos

## 🚀 Deploy em Produção

### Preparação
```bash
# Build completo
npm run build

# Variáveis de ambiente de produção
export NODE_ENV=production
export PORT=3001
```

### Estrutura de Deploy
```
production/
├── dist/                 # Backend compilado
├── frontend/dist/        # Frontend otimizado
├── data/                 # Dados JSON
├── public/               # Assets estáticos
└── package.json
```

## 🤝 Contribuição

1. Fork do projeto
2. Crie uma feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🙏 Créditos

- **Filosofia**: Inspirado por pensadores como Marco Aurélio, Epicteto, Sartre
- **Neurociência**: Baseado em pesquisas de Norman Doidge, Daniel Kahneman, entre outros
- **Desenvolvimento**: Vue.js, Express.js e suas comunidades open-source

---

**Desenvolvido com 🧠 e ❤️ para promover conhecimento em filosofia e neurociência**
