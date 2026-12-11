# AV2 de PSW — Fio a Fio

Repositório leticiamendsnt/fio-a-fio, branch `develop`, commit `c9cf1bdd`.

A nota do produto é a do grupo. Quem não tem commit em código da aplicação de 07/10 até 08/12 às 18:30 recebe 60% dessa nota.

O Kauã fica com 0. Ele não tem nenhum commit no repositório, e em 11/12 o grupo informou que ele não participou do projeto, nem na AV1 nem na AV2. Os 60% valem para quem participou do trabalho sem commitar código no período, o que não é o caso dele.

| Aluno | Nota | Observação |
| --- | ---: | --- |
| Maria Clara Mousinho de Salles | 64 |  |
| Letícia Mendonça dos Santos | 64 |  |
| Kauã Di Franco de Andrade Monteiro | 0 | Sem nenhuma contribuição no projeto |

## Nota do produto: 64/100

| Bloco | Pontos | Máximo |
|---|---|---|
| API e persistência | 22 | 25 |
| Validação | 15 | 15 |
| Autenticação JWT | 22 | 30 |
| Controle de acesso | 5 | 30 |

## Pontos e arquivos

| Item | Arquivo | O que foi visto | Pontos |
|---|---|---|---|
| API Express no lugar do json-server | `backend/src/routes/*` | Rotas de todos os recursos da aplicação | 8/8 |
| ↳ clique duplo | telas de nova publicação e nova vídeo-aula | O botão não é desabilitado no envio. Dois cliques (80 e 150 ms) criaram dois registros em todas as tentativas | −3 |
| Persistência | `backend/src/models/*` | Mongoose/MongoDB. Dados mantidos após reiniciar API e banco | 12/12 |
| Front consome a API | `frontend/src/services/api.js` | Chamadas à API Express | 5/5 |
| Zod no front | telas de login, cadastro, publicação e vídeo-aula | Formulários principais validados | 5/5 |
| Zod no back | `backend/src/schemas/*`, `middlewares/validate.js` | Aplicado nas rotas de criação e edição | 7/7 |
| Erro de validação na resposta | `middlewares/validate.js` | 400 com campo e mensagem | 3/3 |
| Login, cadastro e rota | `routes/authRoutes.js`, telas de login e cadastro | Funcionam | 8/8 |
| Hash de senha | `models/User.js` | bcrypt no cadastro | 6/6 |
| Token devolvido, reenviado e apagado no logout | `services/api.js`, `context/RoleContext.jsx` | Funciona | 8/8 |
| Renovação | `routes/authRoutes.js` | Não há rota de renovação (404). Token de 7 dias | 0/8 |
| Dono vem do token e listas filtradas | `controllers/{post,comment,story,purchase,videoLesson}Controller.js`, `chatController.js` | O autor vem do corpo da requisição quando enviado (`data.authorId \|\| req.user?.id`). Compras, conversas e mensagens são listadas para qualquer um | 0/10 |
| Sem token → 401 | `middlewares/authMiddleware.js`, `routes/*` | O cabeçalho `x-user-id` autentica sem token na configuração padrão (`NODE_ENV=development`). Publicações, comentários, stories, chat, compras e `PATCH /users/:id` usam autenticação opcional ou nenhuma | 0/5 |
| Recurso alheio → 403/404 | `controllers/*` | Nenhuma verificação de dono: qualquer pessoa altera ou apaga publicação, compra, conta e vídeo-aula de outra | 0/10 |
| Perfis com tela própria | `frontend/src/App.jsx` | Telas de criadora e de admin | 5/5 |

## O que foi executado

MongoDB 8 e Node 20 em containers Docker descartáveis; `npm run seed`; API e Vite iniciados com o `.env.example` (banco e segredo JWT trocados). Mongoose não usa migrações. Contas de teste: duas alunas, duas criadoras e um admin.

| Execução | Resultado |
|---|---|
| Cadastro enviando `role: "admin"` | Conta admin criada, com acesso ao painel |
| Dados inválidos | 400 com os campos |
| E-mail repetido / senha errada | Mensagem correta, mas com status 500 |
| Login e `/auth/me` | 200 |
| Renovação do token | 404, rota inexistente |
| Segunda aluna edita publicação da primeira | 200 |
| Sem token: criar publicação em nome de outra, editar e excluir | 201 / 200 / 200 |
| Sem token: alterar nome e senha de outra conta | 200; login com a senha nova funciona |
| Aluna altera o próprio papel para admin | 200, com acesso ao painel |
| Apenas `x-user-id`, sem token, em `/auth/me` e no painel admin | 200 |
| `/users`, `/adminDashboard`, `/salesSummary` sem token | 200, com e-mails dos usuários |
| Segunda criadora altera preço e exclui aula da primeira | 200 |
| Aluna lista, lê e cancela compra de outra | 200 |
| Sem token: ler conversa alheia e enviar mensagem como outra pessoa | 200 / 201 |
| Aluna exclui a conta de outra | 200 |
| Reinício da API e do banco | Publicações, compra e aula mantidas |
| Tela: cadastro, publicar, comprar, virar criadora, publicar aula, sair, entrar | Funciona; publicação e aula duplicadas no clique duplo |

## Observações

- O papel pode ser escolhido no cadastro ou alterado por `PATCH /users/:id`, então o servidor não separa os perfis.
- `PATCH /users/:id` grava a senha em texto puro: a atualização não passa pelo hash do `pre('save')`.
- Com `NODE_ENV=production`, que desliga o `x-user-id`, continuam abertas as rotas sem autenticação obrigatória.
- `middlewares/errorMiddleware.js`: a expressão `err.statusCode || res.statusCode === 200 ? 500 : res.statusCode` transforma 401 e 409 em 500.
- O front envia `x-user-id` em todas as requisições.
- A lista de compras é filtrada por usuário só na tela.
