# Fio a Fio — rede social de crochê com venda de vídeo-aulas

Planejamento de um protótipo acadêmico. Os alunos de GPTI conduzem a gestão. Os alunos de PSW idealizaram o produto, propõem o escopo funcional e o desenvolvem. A semana letiva 1 começou em 03/08/2026. A AV1 é na semana letiva 8.

O produto desta fase é um protótipo: o pagamento e o login são simulados, os vídeos são fictícios e as regras de compra e de divisão de receita são hipóteses da equipe.

## Organização da pasta

```
GPTI/
  README.md            este índice
  1-iniciacao/         caso de negócio e termo de abertura
  2-planejamento/      plano de projeto, dicionário da EAP e cronograma/ (Gantt e alocação)
  3-status-reports/    um subdiretório por Status Report (SR1 a SR4), com as evidências de cada um
  4-encerramento/      termo de encerramento
  registros/           questões, mudanças, uso de IA e apontamento de horas
```

## Documentos

A leitura segue o processo. A iniciação autoriza o trabalho. O planejamento detalha o que foi autorizado. O dicionário fecha a linha de base do escopo.

| Documento | Para que serve |
|---|---|
| [Caso de negócio](1-iniciacao/business-case.md) | Iniciação. Problema, alternativas e ordem de grandeza. Os indicadores financeiros são de um lançamento futuro, não do protótipo. |
| [Termo de abertura](1-iniciacao/termo-de-abertura.md) | Autoriza o projeto. Objetivos do protótipo, marcos, premissas e governança. |
| [Plano de projeto](2-planejamento/plano-de-projeto.md) | Escopo, EAP, cronograma, realizado até a semana 8, recursos, custos, riscos, engajamento e registro de uso de IA. |
| [Dicionário da EAP](2-planejamento/dicionario-eap.md) | Aceite observável de cada pacote e quem presta contas dele. |
| [Termo de encerramento](4-encerramento/termo-de-encerramento.md) | Encerra o projeto (pacote 1.7.5). Tipo de encerramento, objetivos contra resultado, o que foi aceito e o que ficou de fora, desempenho final, pendências transferidas, liberação das equipes, lições e aprovações. O detalhe está no Status Report 4. |

A linha de base do escopo é a declaração no plano, a EAP e o dicionário. Marco, recurso e custo ficam no plano.

## Status Reports

