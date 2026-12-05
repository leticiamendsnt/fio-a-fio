# Termo de Encerramento do Projeto

## Fio a Fio — rede social de crochê com venda de vídeo-aulas

| Campo | Informação |
|---|---|
| **Versão** | 1.0 |
| **Data** | 02/12/2026 |
| **Patrocinador** | Prof. Diogo Mendonça |
| **Gerente do projeto** | Matheus Cunha Schwab, aluno da disciplina de GPTI (Gerência de Projetos de TI) |
| **Equipe de gestão (GPTI)** | Matheus Cunha Schwab, Gabriel Barretto Galdino dos Santos e Guilherme Barboza Araújo de Almeida |
| **Equipe de produto (PSW)** | Letícia Mendonça dos Santos (coordenadora) e Maria Clara Mousinho de Salles. Kauã Di Franco de Andrade Monteiro está na linha de base e saiu da equipe (Q-02). |
| **Período previsto** | 12 semanas letivas, de 03/08 a 30/11/2026 |
| **Período real** | 03/08 a 02/12/2026. O último commit de código é de 01/12, e a verificação final foi feita em 02/12. |
| **Documento de origem** | [Termo de abertura](../1-iniciacao/termo-de-abertura.md) v1.0, de 05/10/2026 |
| **Relatório de apoio** | [Status Report 4 — relatório de encerramento](../3-status-reports/status-report-4/status-report-4.md), que traz o detalhe e as evidências de tudo o que este termo resume |

## 1. Objetivo deste termo

Este termo formaliza o término do projeto Fio a Fio. Ele aplica o critério de encerramento do termo de abertura (seção 6): *"o projeto termina na semana 12, quando a equipe GPTI registra o aceite do M2 ou a lista do que não passou, e o patrocinador dá ciência. Encerrar com limitação conhecida é término, não fracasso escondido."*

O termo também atende ao pacote 1.7.5 do [dicionário da EAP](../2-planejamento/dicionario-eap.md), que pede que ele diga **o que foi aceito, o que ficou de fora e o que a equipe não repetiria** (seção 4).

## 2. Tipo de encerramento

**Encerramento com limitações conhecidas.** É a opção 3 da DEC-6 ([Status Report 3](../3-status-reports/status-report-3/status-report-3.md), seção 8).

| Fato | Evidência |
|---|---|
| A folha de decisão (DEC-6, DEC-1 a DEC-4 e RN-02) foi entregue ao patrocinador em 16/11 e não teve resposta até 02/12. | Informado pelo grupo |
| Não houve demonstração do M1 nem do M2. | Informado pelo grupo |
| O ponto de controle de 23/11 não teve registro do fluxo de compra rodando de ponta a ponta. | Sem registro no repositório |
| A verificação executada de 02/12 confirma avanços e encontra 20 pontos em aberto. | SR4, seção 3 e Anexo A |

Sem decisão do patrocinador, vale a hipótese conservadora registrada no SR3 (contingência de RG05):
- **o desenvolvimento termina;**
- **M1 e M2 ficam registrados como não aceitos;**
- as pendências passam para a lista do pacote 1.7.6.

**Não é cancelamento.** Nenhuma condição de cancelamento do termo de abertura ocorreu:
- o patrocinador não retirou a autorização;
- a PSW terminou com duas pessoas, o mínimo previsto;
- houve ambiente para executar o protótipo.

**A decisão final de encerrar é do patrocinador.** Se ele preferir o aceite do M2 com limitações registradas (opção 2), a lista do que precisaria constar está no SR4, seção 3. O campo de decisão está na seção 10.

## 3. Objetivos do termo de abertura e resultado

| Objetivo do termo de abertura (seção 2) | Resultado | Evidência |
|---|---|---|
| Uma usuária fictícia encontra a aula, vê o detalhe, compra com pagamento simulado e passa a ver a aula na estante. Compra sem pagamento aprovado não libera a aula. | 🟡 **Parcial.** Catálogo, detalhe, compra e estante funcionam, e a compra repetida é recusada. **A recusa de pagamento não existe na API:** a compra já nasce aprovada (F-01). | SR4, seção 3.1, por execução |
| Em cada compra aprovada, o sistema registra 85% para a criadora e 15% para a plataforma; as partes somam o preço e a criadora vê a venda. | 🟡 **Parcial.** A venda gravada soma o preço (R$ 39,90 = 33,92 + 5,98). A tela de resumo do pedido ainda mostra a conta antiga (F-03), e a consulta de vendas mostra também vendas de outras criadoras (F-05). | SR4, seções 3.1 e 3.3 |
| A AV1 é aceita na semana 8, e o termo de encerramento e as lições são aceitos na semana 12. | ✅ **AV1 atingido** (97/100, em 05/10). 🟡 **Encerramento entregue**, aguardando a ciência do patrocinador (seção 10). | SR4, seção 5.1 |
| Pagamento e login simulados, sem provedor de pagamento, sem dado de cartão e sem dado pessoal real. | 🟡 **Parcial.** Não há provedor nem dado de cartão. O arquivo `db.json` guarda dados de teste que devem ser trocados antes de qualquer uso fora da disciplina (F-19). | SR4, seção 7 |

