# Fio a Fio

Fio a Fio é uma aplicação acadêmica que reúne uma comunidade de pessoas interessadas em crochê. O sistema combina recursos sociais — publicações, comentários, stories, perfis e conversas — com materiais de aprendizagem e videoaulas de criadores. Também inclui áreas de estudante, criador e administração.

O projeto é composto por uma interface React moderna e responsiva e uma API modular robusta em Node.js e Express, com validação de esquemas via Zod, persistência em MongoDB (via Mongoose) e comunicação em tempo real via WebSockets para o chat.

## Estrutura do projeto

```text
.
├── backend/
│   ├── src/                    # controladores, modelos, rotas, schemas Zod e serviços
│   ├── test/                   # testes automatizados de validação e rotas
│   ├── .env.example            # exemplo de variáveis de ambiente
│   ├── package.json            # scripts e dependências do backend
│   └── README.md               # documentação e endpoints do backend
├── frontend/
│   ├── index.html              # entrada da aplicação Vite
│   ├── package.json            # scripts e dependências React/Vite
│   └── src/
│       ├── components/         # layout, navegação, rotas protegidas e UI
│       ├── context/            # autenticação, papéis (roles) e conversas via WebSocket
│       ├── hooks/              # hooks de acesso e consumo de dados
│       ├── pages/              # telas agrupadas por área funcional
│       └── services/           # comunicação HTTP com a API
├── DocumentacaoFioAFio.md      # documentação de requisitos e análise
└── README.md                   # instalação, operação e uso
```

As páginas estão organizadas em `auth`, `community`, `learning`, `checkout`, `student`, `creator` e `admin`. A API Express expõe endpoints para gerenciamento de usuários, publicações, comentários, stories, conversas em tempo real, videoaulas, compras, relatórios de vendas e painel de moderação administrativa.

## Requisitos

- **Node.js 18+** e npm instalados.
- **Instância do MongoDB** (local na porta `27017` ou uma URI remota do MongoDB Atlas configurada no `.env` do backend).
- Um navegador web atualizado.
- Acesso local às portas `3001` (API/WebSocket) e `5173` (interface Vite).

## Instalação

Na raiz do repositório, instale as dependências de cada aplicação:

```bash
npm ci --prefix backend
npm ci --prefix frontend
```

Se não houver um arquivo de lock correspondente ou se as dependências tiverem sido alteradas intencionalmente, use `npm install --prefix backend` e `npm install --prefix frontend`.

Antes de iniciar o backend pela primeira vez, crie o arquivo `backend/.env` a partir do modelo `backend/.env.example` e ajuste `MONGODB_URI` caso utilize MongoDB Atlas ou uma porta diferente. Para popular um banco novo com os dados iniciais, execute:

```bash
npm run seed --prefix backend
```

## Operação e inicialização

Você pode iniciar os dois serviços juntos a partir da raiz com `npm run dev`, ou abrir dois terminais separados na raiz do projeto:

No primeiro terminal, inicie a API:

```bash
npm run dev --prefix backend
```

A API ficará disponível em `http://localhost:3001`. No segundo terminal, inicie a interface:

```bash
npm run dev --prefix frontend
```

Abra o endereço local indicado pelo Vite, normalmente `http://localhost:5173`. Para encerrar cada processo, use `Ctrl+C` no terminal correspondente.

O frontend usa `http://localhost:3001` como endereço padrão da API. Para alterar esse endereço, crie `frontend/.env.local` com:

```env
VITE_API_URL=http://localhost:3001
```

A API Express expõe endpoints REST como `http://localhost:3001/users`, `/posts`, `/comments`, `/videoLessons` e `/adminDashboard`, além do WebSocket em `ws://localhost:3001/ws` para atualização de mensagens em tempo real. Os dados são persistidos no MongoDB e sincronizados com segurança.

### Compilar a interface

Para gerar a versão estática do frontend:

```bash
npm run build --prefix frontend
```

Os arquivos compilados são gravados em `frontend/dist`. Esse comando compila apenas a interface e não implanta nem configura a API.

## Manual do usuário

### Acesso e navegação

1. Abra o endereço do frontend no navegador.
2. Entre com uma conta de demonstração ou acesse o cadastro para criar uma conta local.
3. Use a navegação principal para abrir o feed, stories, pesquisa, conversas, materiais, videoaulas, biblioteca, perfil ou as ferramentas do seu perfil.
4. A aplicação oferece perfis de usuário, criador e administrador. A troca de perfil disponível no protótipo serve para demonstração; ela não substitui controle de acesso seguro.

Contas de demonstração carregadas pelo seed (`backend/db.json` → MongoDB):

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Usuário | `ana@fioafio.com` | `1234` |
| Criador | `maria@fioafio.com` | `1234` |
| Administrador | `admin@fioafio.com` | `admin123` |

As credenciais são dados de demonstração acadêmica. Não as reutilize em outros serviços.

### Comunidade

