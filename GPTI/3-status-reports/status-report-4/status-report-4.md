# Status Report 4 — Relatório de encerramento — Fio a Fio

**Projeto:** Fio a Fio, protótipo de rede social de crochê com venda de vídeo-aulas
**Patrocinador:** Prof. Diogo Mendonça
**Gerente do projeto:** Matheus Cunha Schwab
**Equipe de gestão (GPTI):** Matheus Cunha Schwab, Gabriel Barretto Galdino dos Santos e Guilherme Barboza Araújo de Almeida
**Equipe de produto (PSW):** Letícia Mendonça dos Santos (coordenadora) e Maria Clara Mousinho de Salles. Kauã Di Franco de Andrade Monteiro está na linha de base e saiu da equipe (Q-02).
**Atividade:** G12, termo de encerramento e lições aprendidas (pacote 1.7.5), com as pendências para um lançamento (pacote 1.7.6)
**Data de status:** 02/12/2026, dia da verificação executada. O código foi verificado no estado de 01/12/2026, data do último commit.
**Linha de base usada:** plano de projeto v1.0, dicionário da EAP v1.0 e declaração do escopo, todos de 05/10/2026 (AV1). **Nenhuma mudança foi aprovada pelo patrocinador**, então vale o plano original.
**Relatórios anteriores:** [Status Report 1](../status-report-1/status-report-1.md) (escopo e aceite do M1), [Status Report 2](../status-report-2/status-report-2.md) (prazo, custo e valor agregado) e [Status Report 3](../status-report-3/status-report-3.md) (partes interessadas, comunicação e riscos)

Este é o relatório que fecha o projeto. Ele cumpre o critério de encerramento do termo de abertura (seção 6): *"o projeto termina na semana 12, quando a equipe GPTI registra o aceite do M2 ou a lista do que não passou, e o patrocinador dá ciência. Encerrar com limitação conhecida é término, não fracasso escondido."*

> **⚠ Como ler as evidências deste relatório.**
>
> - **Desta vez o sistema foi executado.** A verificação de 02/12 subiu o backend com um MongoDB temporário, rodou a carga de dados, os testes da PSW e o build do frontend, e chamou a API em 27 casos (Anexo A). O que vem marcado **"por execução"** foi visto acontecer. O que vem marcado **"pela leitura"** foi lido no código, sobretudo os pontos de tela, e não foi executado.
> - **Reunião, mensagem e entrega ao professor não aparecem no repositório.** Esses fatos vêm como **"informado pelo grupo"**.
> - **As horas depois de 02/11 são estimativas.** Ninguém, de nenhum dos dois grupos, apontou horas semana a semana. As horas novas da GPTI vêm da referência do plano, e as da PSW foram reconstituídas pelos commits com o método do SR2. Todas vêm **marcadas como estimativa não validada** (seção 5).

---

## 0. As três respostas do encerramento

O pacote 1.7.5 pede que o [termo de encerramento](../../4-encerramento/termo-de-encerramento.md) diga **o que foi aceito, o que ficou de fora e o que a equipe não repetiria.** O termo resume as respostas abaixo, que este relatório detalha.

| Pergunta | Resposta | Onde está o detalhe |
|---|---|---|
| **1. O que foi aceito?** | **Os artefatos de gestão foram aceitos; os marcos do produto, não.** A AV1 teve 97/100, e o SR1, o SR2 e o SR3 foram entregues nas datas do calendário. **O M1 e o M2 não foram aceitos**: não houve demonstração do M2 (informado pelo grupo), e a decisão pedida ao patrocinador (DEC-6) não teve resposta. O que vale é a hipótese registrada no SR3, a opção 3: **encerramento com limitações**, com a lista do que não passou. | Seções 2 e 3 |
| **2. O que ficou de fora?** | Na versão final, **das três condições do critério geral de aceite, uma passa, uma passa em parte e uma não passa.** Passa a recusa de compra repetida. A soma das partes é igual ao preço no backend, mas a tela de resumo do pedido mostra a conta antiga. A recusa de pagamento não existe na API, e a aula sai liberada sem um pagamento aprovado de verdade. Também ficaram de fora: as regras de avaliação, o cadastro de materiais pela criadora, o controle de acesso aos dados de compras e vendas e os testes das regras de compra. Os 20 pontos foram **repassados à equipe de desenvolvimento** em 02/12. | Seção 3, com o feedback na 3.3 |
| **3. O que a equipe não repetiria?** | **Não deixaríamos para depois o apontamento de horas, o registro das reuniões e o teste das regras.** Também não pediríamos decisão dentro de relatório longo nem integraríamos o código só no último dia. As lições são uma proposta da GPTI para o grupo revisar. | Seção 9 |

**Em um parágrafo.** O projeto termina com um produto que funciona e não foi aceito. A PSW voltou a produzir em 09/11, montou o backend em Express e MongoDB e corrigiu boa parte do que travava o M1: a divisão que não somava, a compra repetida, a compra da própria aula, o login e a tela de pagamento. Tudo foi integrado na `develop` em 01/12, um dia depois da data de aceite (30/11). A verificação executada pela GPTI confirma esses avanços e encontra outros 20 pontos. O mais importante é que a compra continua nascendo aprovada, sem um simulador de pagamento na API. Como não houve demonstração nem decisão do patrocinador, a GPTI registra o encerramento com limitações conhecidas e pede ao patrocinador a ciência (seção 10).

---

## 1. Data de status e período coberto