## 4. O que foi aceito, o que ficou de fora e o que não repetiríamos

| Pergunta (pacote 1.7.5) | Resposta |
|---|---|
| **O que foi aceito?** | **Os artefatos de gestão foram aceitos; os marcos do produto, não.** A AV1, o SR1, o SR2, o SR3 e o SR4 saíram no calendário. O M1 e o M2 ficam registrados como não aceitos, com a lista do que não passou. |
| **O que ficou de fora?** | Do critério geral de aceite (plano, seção 4.1), **uma condição passa, uma passa em parte e uma não passa**: a recusa de compra repetida passa; a soma das partes passa no registro e não na tela; a liberação só com pagamento aprovado não passa. Também ficaram de fora as regras de avaliação, o cadastro de materiais pela criadora, o controle de acesso a compras e vendas e os testes das regras de compra. Os 20 pontos foram **repassados à equipe de desenvolvimento** em 02/12 ([SR4, seção 3.3](../3-status-reports/status-report-4/status-report-4.md#33-feedback-para-a-equipe-de-desenvolvimento)). |
| **O que não repetiríamos?** | Deixar para depois o apontamento de horas, o registro das reuniões e o teste das regras; pedir decisão dentro de relatório longo; integrar o código só no último dia (seção 9). |

O que a PSW entregou merece registro. O backend em Express e MongoDB foi montado e integrado ao frontend. Também foram corrigidos a divisão que não somava, a compra repetida, a compra da própria aula, o login e a tela de pagamento. Os 16 testes da PSW passam, e o frontend compila.

## 5. Entregas e marcos

| Entrega ou marco | Linha de base | Real | Situação |
|---|---|---|---|
| AV1 (termo, caso de negócio e plano) | 05/10 | 05/10; nota 97/100 | ✅ Aceita |
| M1 — frontend com serviços simulados | 06/10 | Sem demonstração | ❌ Não aceito |
| Status Reports 1, 2 e 3 | 26/10, 09/11 e 16/11 | Nas datas | ✅ Entregues |
| M2 — sistema integrado ao backend próprio | PSW 10/11; aceite 30/11 | Código na `develop` em 01/12; sem demonstração | ❌ Não aceito; encerramento com limitações |
| Status Report 4 e este termo | 30/11 (limite 07/12) | 02/12 | ✅ Entregues no prazo estendido |

**Pacotes do produto** (1.3 a 1.6 e 1.7.1 a 1.7.4, 36 no total), pelos critérios do dicionário:
- 7 atendem;
- 21 atendem em parte;
- 6 não atendem ou não foram feitos;
- 2 foram superados.

Dos 19 pacotes do M2, 5 atendem. "Atende" significa que o critério foi observado, não aceite formal (SR4, seção 3.2).

## 6. Desempenho final

> **Atenção:** as horas posteriores a 02/11 são **estimativas não validadas**, porque nenhum grupo apontou horas semana a semana (Q-18). As da PSW foram reconstituídas pelos commits com o método do SR2, e as da GPTI vêm da referência do plano. O método está no SR4, seção 5.2.

| Grupo | VP (h) | VA (h) | CR estimado (h) | IDP | IDC |
|---|---:|---:|---:|---:|---:|
| PSW | 162 | 87 | 142,3 | 0,54 | 0,61 |
| GPTI | 108 | 102 | 86 | 0,94 | 1,19 |
| **Total** | **270** | **189** | **228,3** | **0,70** | **0,83** |

**Custo.**
- O custo estimado é de **R$ 4.302,61**, contra uma linha de base de custos de R$ 5.917,69 (com contingência) e um orçamento total de R$ 6.331,93 (com reserva gerencial).
- Gastou-se menos que o orçamento porque se entregou menos que o planejado.
- Nenhuma hora de contingência foi lançada com o nome de um risco, e a reserva gerencial não foi pedida.
- O IDC da PSW fica abaixo de 0,9 em todos os cenários da sensibilidade, de metade a 50% a mais das horas estimadas.

**Desembolso efetivo com a equipe: R$ 0,00.** Os alunos não são remunerados, e o custo é simulado para fins do exercício (termo de abertura, seção 10). Não surgiu custo real a autorizar.

## 7. Pendências transferidas

Pelo pacote 1.7.6, as pendências abaixo ficam registradas como **trabalho futuro, sem dono neste projeto**. A lista completa está no SR4, seção 8.

- **Defeitos do protótipo.** Os 20 pontos do [feedback para a PSW](../3-status-reports/status-report-4/status-report-4.md#33-feedback-para-a-equipe-de-desenvolvimento) (SR4, seção 3.3), a começar pela recusa de pagamento na API, pelo preço definido no servidor e pelo controle de acesso (F-01 a F-08). Foram repassados à equipe de desenvolvimento, e as correções ficam a critério da PSW, dentro da disciplina dela.
- **Casos de uso fora do recorte.** Parte deles já tem código fora da linha de base (MUD-02 a MUD-05, MUD-08 a MUD-09), sem aceite nem testes.
- **Pagamento real, hospedagem de vídeo, segurança e autenticação.**
- **Obrigações legais (LGPD).** Base legal, privacidade, exclusão de dados, retirada dos dados de teste, termos de uso e direitos sobre as aulas.
- **Validação com crocheteiras e criadoras.** Não ocorreu, por depender de autorização do patrocinador.
- **Ordem de grandeza.** Cerca de 75 h de programação para fechar o escopo da linha de base, ou cerca de 265 h no total pelo ritmo observado. É uma estimativa.

## 8. Transição, arquivamento e liberação

| Item | Situação |
|---|---|
| **Produto** | Repositório [leticiamendsnt/fio-a-fio](https://github.com/leticiamendsnt/fio-a-fio), branch `develop`, commit `73985a9` (01/12/2026). As instruções de execução estão no `README.md` da raiz; é preciso providenciar um MongoDB à parte (F-18). |
| **Destinatário** | O patrocinador, como produto acadêmico. Não há operação, usuário real nem publicação. Lançar depende de decisão própria (termo de abertura, seção 3). |
| **Manutenção** | Sem responsável neste projeto. |
| **Arquivamento** | Pasta `GPTI/` do repositório. Guarda o caso de negócio, os termos de abertura e de encerramento, o plano, o dicionário, os Status Reports 1 a 4, os registros, as planilhas de horas e o feedback. O [README da GPTI](../README.md) é o índice. |
| **Liberação das equipes** | A GPTI e a PSW ficam liberadas das obrigações deste projeto com a entrega deste termo e a ciência do patrocinador. As entregas de PSW seguem o calendário daquela disciplina. |

## 9. Lições aprendidas

> **Proposta da GPTI para o grupo revisar.** O detalhe, com fato, causa provável e o que faríamos diferente, está no SR4, seção 9.

**O que não repetiríamos:**
- **L1.** Deixar o apontamento de horas para depois. Pediríamos três números por semana, pelo canal que funciona.
- **L2.** Pedir decisão dentro de relatório longo. Usaríamos uma folha de decisão de uma página, com prazo e a hipótese que vale sem resposta.
- **L3.** Fazer reunião sem ata. Faríamos uma ata de três linhas ao fim de cada reunião.
- **L4.** Deixar o trabalho fora da EAP passar à frente do critério de aceite.
- **L5.** Integrar o código só no último dia. Indicaríamos o commit de entrega a cada marco.
- **L6.** Preparar o ambiente de verificação da GPTI tarde. Faríamos isso na semana 9.
- **L7.** Chegar ao fim sem teste das regras de compra. Entregaríamos os casos de aceite escritos na semana 4.
- **L8.** Não marcar a demonstração. Ela entraria no calendário junto com o marco.

**O que funcionou e repetiríamos:**
- **L9.** Artefatos de gestão no prazo.
- **L10.** Aviso de impedimento pelo canal que a equipe já usa.
- **L11.** A revisão cruzada e a recuperação do backend pela PSW.
- **L12.** Registros com dono e data, que permitiram encerrar com base documentada.
- **L13.** A separação entre "por execução", "pela leitura" e "informado pelo grupo".
- **L14.** O uso de IA com registro.

## 10. Aprovações

A assinatura deste termo e a seção 10 do SR4 registram **a mesma decisão**. Basta uma delas.

| Decisão do patrocinador | ☐ De acordo com o encerramento com limitações (opção 3) ☐ Aceite do M2 com as limitações do SR4, seção 3 (opção 2) ☐ Outra: ______ |
|---|---|
| **Observações do patrocinador** | |

| Aprovação | Nome | Assinatura | Data |
|---|---|---|---|
| Patrocinador | Prof. Diogo Mendonça | Pendente — ciência do patrocinador |  |
| Gerente do projeto, pela equipe GPTI | Matheus Cunha Schwab | Assinatura simbólica | 02/12/2026 |
| Representante da equipe PSW | Letícia Mendonça dos Santos | Pendente — ciência da PSW |  |