- **Feed e publicações:** consulte publicações, abra uma publicação para ver seus detalhes e comentários, curta e participe da conversa. Em **Criar publicação**, informe o conteúdo e, quando desejar, selecione uma foto e envie a publicação. Publicações novas aguardam aprovação administrativa antes de aparecerem no feed.
- **Comentários:** abra os detalhes da publicação, escreva no campo de comentário e envie. A lista de comentários pertence à publicação aberta; em telas estreitas, use a rolagem do conteúdo para ler e responder sem depender de uma janela fixa.
- **Stories:** abra a área de stories e use a ação de criar para publicar uma atualização. O protótipo permite informar o conteúdo e a mídia conforme os campos apresentados na tela.
- **Pesquisa:** digite um termo para encontrar perfis (com atalho para ver o perfil ou enviar mensagem), publicações ou conteúdos oferecidos pela aplicação.
- **Perfil:** veja publicações e informações de uma conta. Em editar perfil, atualize os campos apresentados e salve as alterações.
- **Conversas:** abra o chat (disponível para usuários autenticados), pesquise conversas ou pessoas da comunidade pelo campo de busca ou pelo botão **Nova**, e envie mensagens em tempo real via WebSocket com persistência no banco de dados.

### Aprendizagem e compras

- **Materiais:** abra o catálogo, filtre por categoria ou tipo (revista, gráfico, receita, apostila), selecione um material e consulte seus detalhes.
- **Videoaulas:** navegue pelo catálogo, abra uma aula para consultar informações e siga o fluxo de compra apresentado na tela.
- **Pagamento:** preencha os dados solicitados e conclua a simulação (com opção de simular aprovação imediata ou recusa). O sistema registra a compra no banco de dados; nenhum pagamento real é processado.
- **Biblioteca e compras:** consulte aulas adquiridas e o histórico nas áreas correspondentes. Abra uma aula da biblioteca para acessar a tela de reprodução.
- **Avaliação:** use a tela de avaliação depois de adquirir e assistir à aula.

### Ferramentas do criador

Na área **Criador**, consulte as videoaulas cadastradas, abra o formulário para cadastrar uma aula, edite os dados disponíveis e veja o relatório de vendas com a divisão de receita (85% criadora / 15% plataforma). A disponibilidade de uma aula pode ser gerenciada nas ferramentas administrativas. Dados de vendas e pagamento não correspondem a processamento financeiro real.

### Ferramentas de administração

Na área **Administração**, o painel mostra indicadores e links para as telas de gestão:

- **Usuários:** suspenda ou reative contas. A suspensão é gravada no registro do usuário; contas suspensas não devem conseguir entrar pelo fluxo de login da demonstração. A própria conta administrativa não pode ser suspensa pela tela.
- **Publicações:** aprove uma publicação pendente para torná-la visível, remova uma publicação ou restaure uma removida. A moderação atualiza seu estado no banco de dados; publicações removidas ficam registradas para permitir restauração.
- **Conteúdos:** desative ou reative videoaulas e remova materiais. A desativação mantém a aula registrada, mas a retira das áreas públicas; a remoção de um material apaga seu registro no banco de dados.

Mantenha a API ligada ao executar operações administrativas. Se houver erro de conexão, confirme que o servidor da porta `3001` está ativo e recarregue os dados antes de repetir a ação.

### Roteiro básico de demonstração

Para acompanhar o fluxo principal da aplicação durante uma avaliação:

1. **Acesso como Aluna:** Acesse com `ana@fioafio.com` / `1234`.
2. **Catálogo e Compra:** Vá em **Aulas**, selecione um curso e avance para a etapa de pagamento. É possível escolher entre PIX ou Cartão (com opção de simular aprovação imediata ou teste de recusa).
3. **Biblioteca da Aluna:** Após a compra, verifique a aula liberada em **Biblioteca**, assista ao conteúdo e envie uma avaliação de 1 a 5 estrelas.
4. **Painel da Criadora:** Alterne para a conta `maria@fioafio.com` / `1234` e acesse a rota **Minhas Aulas** ou o **Relatório de Vendas**, onde a divisão de receita (85% criadora / 15% plataforma) é discriminada por venda e em valores totais.
5. **Painel de Moderação:** Entre como `admin@fioafio.com` / `admin123` para visualizar os indicadores do painel administrativo, moderação de publicações e gestão de conteúdos.

## Limites do protótipo

Esta aplicação é um protótipo acadêmico com backend em Express e persistência em MongoDB. O sistema não processa pagamentos reais nem hospeda arquivos de vídeo externos, e recursos auxiliares de demonstração (como a troca rápida de perfis via header `x-user-id`) são restritos aos ambientes de desenvolvimento e testes.

## Histórico do repositório

Histórico consolidado do repositório público [leticiamendsnt/fio-a-fio](https://github.com/leticiamendsnt/fio-a-fio). A branch padrão do projeto é `develop`. As tabelas abaixo reúnem todos os commits registrados nas branches de desenvolvimento da aplicação e nas branches de documentação de gestão.

### Desenvolvimento da aplicação (`develop` e branches de entrega/correção)

| Data | Commit | Mensagem | Branch de referência |
| --- | --- | --- | --- |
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

## Documentação relacionada

- [`DocumentacaoFioAFio.md`](DocumentacaoFioAFio.md): documentação acadêmica de requisitos, casos de uso e análise do projeto.
- [`backend/README.md`](backend/README.md): detalhes da API local e das coleções disponíveis.
