# Fio a Fio

Fio a Fio é uma aplicação acadêmica que reúne uma comunidade voltada ao crochê, combinando recursos de rede social — publicações, comentários, stories, perfis, busca e chat em tempo real — com catálogo de materiais gratuitos, venda de vídeo-aulas de criadoras, biblioteca da aluna e painel administrativo.

O projeto é composto por uma interface web em **React + Vite + Tailwind CSS** e uma API modular em **Node.js + Express**, com validação de dados via **Zod**, persistência em **MongoDB (Mongoose)**, autenticação com **JWT / bcryptjs** e servidor **WebSocket** nativo para troca de mensagens em tempo real.

---

## Stack tecnológica

- **Frontend:** React 18, Vite 5, React Router 6, Tailwind CSS 3, TanStack React Query, React Hook Form, Zod, Lucide Icons e Toastify.js.
- **Backend:** Node.js (ESM), Express 4, Mongoose 8 (MongoDB), Zod 3, JSON Web Token (`jsonwebtoken`), `bcryptjs`, `cors`, `morgan` e WebSocket nativo (`ws`).
- **Qualidade e Testes:** suíte automatizada no backend usando `node:test` e `node:assert` (validação de schemas Zod e testes de integração de rotas Express).

---

## Estrutura do projeto

```text
.
├── backend/
│   ├── src/
│   │   ├── config/             # variáveis de ambiente e conexão com MongoDB
│   │   ├── controllers/        # controladores REST (auth, posts, chat, vendas, admin, etc.)
│   │   ├── middlewares/        # autenticação (JWT / dev x-user-id), validação Zod e erros
│   │   ├── models/             # modelos Mongoose (User, Post, VideoLesson, Purchase, Sale, Review, etc.)
│   │   ├── routes/             # roteadores Express (rotas diretas e prefixo /api)
│   │   ├── schemas/            # esquemas de validação Zod
│   │   ├── scripts/            # seed inicial (seed.js) e usuários/avaliações padrão (mockUsers.js)
│   │   ├── services/           # authService, salesService, statsService, seederService, websocketService
│   │   ├── utils/              # helpers (IDs, cálculo de divisão 85%/15%) e utilitários JWT
│   │   ├── app.js              # configuração da aplicação Express
│   │   └── server.js           # inicialização HTTP, MongoDB e WebSocket
│   ├── test/                   # testes unitários (Zod) e integração Express
│   ├── .env.example            # modelo de variáveis de ambiente
│   ├── db.json                 # fixture inicial usada para popular o MongoDB via seed
│   ├── package.json            # scripts e dependências do backend
│   └── README.md               # documentação técnica do backend
├── frontend/
│   ├── public/                 # arquivos estáticos (favicon)
│   ├── src/
│   │   ├── components/         # layout, navbar, modais, proteção de rotas (ProtectedRoute) e UI
│   │   ├── context/            # RoleContext (perfis/autenticação) e ApiChatContext (WebSocket + cache)
│   │   ├── hooks/              # hooks de integração com React Query (useApiData)
│   │   ├── mocks/              # dados de referência originais
│   │   ├── pages/              # telas em auth, community, learning, checkout, student, creator e admin
│   │   ├── services/           # cliente HTTP centralizado (api.js)
│   │   ├── utils/              # utilitários de notificação (toast.js)
│   │   ├── App.jsx             # rotas e controle de acesso por papel
│   │   └── main.jsx            # entrada da aplicação React
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js          # configuração Vite com divisão de chunks (vendor, query, icons)
├── scripts/
│   └── start-dev.js            # inicializador unificado de backend + frontend
├── DocumentacaoFioAFio.md      # documentação acadêmica de requisitos e casos de uso
├── package.json                # scripts globais na raiz do repositório
└── README.md                   # guia completo do projeto
```

---

## Pré-requisitos

- **Node.js 18+** e npm instalados.
- **Instância do MongoDB** em execução localmente (`mongodb://127.0.0.1:27017/fioafio`) ou uma URI remota do **MongoDB Atlas** configurada no `.env`.
- Navegador web atualizado.
- Portas locais **`3001`** (API HTTP e WebSocket) e **`5173`** (interface Vite) livres.

---

## Instalação e configuração

### 1. Instalar dependências