| Item | Valor |
|---|---|
| **Data de status** | 02/12/2026, dia da verificação executada. A entrega ideal era 30/11 e o limite combinado é 07/12. A data foi levada até 02/12 porque a PSW integrou o código final em 01/12. Com a data em 30/11, o relatório não alcançaria o que foi entregue. |
| Período coberto | 17/11/2026 a 02/12/2026, depois da data de status do SR3 (16/11) |
| Repositório verificado | [github.com/leticiamendsnt/fio-a-fio](https://github.com/leticiamendsnt/fio-a-fio), branch `develop`, commit `73985a9` (01/12/2026, 19:47). O código de `backend/` e de `frontend/` é idêntico nas branches `develop` e `GPTI-REPORT-FINAL`. |
| Commits da PSW no período | 12 commits, 5 da Maria Clara e 7 da Letícia, sem contar os merges. São +2.989 −734 linhas de código entre `ad6c33a` e `73985a9`, sem os `package-lock.json`. O último commit de código é o `ae8d0b0`, de 01/12 às 17:15 (busca no chat e README). Os dois commits seguintes mexem só no README. |
| Integração | O merge `6dbb37d` (01/12) levou para a `develop` todo o trabalho feito desde 06/10. **Até 01/12, a branch de entrega estava parada em `9e857eb`.** |
| Marco avaliado | **M2, sistema integrado ao backend próprio e encerrado.** PSW em 10/11/2026; aceite da GPTI em 30/11/2026. |

**Commits do período (pela ordem):**

| Commit | Data | Autoria | O que traz |
|---|---|---|---|
| `7bcd8ff` | 17/11 | Maria Clara | Correção de bugs |
| `60f9efe` | 18/11 | Maria Clara | Persistência com Mongoose (a mensagem do commit diz "precisa ser testado") |
| `8175567` | 18/11 | Maria Clara | Página de perfil escondida de quem não fez login |
| `b1bdd8e` | 18/11 | Maria Clara | Usuárias de demonstração e avisos na tela (Toastify) |
| `505508d` | 18/11 | Letícia | Rotas protegidas por perfil e testes de integração corrigidos |
| `e17043c` | 28/11 | Maria Clara | Correções de navegação |
| `d0cf3c9`, `60ae85c`, `a49af34` | 29/11 | Letícia | Regras de venda e checkout, divisão que soma o preço e roteiro de demonstração no README |
| `ae8d0b0` | 01/12 | Letícia | Busca de usuárias no chat e README |
| `6dbb37d`, `6848c86`, `73985a9` | 01/12 | Letícia | Merge na `develop` e README |

---

## 2. Situação final e decisão de encerramento

### 2.1 Situação por dimensão

O critério de cor é o mesmo do SR2 (seção 2).

| Dimensão | Cor final | Evidência | Leitura |
|---|---|---|---|
| **Escopo** | 🔴 **Vermelho** | M1 e M2 não aceitos. Das três condições do critério geral, 1 passa, 1 passa em parte e 1 não passa (seção 3.1). | O produto existe e cobre a maior parte das telas, mas não passa no critério que define o aceite. |
| **Prazo** | 🔴 **Vermelho** | O M2 venceu em 10/11. O código chegou à `develop` em 01/12, 21 dias depois do M2 e um dia depois da data de aceite. Não houve demonstração. | O caminho crítico começou um mês atrasado (D11 em 13/11, contra 13/10). |
| **Custo** | 🟡 **Amarelo** | **Estimado:** CR de 228,3 h contra uma linha de base de atividades de 270 h. IDC total 0,83 e IDC da PSW 0,61 (seção 5). | Gastou-se menos que o orçamento porque se entregou menos que o planejado. O IDC abaixo de 0,9 mostra que cada hora rendeu menos que o previsto. Fica em amarelo, e não em vermelho, porque não houve estouro de orçamento nem uso de reserva gerencial. O número é estimativa. |
| **Partes interessadas e comunicação** | 🟡 **Amarelo** | A folha de decisão foi entregue em 16/11 e ficou sem resposta (informado pelo grupo). A PSW avisou do impedimento e voltou a entregar; a GPTI entregou todos os relatórios. | A estratégia trocada no SR3 chegou ao patrocinador, mas não produziu decisão. |
| **Riscos** | 🔴 **Vermelho** | 8 dos 10 riscos do plano ocorreram, um ocorreu em parte e os 3 riscos novos do SR3 ocorreram todos (seção 6). | A contingência não foi lançada com o nome do risco em nenhum momento. |
| **Geral** | 🔴 **Encerramento com limitações** | — | O projeto termina pelo critério do termo, com a lista do que não passou. |

### 2.2 A decisão de encerramento

| Fato | Evidência |
|---|---|
| A folha de decisão com DEC-6, DEC-1 a DEC-4 e RN-02 foi entregue ao patrocinador em 16/11. | Informado pelo grupo |
| O patrocinador não respondeu a nenhuma das decisões até a data de status. | Informado pelo grupo |
| O ponto de controle de 23/11 (SR3, opção 2) não teve registro de fluxo de compra rodando de ponta a ponta. A verificação executada só ocorreu em 02/12. | Sem registro no repositório |
| Não houve demonstração do M2. | Informado pelo grupo |

O SR3 (seção 8) registrou a regra: *"Se a verificação de 23/11 não rodar o fluxo de compra de ponta a ponta, a recomendação passa a ser a opção 3"*. Pela contingência de RG05, *"manter a hipótese documentada quando a decisão for reversível"*, as hipóteses conservadoras do SR3 passam a valer:

| Decisão | Hipótese aplicada no encerramento |
|---|---|
| **DEC-6** | **Opção 3, encerramento com limitações.** O desenvolvimento termina, e M1 e M2 ficam registrados como não aceitos, com as pendências em 1.7.6. |
| DEC-1 | M1 **não aceito**, registrado com limitações |
| DEC-2 (MUD-01) | A verificação final foi feita sobre a API própria. O JSON Server foi substituído, e a MUD-01 perdeu objeto. |
| DEC-3 | MUD-02 a MUD-05 e MUD-07 a MUD-09 ficam fora do aceite |
| DEC-4 | O A dos pacotes do Kauã fica redistribuído conforme a proposta do SR2 |

**A decisão de encerrar é do patrocinador** (aula 3: ele "propõe encerrar o projeto" e "autoriza a conclusão do projeto"). Este relatório pede a ciência dele na seção 10. Se ele preferir dar o aceite com limitações registradas (a opção 2 do SR3), a seção 3 já traz a lista do que precisaria constar.

---

## 3. Aceite final

### 3.1 Critério geral de aceite (plano, seção 4.1)

| Condição | Resultado | Como foi verificado |
|---|---|---|
| **Não liberar aula sem pagamento aprovado** | ❌ **Não passa.** A compra já nasce "Concluído". A recusa só existe no navegador, e a API não tem simulador nem estado "recusada" (caso C09). Também dá para gravar uma compra com preço enviado pelo cliente, de R$ 0,01 (C11), ou em nome de outra pessoa (C10). | Por execução |
| **Não permitir compra repetida** | ✅ **Passa.** A segunda compra da mesma aula é recusada (C06). | Por execução |
| **A soma das duas partes não pode diferir do preço** | 🟡 **Passa no registro, não na tela.** A venda gravada de R$ 39,90 tem 33,92 + 5,98 = 39,90 (C08), e a fórmula dá soma exata para todos os preços de R$ 0,01 a R$ 1.000,00. A tela de resumo do pedido ainda mostra 33,91 + 5,98 (`CheckoutPage.jsx:16-17`). | Execução (venda) e leitura (tela) |

### 3.2 Aceite por pacote

Situação final dos pacotes do produto, pelos critérios do [dicionário da EAP](../../2-planejamento/dicionario-eap.md). Uma observação: **"atende" aqui significa que o critério foi observado. Não é aceite formal, que dependia da demonstração.**

| Pacote | Situação | Como foi verificado | Observação |
|---|---|---|---|
| 1.3.1 Base React, Vite e Tailwind | ✅ Atende | Execução (build) | — |
| 1.3.2 API com rota de verificação | ✅ Atende | Execução | `/health` respondeu |
| 1.3.3 MongoDB | ✅ Atende | Execução | Carga e gravação funcionaram |
| 1.3.4 Dados simulados no M1 | ➖ Superado | Leitura | Trocado pela API própria (MUD-01) |
| 1.3.5 Cadastro e login | ✅ Atende | Execução | Com JWT e bcrypt (MUD-07, fora da linha de base) |
| 1.3.6 Simulador de pagamento | 🟡 Parcial | Execução e leitura | A recusa existe só na tela (F-01) |
| 1.3.7 Carga de dados e perfil | 🟡 Parcial | Execução | A carga é reproduzível (`npm run seed`). O `db.json` ainda tem dados de teste (F-19) |
| 1.4.1 Publicações | 🟡 Parcial | Leitura | O frontend cobre o critério. A API não impede editar ou remover publicação de outra pessoa (1.5.1) |
| 1.4.2 Vídeo-aulas da criadora | 🟡 Parcial | Execução | A tela recusa preço zero e a API aceita (F-11). A exclusão é física (F-10) |
| 1.4.3 Materiais | ❌ Não atende | Leitura | Sem cadastro pela criadora e com filtros quebrados (F-13) |
| 1.4.4 Catálogo e detalhe | 🟡 Parcial | Leitura | Busca e id inexistente (F-14) |
| 1.4.5 Compra e estante | 🟡 Parcial | Execução | Estante ✔; recusa ✘ |
| 1.4.6 Avaliação e vendas | ❌ Não atende | Leitura | O formulário de avaliação não abre (F-09); vendas sem a parte da plataforma (F-15) |
| 1.4.7 Frontend nos dados simulados | ➖ Superado | — | Ver 1.3.4 |
| 1.4.8 Demonstração do M1 | ❌ Não demonstrado | — | Sem registro (Q-16) |
| 1.5.1 a 1.5.4 APIs de domínio e catálogo | 🟡 Parcial | Execução e leitura | Faltam a conferência da dona e o filtro de inativas (F-10 e F-14) |
| 1.5.5 Compra e estante na API | 🟡 Parcial | Execução | Repetida e própria aula ✔; preço e comprador vêm do cliente ✘ (F-02 e F-07) |
| 1.5.6 Pagamento e liberação | ❌ Não atende | Execução | F-01 |
| 1.5.7 Divisão e vendas | 🟡 Parcial | Execução | Divisão ✔; a criadora vê as vendas de todas ✘ (F-05) |
| 1.5.8 Avaliação na API | ❌ Não atende | Execução | Avalia sem compra e não substitui a avaliação anterior (F-09) |
| 1.5.9 Login e controle de acesso | 🟡 Parcial | Execução | Rotas de criadora protegidas ✔; troca de perfil, exclusão de conta e `x-user-id` ✘ (F-04, F-06 e F-08) |
| 1.5.10 Persistência | ✅ Atende | Execução | — |
| 1.6.1 Frontend ligado à API | ✅ Atende | Leitura e build | Nenhum import de `src/mocks` |
| 1.6.2 Fluxos persistidos | 🟡 Parcial | Leitura | A avaliação não sai pela tela |
| 1.6.3 Compra de ponta a ponta | 🟡 Parcial | Execução | Aprovação ✔; recusa ✘ |
| 1.6.4 Divisão demonstrada | 🟡 Parcial | Execução | Totais globais (F-05) |
| 1.6.5 Perfis no fluxo | ✅ Atende | Execução e leitura | — |
| 1.6.6 Mensagens de erro | 🟡 Parcial | Execução | A mensagem chega, mas com HTTP 500 (F-12) |
| 1.6.7 Demonstração final | ❌ Não houve | — | Informado pelo grupo. O roteiro existe no README, sem registro de execução |
| 1.7.1 e 1.7.2 Testes | 🟡 Parcial | Execução | 16 de 16 passam, mas só de validação de formulário; nenhum das regras de compra (F-17) |
| 1.7.3 Defeitos tratados | 🟡 Parcial | — | Este relatório (seção 3.3) registra os defeitos como limitação conhecida |
| 1.7.4 Instruções de execução | 🟡 Parcial | Execução | Seguindo o README, a GPTI subiu o sistema, mas teve de providenciar o MongoDB por conta própria (F-18) |
| 1.7.5 Encerramento e lições | ✅ Este relatório | — | Aguarda a ciência do patrocinador |
| 1.7.6 Pendências | ✅ Seção 8 | — | — |

**Contagem dos 36 pacotes do produto, de 1.3 a 1.6, com 1.7.1 a 1.7.4** (1.5.1 a 1.5.4 contados um a um):

| Situação | Quantidade |
|---|---|
| Atendem | 7 |
| Parciais | 21 |
| Não atendem ou não houve | 6 |
| Superados | 2 |

Dos 19 pacotes do M2, nenhum estava verificado no SR3. Agora 5 atendem: 1.3.2, 1.3.3, 1.5.10, 1.6.1 e 1.6.5.

### 3.3 Feedback para a equipe de desenvolvimento

**O que veio bem:** a PSW montou e integrou o backend em Express e MongoDB, e a divisão agora soma o preço (C08). Também ficaram certos a recusa de compra repetida (C06) e da própria aula (C07), o login pela API (C01 a C03), a estante (C04 e C05) e as rotas de criadora (C24). Os 16 testes passam, e o frontend compila.

**O que encontramos.** A GPTI executou e testou o sistema, mas não altera código nem escreve testes; isso é dos pacotes 1.7.1 e 1.7.2, da PSW. Os pontos abaixo foram **repassados à equipe de desenvolvimento em 02/12/2026**. Os casos Cxx estão no Anexo A.

| ID | Problema | Onde | Prior. |
|---|---|---|---|
| F-01 | A recusa de pagamento só existe na tela; na API a compra nasce "Concluído" | `salesService.js:52`; C09 | Alta |
| F-02 | O preço da compra pode vir de quem compra (R$ 0,01 aceito) | `salesService.js:43`; C11 | Alta |
| F-03 | O resumo do pedido mostra 33,91 + 5,98 para R$ 39,90 | `CheckoutPage.jsx:16-17` | Alta |
| F-04 | Troca de perfil sem login e cadastro já como administradora | `userRoutes.js:12-13`; C17, C18 | Alta |
| F-05 | A criadora vê vendas e totais de todas; `/salesSummary` responde sem login | `saleController.js:5-30`; C08b, C16, C27 | Alta |
| F-06 | Uma usuária exclui a conta de outra | `userController.js:66-76`; C22 | Alta |
| F-07 | Compras listadas e apagadas sem login; compra "em nome" de outra pessoa | `purchaseRoutes.js:15-20`; C10, C20, C25 | Alta |
| F-08 | O cabeçalho `x-user-id` vale como login por padrão; o segredo do token é fixo | `authMiddleware.js:29-38`, `env.js:12,15`; C19 | Alta |
| F-09 | A avaliação não confere a compra nem substitui a anterior; a tela nunca abre o formulário | `api.js:204` × `RateVideoPage.jsx:22`; C12 a C14 | Alta |
| F-10 | A aula comprada é apagada, e a criadora edita aula de outra | `videoLessonController.js:75-97`; C21, C26 | Alta |
| F-11 | A API aceita aula com preço zero | `videoLessonSchema.js:8`; C23 | Média |
| F-12 | Erros de regra voltam como HTTP 500 (precedência do operador) | `errorMiddleware.js:48` | Média |
| F-13 | Materiais: sem tela de cadastro; os filtros "Revista" e "Receita" não trazem nada | `MaterialsCatalogPage.jsx:17,23` | Média |
| F-14 | Catálogo: mostra aula inativa; id inexistente abre outra aula | `VideoDetailPage.jsx:17` | Média |
| F-15 | Vendas sem a parte da plataforma; compra cancelada segue nos totais | `SalesReportPage.jsx:16-23` | Média |
| F-16 | O player abre a aula sem conferir a compra | `WatchVideoPage.jsx` | Média |
| F-17 | Não há teste das regras de compra, divisão, avaliação e acesso | `backend/test/` | Média |
| F-18 | O README não ensina a subir o MongoDB; os READMEs do front e do back estão desatualizados | `README.md:67` | Baixa |
| F-19 | O `db.json` tem contas com domínio público e senha em texto (trocar, por cuidado com a LGPD) | `backend/db.json` | Baixa |
| F-20 | `RoleSwitcher.jsx` não é usado, mas aparece no README | `README.md:176` | Baixa |

**Ordem sugerida:** primeiro proteger os dados (F-04 a F-08), depois fechar a compra (F-01 a F-03) e, em seguida, cuidar da avaliação e da aula comprada (F-09 e F-10). Cada correção ganha mais segurança com um teste da PSW (F-17). Agradecemos o esforço da reta final e podemos repetir os casos sobre um novo commit.

---

## 4. Fechamento dos registros

### 4.1 Questões

| Situação final | Questões |
|---|---|
| **Resolvidas** | Q-05 (compra repetida), Q-13 (login), Q-15 (perfil, na API), Q-24 (integração), Q-11 (a) e (b), e **Q-28**: a versão antiga do SR2 saiu do repositório com o merge `9cf3c26` (02/12) |
| **Registradas como limitação** (1.7.3), repassadas à PSW | Q-04, Q-06 (tela), Q-07, Q-08, Q-09, Q-10, Q-11 (c), Q-12, Q-14, Q-17, Q-26 e Q-27. Correspondência com o feedback: F-01 a F-20 |
| **Encerradas por perda de objeto** | Q-03, com os dados simulados substituídos pela API (MUD-01); Q-19 e Q-23, com o marco vencido e o código integrado em 01/12, tratadas no encerramento |
| **Encerradas sem solução** | Q-01 e Q-16 (M1 não aceito e não demonstrado); Q-02 (a PSW terminou com duas pessoas); Q-18 e Q-20 (o apontamento semanal nunca foi feito; o CR final é estimativa); Q-22 (decisões sem resposta); Q-25 (trabalho fora da EAP, ver MUD); Q-29 (comunicação sem registro) |
| **Tratada neste relatório** | Q-21: as correções depois do M1 aconteceram, de 09/11 a 01/12 |

### 4.2 Mudanças

**Nenhuma mudança foi aprovada.** Todas ficam fora do aceite e entram nas pendências (seção 8).

| ID | O que é | Situação final |
|---|---|---|
| MUD-01 | JSON Server | **Perdeu objeto.** Foi substituído pela API própria da linha de base. |
| MUD-02 a MUD-05 | Administração, chat, stories, seguir e pesquisa | **Não aprovadas.** Ficaram no produto, fora do aceite. |
| MUD-06 | Opção C da GPTI | **Retirada** no SR3 |
| MUD-07 | JWT e bcrypt | **Não aprovada.** Fica no produto. O plano previa login simulado. |
| MUD-08 | Cancelamento de compra | **Não aprovada.** Tem um defeito: a venda continua aprovada depois do cancelamento (F-15). |
| MUD-09 | Exclusão de conta | **Não aprovada.** Tem um defeito: qualquer conta pode ser excluída (F-06). |

### 4.3 Decisões

| ID | Pedida em | Resposta | Hipótese aplicada |
|---|---|---|---|
| DEC-1 a DEC-4 | 26/10 | Nenhuma | Seção 2.2 |
| DEC-5 | 09/11 | Substituída pela DEC-6 | — |
| DEC-6 | 16/11 | Nenhuma | Opção 3, encerramento com limitações |

### 4.4 Ações do Status Report 3 (seção 9)

| # | Ação | Situação |
|---|---|---|
| 1 | Folha de decisão ao patrocinador | **Feita** em 16/11 (informado pelo grupo) |
| 2 | Registrar a resposta do patrocinador | **Feita neste relatório:** sem resposta |
| 3 | Pedir à PSW o commit de entrega e as horas | **Sem registro** da resposta. O commit de entrega acabou sendo o merge de 01/12. |
| 4 | Executar o roteiro com MongoDB | **Feita em 02/12**, atrasada em relação a 23/11 e 27/11 (Anexo A) |
| 5 | Ata de cada reunião conjunta | **Não feita.** Não há ata no repositório. |
| 6 | Redistribuir o A dos pacotes do Kauã | **Sem registro** separado. Vale a hipótese da DEC-4. |
| 7 | Lançar as horas | **Feita como estimativa** (seção 5) |
| 8 | Publicar a versão final do SR2 | **Feita** pelo merge `9cf3c26` (02/12) |
| 9 | Atualizar os três README (PSW) | **Em parte**, em 01/12 (F-18) |
| 10 | Valor agregado final, termo e lições | **Feita** neste relatório |

---

## 5. Desempenho final: escopo, prazo e custo

### 5.1 Marcos

| Marco | Linha de base | Real | Diferença |
|---|---|---|---|
| AV1 | Semana 8 (05/10) | Entregue em 05/10; 97/100 | No prazo |
| M1, frontend aceito | 06/10 | Não aceito; sem demonstração | — |
| SR1, SR2, SR3 | 26/10, 09/11, 16/11 | Nas datas | No prazo |
| M2, PSW | 10/11 | Código na `develop` em 01/12; sem demonstração | +21 dias, não aceito |
| M2, aceite e encerramento | 30/11 | Encerramento com limitações; este relatório | Entregue dentro do prazo estendido (07/12) |

### 5.2 Valor agregado final

**As regras são as mesmas do SR2:**
- Regra de crédito 50/50 (seção 6.1). Uma atividade só conta como concluída com o critério do dicionário verificado.
- Taxa-sombra de R$ 18,8461538 por hora.
- ONT de 270 h (162 h da PSW e 108 h da GPTI).

Todas as semanas das duas equipes já fecharam, então **VP = ONT**.

**VA da PSW, crédito por atividade, com o mapeamento do SR2 (seção 6.2):**

| Atividade | Pacotes que decidem | Situação final | Crédito | VA (h) |
|---|---|---|---|---:|
| D05 | 1.3.1 | Atende, por execução | 100% | 6 |
| D11 | 1.3.2, 1.3.3 e 1.5.10 | Atende, por execução | 100% | 6 |
| D01 a D04 | 1.2.x e regras | Iniciadas, sem aceite | 50% | 27 |
| D06 a D10 | 1.4.x e M1 | Iniciadas, sem aceite. A D10 passa de 0% para 50% por causa das correções de 09/11 a 01/12 | 50% | 24 |
| D12 a D18 | 1.5.x, 1.6.x e 1.7.x | Iniciadas, todas com código parcial | 50% | 24 |
| **Total PSW** |  |  |  | **87** |

**VA da GPTI:**
- G01 a G11 foram entregues e aceitas no calendário: 96 h.
- G12 está em andamento na data de status (este relatório): 50% de 12 h, ou 6 h.
- **Total: 102 h.**

**CR, com estimativas marcadas:**

| Grupo | Até 02/11 (SR2) | Depois de 02/11 | Total | Origem do que foi acrescentado |
|---|---:|---:|---:|---|
| PSW | 68 h (reconstituídas; validação sem resposta) | **74,3 h (estimativa)** | **142,3 h** | 7.876 linhas acrescentadas entre `788750e` e `73985a9`, sem os `package-lock.json`, divididas por 106 linhas por hora. É a mesma taxa que o SR2 usou para o trabalho fora da EAP (Anexo A.3). Maria Clara: 3.878 linhas, ou 36,6 h. Letícia: 3.998 linhas, ou 37,7 h. **Cerca de 62,9 h são posteriores a 10/11**, fora do calendário da PSW no plano. A estimativa inclui o trabalho fora da EAP, que não foi separado. |
| GPTI | 62 h (registradas e conferidas) | **24 h (estimativa)** | **86 h** | Referência do plano (6.2.1): G10 com 6 h de status (3 h já registradas mais 3 h), G11 com 6 h de status e G12 com 12 h de encerramento. Dividido em partes iguais entre os três. |

**Índices finais:**

| Grupo | VP | VA | CR (estimado) | VPr = VA − VP | VC = VA − CR | IDP | IDC |
|---|---:|---:|---:|---:|---:|---:|---:|
| **PSW** | 162 | 87 | 142,3 | −75,0 h (−R$ 1.413,46) | −55,3 h (−R$ 1.042,22) | **0,54** | **0,61** |
| **GPTI** | 108 | 102 | 86 | −6,0 h (−R$ 113,08) | +16,0 h (+R$ 301,54) | **0,94** | **1,19** |
| **Total** | 270 | 189 | 228,3 | −81,0 h (−R$ 1.526,54) | −39,3 h (−R$ 740,69) | **0,70** | **0,83** |

**Em reais:**
- VP é R$ 5.088,46; VA é R$ 3.561,92; CR é R$ 4.302,61.
- A linha de base de custos, com a contingência, era de R$ 5.917,69. O orçamento total, com a reserva gerencial, era de R$ 6.331,93.
- **O custo final estimado ficou dentro da linha de base**, e a reserva gerencial não foi pedida.

**Sensibilidade da estimativa da PSW:**
- Se as horas depois de 02/11 forem a metade (37,2 h), o IDC da PSW sobe para 0,83.
- Se forem 50% a mais (111,5 h), cai para 0,48.
- Em todos os cenários o IDC fica abaixo de 0,9. **A conclusão não depende da estimativa.**

**Leitura da equipe GPTI.**
- A PSW agregou 54% do valor planejado e gastou, pela estimativa, 88% das horas planejadas (142,3 de 162 h).
- O IDC de 0,61 tem as mesmas duas causas do SR2: **trabalho fora da EAP** (chat, stories, administração e as MUD-07 a MUD-09) e **trabalho começado sem fechar aceite.**
- Terminar o escopo da linha de base custaria cerca de 75 h a mais (ONT − VA) se o restante saísse como planejado, ou 265 h no total pela fórmula ONT ÷ IDC. Fica registrado como ordem de grandeza para um lançamento futuro, sem dono neste projeto.
- A GPTI fechou com IDC de 1,19, gastando menos que as 12 h semanais reservadas, como o plano previa (6.2.1). A hora da GPTI não substitui programação.

### 5.3 Reservas

| Reserva | No plano | Uso registrado | Leitura final |
|---|---|---|---|
| Contingência técnica da PSW | 18 h | **Nenhuma hora lançada com o nome de um risco** | As cerca de 62,9 h estimadas depois de 10/11 são trabalho fora do calendário. Não são contingência ("atraso sem nome no registro não usa a contingência", aula 10). |
| Contingência da GPTI | 26 h | Nenhuma hora lançada com o nome de um risco | A verificação executada (fatia de RT02) e a folha de decisão (fatia de RG05) cabem nas horas de G11 e G12. |
| Reserva gerencial | R$ 414,24 | Não pedida | — |

---

## 6. Riscos, partes interessadas e comunicação no fechamento

### 6.1 Riscos

| ID | Situação final | O que aconteceu depois do SR3 |
|---|---|---|
| RT01 Aprendizagem de Express e MongoDB | **Ocorreu.** Encerrado com efeito no prazo. | O backend ficou pronto, mas um mês atrasado |
| RT02 Compra, liberação ou divisão falham | **Ocorreu.** Resposta parcial. | Divisão e compra repetida corrigidas; recusa ausente (F-01) |
| RT03 Dados simulados divergem da API | **Ocorreu.** Encerrado. | A integração foi corrigida (Q-24 resolvida) |
| RT04 Ambiente ou MongoDB falha tarde | **Ocorreu em parte.** | A carga funciona; o README não ensina a subir o banco (F-18) |
| RT05 Código com erro ou não compreendido | **Ocorreu.** | Os 20 pontos da seção 3.3; não há testes das regras |
| RG01 Pedido fora da EAP | **Ocorreu.** | As funções fora da EAP continuaram crescendo (chat com busca em 01/12) |
| RG02 Aluno abaixo da carga | **Ocorreu.** Encerrado. | A PSW terminou com duas pessoas |
| RG03 Regra muda depois da semana 4 | **Ocorreu.** | Cancelamento e exclusão física (MUD-08 e F-10) |
| RG04 Artefato rejeitado | Não ocorreu até a data de status | Sem avaliação recebida do SR1 ao SR3 (informado pelo grupo) |
| RG05 Decisão de marco atrasa | **Ocorreu.** | Nenhuma decisão foi respondida; a hipótese foi aplicada (seção 2.2) |
| RN-01 Demonstração não roda | **Ocorreu.** | Não houve demonstração |
| RN-02 PSW abaixo de duas pessoas | Não ocorreu | — |
| RN-03 Capacidade da PSW até 30/11 desconhecida | **Ocorreu.** | Horas fora do calendário, só estimadas |

### 6.2 Posição final das partes interessadas

| Parte | Posição em 16/11 (SR3) | Posição final | Evidência |
|---|---|---|---|
| Patrocinador | Neutro | **Neutro** | Folha de decisão recebida e sem resposta (informado pelo grupo) |
| PSW, execução técnica | Apoiadora | **Apoiadora** | 12 commits das duas integrantes, integração na `develop` e roteiro de demonstração no README |
| PSW, compromissos de gestão | Neutra | **Neutra** | Nenhuma hora informada, validação das 68 h sem resposta, sem demonstração |
| GPTI, entregas | Apoiadora | **Apoiadora** | Todos os relatórios entregues; verificação executada e feedback (seção 3.3) |
| GPTI, controle semanal | Neutra | **Neutra** | Sem ata e sem apontamento semanal (seção 4.4) |
| Crocheteiras, criadoras, pagamento e hospedagem | Desinformados | **Desinformados, como planejado** | Sem autorização de contato |

### 6.3 Comunicação de encerramento

| Mensagem | Para quem | Canal | Dono | Situação |
|---|---|---|---|---|
| Este relatório, com o pedido de ciência | Patrocinador | Entrega da disciplina (link no GitHub) | Guilherme prepara; Matheus responde | Entregue |
| Feedback da verificação final | PSW | Arquivo no repositório e grupo de mensagens | Gabriel | Repassado em 02/12 |
| Lições aprendidas para revisão | GPTI e PSW | Reunião de encerramento | Matheus | Proposta na seção 9 |

---

## 7. Transição e liberação

| Item | Situação |
|---|---|
| **Onde está o produto** | No repositório [leticiamendsnt/fio-a-fio](https://github.com/leticiamendsnt/fio-a-fio), branch `develop`, commit `73985a9`. As instruções de execução estão no `README.md` da raiz. Para rodar, é preciso providenciar um MongoDB à parte (F-18). |
| **O que se entrega e a quem** | Ao patrocinador, como produto acadêmico: o protótipo integrado (frontend em React e API em Express com MongoDB), com as limitações da seção 3. **Não há operação, usuário real nem publicação.** O termo (seção 3) já dizia que lançar depende de fornecedores, segurança, obrigações legais e decisão própria. |
| **Quem mantém depois** | Ninguém neste projeto. A manutenção e as correções da seção 3.3 ficam a critério da PSW, dentro da disciplina dela. |
| **Arquivamento dos artefatos da GPTI** | Pasta `GPTI/` do repositório: business case, termo de abertura, plano, dicionário, SR1 a SR4, registros, planilhas de horas. O [README da GPTI](../../README.md) é o índice. |
| **Liberação das equipes** | A GPTI fica liberada com a entrega deste relatório e a ciência do patrocinador. A PSW fica liberada das obrigações do plano de GPTI na mesma data. As entregas de PSW seguem o calendário daquela disciplina. |
| **Dados** | Todos fictícios. A carga usa contas de demonstração. O `db.json` tem dados de teste que devem ser trocados antes de qualquer uso fora da disciplina (F-19). |

---

## 8. Pendências para um lançamento (pacote 1.7.6)

O dicionário pede que essas pendências sejam registradas como **trabalho futuro, sem dono neste projeto**.

| Grupo | Pendência |
|---|---|
| **Defeitos do protótipo** | Os 20 pontos da seção 3.3, a começar pela recusa de pagamento na API, pelo preço vindo do servidor e pelo controle de acesso (F-01 a F-08) |
| **Casos de uso fora do recorte** | Excluir conta (UC04), seguir e relacionamentos (UC10 a UC13), stories (UC14 a UC17), pesquisa ampla (UC18) e os demais casos marcados como "Fora" ou "Parcial" no plano (seção 4.4). Parte já tem código (MUD-02 a MUD-05, MUD-08 e MUD-09), **sem aceite nem testes** |
| **Pagamento real** | Provedor de pagamento, cobrança, estorno, repasse às criadoras, nota fiscal e conciliação (plano 3.2). Exige fornecedor contratado |
| **Hospedagem de vídeo** | Vídeo real exige fornecedor e custo próprios (plano 7.3). Hoje os vídeos são fictícios, e o player não confere a compra (F-16) |
| **Segurança e autenticação** | Segredo do token obrigatório, fim do cabeçalho `x-user-id` fora dos testes, recuperação de senha e revisão das rotas abertas |
| **Obrigações legais (LGPD)** | Base legal e consentimento para os dados das usuárias, política de privacidade, exclusão de dados a pedido, retirada dos dados de teste do `db.json`, termos de uso e direitos autorais das aulas |
| **Validação com o público** | Demonstração para crocheteiras e criadoras, que dependia de autorização do patrocinador e não ocorreu |
| **Ordem de grandeza** | Cerca de 75 h de programação para fechar o escopo da linha de base, se o restante sair como planejado, ou cerca de 265 h no total pelo ritmo observado (seção 5.2). É uma estimativa. |

---

## 9. Lições aprendidas

> **Proposta da GPTI para o grupo revisar.** As lições foram tiradas das evidências dos quatro relatórios. Cada uma tem o fato, a causa provável e o que faríamos diferente. A coluna "Causa provável" é leitura da equipe, não fato medido.

### 9.1 O que não repetiríamos

| # | Fato, com evidência | Causa provável | O que faríamos diferente |
|---|---|---|---|
| L1 | **Nenhum grupo apontou horas semana a semana** durante todo o projeto (Q-18). O CR foi reconstituído duas vezes e termina como estimativa. | Pedido grande demais (planilha por atividade) num canal que ninguém usava | Pedir **três números por semana, pelo canal que funciona** (o que o SR3 propôs, tarde demais), desde a semana 1, com conferência na aula |
| L2 | **Seis decisões pedidas ao patrocinador ficaram sem resposta** (DEC-1 a DEC-6). As primeiras ficaram escondidas na seção 11 de um relatório longo. | O pedido de decisão misturado ao detalhe | **Folha de decisão de uma página desde o primeiro pedido**, com prazo e a hipótese que vale se não houver resposta. A hipótese documentada é o que permitiu encerrar o projeto. |
| L3 | **Nenhuma reunião conjunta tem ata** (Q-29). Não dá para provar o que foi combinado. | Reunião tratada como conversa | Ata de três linhas (presentes, combinado e pendente) ao fim de cada reunião |
| L4 | **Cerca de um terço das horas da PSW foi para funções fora da EAP** (SR2), e isso continuou até 01/12 (RG01). | O que "agrada na tela" passou à frente do critério de aceite | Mostrar o critério geral de aceite em cada reunião e só registrar como feito o que passa nele |
| L5 | **O código foi integrado na branch de entrega só em 01/12**, um dia depois do aceite. A `develop` ficou parada de 06/10 a 01/12. | Trabalho em branches longas, sem um commit de entrega definido | Integrar e indicar o commit de entrega **a cada marco**, e verificar sobre ele |
| L6 | **A verificação executada só aconteceu em 02/12.** O SR3 verificou só por leitura, porque faltava o MongoDB. | O ambiente de verificação não foi preparado pela GPTI | Preparar o ambiente de teste da GPTI junto com o da PSW (risco RT04), na semana 9 |
| L7 | **Não há teste das regras de compra** no fim do projeto (Q-26). Os defeitos de compra apareceram no M1 e voltaram em outra forma no M2. | Os casos de teste da GPTI (ação 11 do SR2) não saíram, e a PSW testou a validação, não a regra | A GPTI entrega os casos de aceite **escritos na semana 4**, como o plano previa (5.4), e cobra o resultado deles em cada marco |
| L8 | **A demonstração nunca aconteceu**, nem no M1 nem no M2 (Q-16 e 1.6.7). | Data de demonstração não agendada com o patrocinador | Marcar a demonstração no calendário junto com o marco, com roteiro e registro |

### 9.2 O que funcionou e repetiríamos

| # | Fato | Por que funcionou |
|---|---|---|
| L9 | **Os artefatos de gestão saíram todos no prazo**, e a AV1 teve 97/100. | Calendário fixo e um dono por artefato |
| L10 | **O aviso de impedimento da PSW por mensagem** (13/11) chegou na hora. | Usou o canal que a equipe já usa |
| L11 | **Houve revisão cruzada** entre a Maria Clara e a Letícia (16/11), e **a PSW recuperou o backend em três semanas.** | Pequenas entregas em sequência, revisadas por outra pessoa |
| L12 | **Registro de questões, mudanças e hipóteses com dono e data.** Permitiu encerrar com base documentada, mesmo sem decisão. | Cada fato tinha evidência e responsável |
| L13 | **Separar "por execução", "pela leitura" e "informado pelo grupo".** Deixou claro o grau de certeza de cada afirmação. | Evita aceitar um pacote por impressão |
| L14 | **Uso de IA com registro**, em todos os relatórios. | Ficou claro o que a IA fez e o que o grupo decidiu (Anexo B) |

---

## 10. Ciência do patrocinador

O termo de abertura pede que o encerramento tenha a ciência do patrocinador. Este campo e a seção 10 do [termo de encerramento](../../4-encerramento/termo-de-encerramento.md) registram **a mesma decisão**. Basta preencher um deles.

| Campo | Preenchimento |
|---|---|
| Decisão de encerramento | ☐ De acordo com o encerramento com limitações (opção 3) ☐ Aceite do M2 com as limitações da seção 3 (opção 2) ☐ Outra: ______ |
| Observações do patrocinador | |
| Nome e data | Prof. Diogo Mendonça — ___/___/2026 |
| Pela equipe GPTI | Matheus Cunha Schwab (gerente do projeto) — 02/12/2026 |

---

## Anexo A — Como a verificação final foi feita

- **Objeto:** os commits `73985a9` (`develop`, 01/12/2026) e `ae8d0b0` (último commit de código).
- **Ambiente:** Node 22.19. O MongoDB foi criado só para o teste, com `mongodb-memory-server` 10.1.4, instalado fora do repositório (a máquina não tem MongoDB nem Docker). O backend rodou na porta 3099, com `MONGODB_URI` passado por variável de ambiente. Nenhum arquivo do repositório foi alterado.
- **Passos:**
  1. `npm ci` no backend e no frontend.
  2. `npm test --prefix backend`: **16 testes, 16 passaram.**
  3. `npm run build` no frontend: **passou.**
  4. `npm run seed`: carga completa a partir do `db.json`.
  5. Script com 27 chamadas à API, de C01 a C27. Os casos foram agrupados por tema:
     - **passaram:** login (C01 a C03), compra aprovada na estante (C04 e C05), compra repetida (C06), compra da própria aula (C07), divisão (C08) e usuária comum sem acesso à edição (C24);
     - **falharam:** C08b, C09 a C23 (exceto C13, que gravou a avaliação), C25, C26 e C27. Cada um está ligado ao seu F-xx na seção 3.3.

     Os casos C03, C06 e C07 recusam corretamente, mas devolvem o código 500 (F-12).
- **Contas usadas:** as de demonstração documentadas no README da PSW. Nenhuma senha é reproduzida neste relatório.
- **Conta da divisão:** a fórmula de `backend/src/utils/helpers.js` foi executada para todos os preços de R$ 0,01 a R$ 1.000,00, sem nenhuma diferença. A venda gravada no caso C08 foi de 33,92 + 5,98 = 39,90.
- **Pontos de tela:** checkout, formulário de avaliação, materiais, catálogo e player foram **lidos no código**. A interface não foi usada no navegador.
- **Contagem de linhas:** `git log --numstat` de `9e857eb` a `73985a9`, sem merges, sem `GPTI/` e sem `package-lock.json`.
- **Limitações:** o banco era temporário e os casos o alteram em sequência. As horas são estimativas. A interface não foi testada no navegador.

## Anexo B — Registro de uso de IA neste relatório

| Campo | Conteúdo |
|---|---|
| Data | 02/12/2026 |
| Ferramenta | Claude (Claude Code) |
| Quem usou | Gabriel Barretto Galdino dos Santos |
| Para quê | Ler os relatórios anteriores, o plano e os slides das aulas 8 a 10; ler o código final contra o dicionário; preparar e rodar o ambiente de verificação (MongoDB temporário, testes, build e o script de 27 casos); refazer por script a contagem de linhas e as contas de valor agregado; montar as tabelas e redigir o texto e o feedback. |
| O que foi enviado | Código e documentação do repositório, artefatos da GPTI e slides das aulas. Nenhum dado pessoal real. |
| O que o grupo decidiu, e não a IA | Os fatos informados pelo grupo (folha de decisão entregue sem resposta e ausência de demonstração); a aplicação da hipótese da opção 3; o uso de estimativas marcadas para as horas; o tom do feedback, que relata os problemas como repassados à equipe de desenvolvimento; e a regra de que a GPTI testa e não altera o código. As lições aprendidas são proposta para o grupo revisar. |
| Estimativas deste relatório | As 74,3 h da PSW e as 24 h da GPTI depois de 02/11 (seção 5.2), e as ordens de grandeza da seção 8. Não são horas medidas. |
| Como foi verificado | Os resultados de API são saídas reais do script. As linhas de código citadas foram conferidas no arquivo. As contas da seção 5 foram refeitas por script. |
| Responsabilidade | O grupo responde pelo conteúdo final. |

## Referências

- [Termo de abertura](../../1-iniciacao/termo-de-abertura.md): seções 2, 3 e 6 (critérios de encerramento).
- [Plano de projeto v1.0](../../2-planejamento/plano-de-projeto.md): seções 3, 4.1, 4.4, 5.2, 6.2.1, 6.3.2, 6.4 e 7.
- [Dicionário da EAP v1.0](../../2-planejamento/dicionario-eap.md): pacotes 1.3 a 1.7.
- [Status Report 1](../status-report-1/status-report-1.md), [Status Report 2](../status-report-2/status-report-2.md) e [Status Report 3](../status-report-3/status-report-3.md).
- MENDONÇA, D. S. Gerenciamento de Projetos de TI, aulas 3, 8, 9 e 10. CEFET/RJ, 2026.
- PROJECT MANAGEMENT INSTITUTE. *Guia PMBOK*. 8. ed. Newtown Square: PMI, 2025.