| Relatório | Data de status | Para que serve |
|---|---|---|
| [Status Report 1](3-status-reports/status-report-1/status-report-1.md) | 06/10/2026 | Escopo e aceite do M1, com registros de questões e de mudanças. |
| [Status Report 2](3-status-reports/status-report-2/status-report-2.md) | 02/11/2026 | Cronograma, caminho crítico, valor agregado, previsão e recursos até o M2. |
| [Status Report 3](3-status-reports/status-report-3/status-report-3.md) | 16/11/2026 | Partes interessadas, comunicação e riscos: posição planejada e atual, mensagem enviada e recebida, resposta executada e efeito. |
| [Status Report 4: relatório de encerramento](3-status-reports/status-report-4/status-report-4.md) | 02/12/2026 | Encerramento (G12): aceite final por pacote, com verificação executada; fechamento dos registros; valor agregado final; transição; pendências para um lançamento; lições aprendidas. Traz o [feedback para a equipe de desenvolvimento](3-status-reports/status-report-4/status-report-4.md#33-feedback-para-a-equipe-de-desenvolvimento) na seção 3.3. |

## Registros

Os registros foram abertos no SR1 e valem para o projeto inteiro. Os relatórios seguintes acompanham as questões e as mudanças nas próprias seções, e o desfecho final está no SR4. As planilhas de horas receberam lançamentos até o SR4.

| Registro | Para que serve |
|---|---|
| [Registro de questões](registros/registro-de-questoes.md) | Questões abertas no SR1; o desfecho de todas está no SR4, seção 4.1. |
| [Registro de mudanças](registros/registro-de-mudancas.md) | Pedidos de mudança (MUD); o desfecho está no SR4, seção 4.2. |
| [Registro de uso de IA](registros/registro-de-uso-de-ia.md) | Uso de IA no SR1; os relatórios seguintes trazem o próprio anexo. |
| [Apontamento de horas](registros/apontamento-de-horas.md) | Como as horas são anotadas, com a [planilha combinada](registros/apontamento-de-horas.csv) e o [extrato da GPTI](registros/apontamento-de-horas-gpti.csv). |

> **Atenção sobre as horas:** no encerramento, as horas depois de 02/11/2026 entraram na planilha como **estimativa não validada**: as da GPTI pela referência do plano e as da PSW pelos commits (SR4, seção 5.2). As 68 h da PSW não chegaram a ser validadas por ela.
>
> **Sobre as horas do Status Report 2:** o método combinado no SR1 (cada aluno informa as próprias horas) não foi seguido, e nenhum grupo apontou semana a semana. O CR da PSW (68 h) foi **reconstituído pela GPTI em 02/11/2026 e ficou em validação com a Letícia e a Maria Clara, sem resposta até o encerramento**. As horas da GPTI foram registradas por atividade depois do fato e conferidas pelos integrantes. As duas estão na [planilha combinada](registros/apontamento-de-horas.csv). O método está no [README do Status Report 2](3-status-reports/status-report-2/README.md).

Os documentos partem de três insumos de PSW: a definição do projeto, com propósito, modelo de receita, processo principal, casos de uso, atores e entidades, que a validação dos requisitos ampliou para trinta casos de uso e sete entidades; o protótipo de telas; e o repositório do frontend, de onde vêm as tecnologias e o realizado.

## Estrutura de gestão

O patrocinador é o Prof. Diogo Mendonça. Ele aprova mudança, marco e cancelamento. Não presta contas de pacote da EAP.

Matheus é o gerente do projeto e presta contas do plano inteiro. Guilherme prepara a comunicação com o patrocinador. Matheus responde pelo conteúdo.

| Papel | Quem | O que faz neste projeto |
|---|---|---|
| Patrocinador | Prof. Diogo Mendonça | Acompanha as demonstrações e decide mudança relevante de escopo, prazo ou reserva gerencial. |
| Gerente do projeto | Matheus Cunha Schwab | Confere pedido de mudança contra a EAP e coordena a equipe de gestão. |
| Equipe de gestão | Matheus Cunha Schwab, Gabriel Barretto Galdino dos Santos e Guilherme Barboza Araújo de Almeida | Planeja, valida o escopo proposto por PSW e registra decisão, risco e aceite. |
| Equipe de produto | Letícia Mendonça dos Santos (coordenadora), Maria Clara Mousinho de Salles. Kauã Di Franco de Andrade Monteiro está na linha de base e saiu da equipe (Q-02) | Propõe o escopo funcional e implementa frontend, backend, testes e documentação. |

Cada pacote de primeiro nível tem um responsável por prestar contas (A). Os demais executam (R). O detalhe de cada pacote está no [dicionário](2-planejamento/dicionario-eap.md).

| Pacote | Presta contas |
|---|---|
| 1.1 Gestão | Matheus |
| 1.2 Requisitos e desenho | Gabriel |
| 1.3 Ambiente | Kauã |
| 1.4 Frontend do marco 1 | Letícia |
| 1.5 Regras e API | Maria Clara |
| 1.6 Integração do marco 2 | Kauã |
| 1.7 Verificação e encerramento | Guilherme |

Crocheteiras, criadoras, provedor de pagamento e hospedagem de vídeo não participam desta etapa. Contato com eles só com autorização do patrocinador.

## Figuras do cronograma

O plano incorpora as figuras. No GitHub, o clique abre a imagem em outra aba. Os arquivos HTML servem para abrir no navegador e ver a dependência ao passar o mouse.

- [Gantt com dependências e esforço](2-planejamento/cronograma/cronograma-gantt-recursos.png)
- [Alocação individual](2-planejamento/cronograma/cronograma-alocacao-individual.png)