Na raiz do repositório, você pode instalar tudo de uma vez ou por pacote:

```bash
# Opção unificada (raiz)
npm run install:all

# Ou individualmente (com lockfile)
npm ci --prefix backend
npm ci --prefix frontend
```

### 2. Configurar variáveis de ambiente

Crie o arquivo `backend/.env` a partir do modelo [backend/.env.example](backend/.env.example):

```env
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/fioafio
JWT_SECRET=fioafio_secret_jwt_croche_token_2026
JWT_EXPIRES_IN=7d
CORS_ORIGIN=*
NODE_ENV=development
```

Caso utilize um endereço de API diferente no frontend, crie `frontend/.env.local`:

```env
VITE_API_URL=http://localhost:3001
```

### 3. Popular o banco de dados (Seed)

Ao iniciar o servidor pela primeira vez com o MongoDB conectado, as contas de demonstração e avaliações iniciais são verificadas automaticamente (`mockUsers.js`). Para carregar toda a base de demonstração (publicações, comentários, stories, materiais, vídeo-aulas, compras, vendas e conversas) a partir de `backend/db.json`, execute:

```bash
npm run seed
# ou: npm run seed --prefix backend
```

---

## Operação, build e testes

### Iniciar o projeto em desenvolvimento

Você pode subir **backend e frontend juntos** a partir da raiz:

```bash
npm run dev
```

Ou iniciar em **dois terminais separados** (recomendado para acompanhar os logs de cada serviço):

```bash
# Terminal 1 — API e WebSocket (http://localhost:3001)
npm run dev:backend

# Terminal 2 — Interface React/Vite (http://localhost:5173)
npm run dev:frontend
```

### Testes automatizados (Backend)

Para executar a suíte de testes unitários de validação Zod e testes de integração de rotas Express:

```bash
npm test --prefix backend
```

### Build de produção (Frontend)

Para gerar os arquivos estáticos otimizados em `frontend/dist`:

```bash
npm run build
# ou: npm run build --prefix frontend
```

---

## API e WebSockets

A API Express roda por padrão em `http://localhost:3001` e expõe os recursos tanto na raiz quanto sob o prefixo `/api`:

- **Autenticação:** `/auth/login`, `/auth/register`, `/auth/me`
- **Comunidade:** `/users`, `/posts`, `/comments`, `/stories`
- **Chat e Mensagens:** `/conversations`, `/messages` + WebSocket em `ws://localhost:3001/ws`
- **Aprendizagem:** `/materials`, `/videoLessons`, `/videoLessons/:id/reviews`
- **Compras e Vendas:** `/purchases`, `/sales`, `/salesSummary`
- **Administração e Saúde:** `/admin`, `/adminDashboard`, `/health`

---

## Manual do usuário

### Acesso e contas de demonstração

1. Abra `http://localhost:5173` no navegador.
2. Entre com uma das contas de demonstração ou cadastre uma nova conta pela tela de registro.
3. Também é possível usar o seletor de visão/perfil na barra superior (disponível para fins de demonstração em desenvolvimento).

Contas disponíveis no sistema:

| Perfil | Nome | E-mail | Senha |
| --- | --- | --- | --- |
| Aluna (`user`) | Ana Silva | `ana@fioafio.com` | `1234` |
| Aluna (`user`) | Júlia Crocheteira | `julia@fioafio.com` | `1234` |
| Criadora (`creator`) | Maria Bordadeira | `maria@fioafio.com` | `1234` |
| Administradora (`admin`) | Admin Fio a Fio | `admin@fioafio.com` | `admin123` |

> As credenciais acima são exclusivamente para uso acadêmico e demonstração.

### Comunidade

- **Feed e publicações:** visualize publicações, filtre por categoria, abra detalhes, curta (uma curtida por usuária) e comente. Em **Criar publicação**, informe título, categoria, texto e opcionalmente envie uma imagem; novas publicações são exibidas no feed e podem ser editadas/excluídas pela autora.
- **Stories:** visualize stories no topo do feed ou na página dedicada e publique novas atualizações.
- **Pesquisa:** busque por pessoas (com atalhos para **Ver Perfil** e enviar **Mensagem**), vídeo-aulas e publicações.
- **Perfil:** consulte publicações, vídeo-aulas da criadora e seguidores; edite nome, bio, foto ou ative o perfil de criadora em **Editar perfil**.
- **Conversas (Chat em tempo real):** acessível para usuários autenticados em `/chat`. Use a barra de busca para filtrar conversas ou encontrar novas pessoas por nome/`@usuario`, clique em **+ Nova** para iniciar uma conversa com qualquer participante da comunidade e envie mensagens atualizadas em tempo real via WebSocket.

### Aprendizagem, compra e avaliação

- **Materiais gratuitos:** consulte o catálogo e filtre por termo, **categoria** (*Vestuário*, *Pontos & Técnicas*, *Amigurumi*, *Guia Técnico*) e **tipo** (*Revista*, *Gráfico*, *Receita*, *Apostila*).
- **Vídeo-aulas:** navegue pelo catálogo, filtre por nível ou busca e abra os detalhes para ver descrição, aulas e avaliações.
- **Checkout e pagamento simulado:** escolha **PIX** ou **Cartão de Crédito**. Há uma opção **Forçar Recusa** na tela de pagamento para simular transação recusada sem gerar compra. O backend bloqueia compra da própria aula e compra repetida de aula já adquirida.
- **Biblioteca e avaliação:** após a confirmação da compra, a aula é liberada em **Biblioteca** (`/biblioteca`). Somente alunas que compraram a aula têm acesso ao player e ao envio de avaliação (1 a 5 estrelas).

### Ferramentas do criador e administração

- **Área da Criadora (`/criador/*`):** protegida para perfis `creator` e `admin`. Permite cadastrar novas vídeo-aulas (validando preço maior que zero), editar aulas próprias, excluir e acompanhar o **Relatório de Vendas**, que exibe o valor bruto e a divisão exata de receita (**85% criadora / 15% plataforma**, garantindo que a soma das partes corresponda exatamente ao preço pago).
- **Área Administrativa (`/admin/*`):** protegida exclusivamente para o perfil `admin`. Reúne indicadores do painel, gestão de usuários (suspensão/reativação), moderação de publicações (aprovação/remoção/restauração) e gestão de conteúdos (ativação/desativação de aulas e remoção de materiais).

---

## Roteiro básico de demonstração

Para percorrer os principais fluxos da aplicação durante uma avaliação:

1. **Acesso como Aluna:** Entre com `ana@fioafio.com` / `1234`.
2. **Catálogo e Compra:** Em **Aulas**, selecione uma aula ainda não adquirida e avance para o pagamento. Teste o fluxo de aprovação (PIX ou Cartão) e também a opção **Forçar Recusa**.
3. **Biblioteca e Avaliação:** Verifique a aula liberada em **Biblioteca**, acesse o player e envie uma avaliação.
4. **Chat em tempo real:** Acesse **Mensagens**, clique em **Nova** (ou digite um nome na busca) para iniciar uma conversa com outra pessoa da comunidade e envie uma mensagem.
5. **Painel da Criadora:** Entre com `maria@fioafio.com` / `1234` e acesse **Minhas Aulas** e **Relatório de Vendas** para conferir a venda registrada e a divisão exata de 85% / 15%.
6. **Painel Administrativo:** Entre com `admin@fioafio.com` / `admin123` para visualizar o dashboard, gerenciar usuários e moderar publicações/conteúdos.

---

## Limites do protótipo

Esta aplicação é um protótipo acadêmico: não processa pagamentos financeiros reais nem realiza hospedagem externa de vídeos. O mecanismo auxiliar de troca rápida de perfis pelo cabeçalho `x-user-id` é habilitado apenas em ambientes de desenvolvimento e testes (`NODE_ENV=development` ou `test`), permanecendo bloqueado em produção.

---

## Histórico do repositório

Histórico consolidado do repositório público [leticiamendsnt/fio-a-fio](https://github.com/leticiamendsnt/fio-a-fio). A branch padrão do projeto é `develop`.

### Desenvolvimento da aplicação (`develop` e branches de entrega/correção)

| Data | Commit | Mensagem | Branch de referência |
| --- | --- | --- | --- |
| 01/12/2026 | [`6dbb37d`](https://github.com/leticiamendsnt/fio-a-fio/commit/6dbb37dffcd9d42f94011704e6f737e8e13d9185) | `merge: atualiza develop com correcoes no sistema, chat e README` | `develop` |
| 01/12/2026 | [`ae8d0b0`](https://github.com/leticiamendsnt/fio-a-fio/commit/ae8d0b052b6c46bd4b90911fa6fc190cc183f4ad) | `fix: adiciona busca de usuarios no chat e atualiza README` | `fix/chat-busca-usuarios` |
| 29/11/2026 | [`a49af34`](https://github.com/leticiamendsnt/fio-a-fio/commit/a49af3478c9faa2ca7acd9bbd2996c1a63c4c5dd) | `docs: adiciona roteiro basico de demonstracao no README` | `fix/regras-vendas-checkout` |
| 29/11/2026 | [`60ae85c`](https://github.com/leticiamendsnt/fio-a-fio/commit/60ae85c8e954a90e6b0c9e66947cb5043c8d7715) | `fix: inclui ajustes de divisao de vendas, helpers e doc no backend` | `fix/regras-vendas-checkout` |
| 29/11/2026 | [`d0cf3c9`](https://github.com/leticiamendsnt/fio-a-fio/commit/d0cf3c9ad67a930cb1d71c307d92c0d776fd2719) | `fix: aprimora regras de vendas, checkout e filtros de catalogo` | `fix/regras-vendas-checkout` |
| 28/11/2026 | [`e17043c`](https://github.com/leticiamendsnt/fio-a-fio/commit/e17043c8febd61d8de5708aba1cfadcb2cd4254e) | `Correção de erros de navegação e melhorias no frontend` | `fix/correcao-erros-navegacao` |
| 18/11/2026 | [`505508d`](https://github.com/leticiamendsnt/fio-a-fio/commit/505508d1911748bf37a9d774b9ef8ad09182c667) | `fix: sincroniza documentacao, protege rotas por perfil e corrige testes de integracao` | `fix/seguranca-testes-rotas` |
| 18/11/2026 | [`b1bdd8e`](https://github.com/leticiamendsnt/fio-a-fio/commit/b1bdd8eefc3a4f277f813f0d06b4eb13dd641104) | `Adição de usuários mockados e a biblioteca Toastfy-js para verificação de senhas` | `feature/implementacao-mongodb` |
| 18/11/2026 | [`8175567`](https://github.com/leticiamendsnt/fio-a-fio/commit/81755678dd099e70342f9a02eed554c5ae9c2e1e) | `Retirada da página de usuário para visitante que que ainda não fez o login` | `feature/implementacao-mongodb` |
| 18/11/2026 | [`60f9efe`](https://github.com/leticiamendsnt/fio-a-fio/commit/60f9efe7992cd978db1d3de64f6e98fac05869b4) | `Implementação do mongodb com mongoose (precisa ser testado)` | `feature/implementacao-mongodb` |
| 17/11/2026 | [`7bcd8ff`](https://github.com/leticiamendsnt/fio-a-fio/commit/7bcd8ffb8d86f89dfe4f2661df8b07a85fb94141) | `Correcao de bugs` | `feature/correcao-bugs` |
| 16/11/2026 | [`ad6c33a`](https://github.com/leticiamendsnt/fio-a-fio/commit/ad6c33ac83d5d91d1212e09c6bf46d0407bb13f4) | `Revisão rápida da última atualização do código (precisa de mais ajustes)` | `feature/migracao-mongodb` |
| 13/11/2026 | [`1a1e686`](https://github.com/leticiamendsnt/fio-a-fio/commit/1a1e68645d033aad2f38d991adf9a8ee2d435558) | `implementa migração do JSON Server para MongoDB` | `feature/migracao-mongodb` |
| 09/11/2026 | [`788750e`](https://github.com/leticiamendsnt/fio-a-fio/commit/788750eddba1b1d499c3a84f01f631ce430e12d9) | `Correções da AV1` | `feat/correção-AV1` |
| 06/10/2026 | [`9e857eb`](https://github.com/leticiamendsnt/fio-a-fio/commit/9e857eb6a0a452eeb2181416f715e009a51c48e4) | `update README` | `develop` |
| 06/10/2026 | [`158bace`](https://github.com/leticiamendsnt/fio-a-fio/commit/158bace1556ad4d3f33bf305035c20ad01a35b61) | `feat: corrige abas, integra JSON Server e atualiza a documentação` | `feat/implementacao-jsonserver` |
| 03/10/2026 | [`31c2a14`](https://github.com/leticiamendsnt/fio-a-fio/commit/31c2a14db389f680495adcc7c5684cb8cbc31446) | `Ajustes na tela do chat` | `feat/frontend-landing-updates` |
| 03/10/2026 | [`2d59a27`](https://github.com/leticiamendsnt/fio-a-fio/commit/2d59a278b51df115268fb620d95a3065383f45a2) | `Correção do design dealgumas possíbilidades da página do usuário` | `feat/frontend-landing-updates` |
| 03/10/2026 | [`46bfb80`](https://github.com/leticiamendsnt/fio-a-fio/commit/46bfb800c0e22d92eea932e1230cf16680739dcf) | `atualizacao da navegacao, landing page e transicao de perfil` | `feat/frontend-landing-updates` |
| 02/10/2026 | [`e2eeae8`](https://github.com/leticiamendsnt/fio-a-fio/commit/e2eeae899d6e963c9164143991944f28b7ad3f30) | `feat(ui/ux): refatoração visual, nova logo SVG e otimização da navegação` | `feat/refatoracao-ui-fio-a-fio` |
| 27/09/2026 | [`53e3f74`](https://github.com/leticiamendsnt/fio-a-fio/commit/53e3f749c799a07618b0675609d2b52236990ea2) | `Alterações na barra de navegação, mudança das páginas de comentários e publicação para um modal, e acréscimo de um botão de 'Criar Publicação' no perfil do usuário` | `feature/frontend-update` |
| 22/09/2026 | [`bc7c17d`](https://github.com/leticiamendsnt/fio-a-fio/commit/bc7c17d3204bdbd25fd5bd9d9204f6ef0c114780) | `feat(frontend): setup inicial do app React com Vite, Tailwind CSS e 27 telas` | `feature/frontend-ui-react` |

### Documentação de gestão (`feature/GPTI`, `docs/Status-report-2` e `docs/gpti-AV1`)

| Data | Commit | Mensagem | Branch |
| --- | --- | --- | --- |
| 16/11/2026 | [`a129c27`](https://github.com/leticiamendsnt/fio-a-fio/commit/a129c2737acee74bca72c6f9ba5c32e1cf7a997e) | `Feat-Informações de GPTI` | `feature/GPTI` |
| 02/11/2026 | [`1467049`](https://github.com/leticiamendsnt/fio-a-fio/commit/1467049085415729fe330235c6fd1af316a156b8) | `apontamento de horas GPTI` | `docs/Status-report-2` |
| 02/11/2026 | [`85cbaca`](https://github.com/leticiamendsnt/fio-a-fio/commit/85cbaca2e7a04999529589da015fe6bfe8efcb7f) | `status report 1 (feito anteriormente) + Status report 2` | `docs/Status-report-2` |
| 06/10/2026 | [`f8813db`](https://github.com/leticiamendsnt/fio-a-fio/commit/f8813dbd03950802194a5f77bf188924f7326f5c) | `docs(gpti): artefatos da AV1` | `docs/gpti-AV1` |

### Observação sobre a documentação de gestão

As pastas e arquivos registrados nas branches `docs/gpti-AV1`, `docs/Status-report-2` e `feature/GPTI` contêm artefatos preparados pela equipe responsável pela gestão do projeto. Esse material atende à organização e ao acompanhamento da atividade e não corresponde a código produzido pelo grupo responsável pela construção da aplicação. Sua presença no histórico do repositório é apresentada apenas para manter o registro completo das branches consultadas.

---

## Documentação relacionada

- [`DocumentacaoFioAFio.md`](DocumentacaoFioAFio.md): documentação acadêmica de requisitos, casos de uso e análise do projeto.
- [`backend/README.md`](backend/README.md): detalhes técnicos da API, configuração e endpoints disponíveis.


## Documentação relacionada

- [`DocumentacaoFioAFio.md`](DocumentacaoFioAFio.md): documentação acadêmica de requisitos, casos de uso e análise do projeto.
- [`backend/README.md`](backend/README.md): detalhes da API local e das coleções disponíveis.
