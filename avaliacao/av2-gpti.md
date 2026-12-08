# AV2 de GPTI

Repositório: https://github.com/leticiamendsnt/fio-a-fio, branch `develop`.

A nota abaixo soma os três relatórios e o termo de encerramento. A nota é do grupo. O Status Report 4 enviado no Teams compõe o termo e não entra como componente.

| Aluno | Nota |
| --- | ---: |
| Matheus Cunha Schwab | 90/100 |
| Gabriel Barretto Galdino dos Santos | 90/100 |
| Guilherme Barboza Araújo de Almeida | 90/100 |

| Relatório | Arquivo | Nota |
| --- | --- | ---: |
| Status Report 1 | `GPTI/3-status-reports/status-report-1/status-report-1.md` | 23/25 |
| Status Report 2 | `GPTI/3-status-reports/status-report-2/status-report-2.md` | 24/25 |
| Status Report 3 | `GPTI/3-status-reports/status-report-3/status-report-3.md` | 24/25 |
| Termo de encerramento | `GPTI/4-encerramento/termo-de-encerramento.md` | 19/25 |

## Status Report 1 — 23/25

**O que custou pontos.** Escopo do marco 1, 2 pontos: falta o registro de que a verificação foi executada. O roteiro existe (`roteiro-de-verificacao-m1.md`), mas a única coluna de resultado é "Prévia (10/10)". A seção 1 diz que essa prévia foi "pré-feita com apoio de IA". Na seção 3, a coluna "Conferido por" repete "Gabriel, Guilherme e Matheus" nos 13 pacotes. Não há data, máquina nem resultado de cada um. E a seção 6.2 ainda lista como próxima ação "Cada integrante de GPTI roda o roteiro de verificação", com prazo em 20/10, num relatório entregue em 26/10. Para ficar certo, cada integrante anotaria no roteiro quando rodou, em qual commit e o que viu em cada passo, e o relatório citaria esse registro.

**O que ficou bom.** A tabela da seção 3 copia o critério do dicionário, mostra o que aconteceu na tela, com prints (preço R$ 0 e −5 aceitos, R$ 33,91 + 5,98 = 39,89), e liga cada falha a uma questão. Vocês registraram como mudança sem solicitação o que foi feito fora da EAP: JSON Server, moderação, chat, stories e seguir (MUD-01 a MUD-05). A recomendação de não aceitar o M1 vem com os fatos.

**Para melhorar.** A DEC-2 tinha prazo em 13/10, antes da entrega do relatório, e o texto diz que ela foi "levada ao patrocinador antes deste relatório". Quando uma decisão é pedida fora do relatório, guardem o registro do envio: a mensagem ou a ata, com a data.

## Status Report 2 — 24/25

**O que custou pontos.** Custo, 1 ponto: a hora gasta pela PSW não foi medida. As 68 h foram reconstituídas pela própria GPTI a partir do repositório, com referências de esforço revisadas (Anexo A.2 e A.3), e o arquivo diz que estavam "em validação com a Letícia e a Maria Clara". A nota de revisão confirma que elas "não foram validadas pela PSW até o encerramento". A divisão de 34 h por pessoa também é premissa. Hora anterior à medição entra quando é reconstituída como o planejado e isso é dito no texto. Vocês mesmos descartaram essa opção na A.1. Com o planejado como hora gasta e a declaração no texto, o CR teria uma origem que dá para conferir.

**O que ficou bom.** A data do M2 vem da rede nivelada na capacidade real (seção 5, semana 22), e não do IDP. As contas aparecem escritas: VA = 53,25 h, montado atividade por atividade com a regra 50/50; IDP 0,39 e IDC 0,78 com as entradas à vista; ENT = 162 ÷ 0,7831. A DEC-5 mostra o efeito de cada opção em horas.

**Para melhorar.** Na tabela de cronograma, a situação de cada atividade está só em texto ("atrasada"). Uma cor por atividade, com o motivo ao lado do vermelho, facilita a leitura. As horas da GPTI também foram registradas depois do fato, por atividade. O apontamento semanal precisa começar no primeiro dia, e não no relatório que usa o número.

## Status Report 3 — 24/25

**O que custou pontos.** Partes interessadas, 1 ponto: a posição de uma parte foi tirada da leitura do código, sem execução. A seção 3.3 põe a PSW como "Apoiadora" na execução técnica e diz que o M2 é "não demonstrável". No aviso do início e no Anexo A, porém, o relatório admite que "O código da PSW foi lido, não executado" e que login e pagamento falham "pela leitura". A posição precisa de evidência observada. Rodar o roteiro sobre `ad6c33a` antes de dar a posição, ou deixá-la como provisória até a execução, teria resolvido.

**O que ficou bom.** A tabela de riscos da seção 5.1 diz, risco por risco, se a resposta foi executada, qual é o artefato e qual foi o efeito. Por exemplo, RT04 com `seed.js` e efeito "não verificado". A seção 5.3 confere a reserva pelo nome do evento. A crítica à própria gerência é direta: a GPTI aparece como "neutra no controle semanal", e 9 das 14 ações do SR2 ficaram sem conclusão ou sem registro.

**Para melhorar.** Comunicações se apoiam em evidência fraca. A única mensagem da PSW citada (13/11) veio do grupo de mensagens. O envio do material do M2 e a folha de decisão constam como "informado pelo grupo", e não há ata de reunião conjunta (itens 2, 4 e 5 "Sem registro"). O que prova a comunicação é a ata ou a mensagem enviada com data e destinatário. Print de grupo de mensagens é último recurso, e só com autorização de todos. Na seção 6, o valor agregado e o IDC ficaram "não recalculados". No próximo relatório, atualizem a conta, mesmo com hora estimada e declarada como tal.

## Termo de encerramento — 19/25

O arquivo está em `GPTI/4-encerramento/termo-de-encerramento.md`, na `develop`. As duas portas passam. Há lições aprendidas na seção 9 (L1 a L14). Na seção 10, "Aprovações", a tabela `| Aprovação | Nome | Assinatura | Data |` tem a linha `| Patrocinador | Prof. Diogo Mendonça | Pendente — ciência do patrocinador |  |`. É um campo explícito para o patrocinador, ainda não assinado.

São 5 pontos do termo de abertura, 4 das seis áreas, 4 do que ficou de fora, 5 de desempenho e arquivo e 1 de lições.

**O que custou pontos.** Seis áreas, 2 pontos: comunicações e riscos não são revistos no próprio termo. Escopo, custo, tempo e qualidade estão nas seções 3 a 6. Comunicação só aparece nas lições, e nenhum risco é listado com a situação final e a causa. Uma tabela curta com cada risco, se ocorreu, o que foi feito e como foi encerrado, e uma linha sobre o que chegou ou não ao patrocinador e à PSW, fechariam as seis áreas.

Lições, 4 pontos: a seção 9 diz que "O detalhe, com fato, causa provável e o que faríamos diferente, está no SR4, seção 9" e traz só a lista curta. A L1, por exemplo, diz apenas "Deixar o apontamento de horas para depois. Pediríamos três números por semana, pelo canal que funciona." Completa, ela ficaria assim. Fato: nenhum dos dois grupos apontou horas semana a semana (Q-18), e o CR termina como estimativa. Causa: pedimos uma planilha por atividade num canal que ninguém usava. Uso: no próximo projeto, desde a semana 1, três números por semana pelo canal que a equipe já usa, conferidos na aula. Cada lição precisa de fato, causa e uso dentro do termo.

**O que ficou bom.** A seção 3 confronta cada objetivo do termo de abertura com o resultado e a evidência. A seção 2 aplica o critério de encerramento da abertura e explica por que não é cancelamento. A seção 7 registra como pendência o que foi feito fora da EAP (MUD-02 a MUD-05, MUD-08 e MUD-09), em vez de dar isso por aceito.

**Para melhorar.** As horas depois de 02/11 são estimativas (seção 6), e vocês avisam isso no texto. Com apontamento semanal, o desempenho final deixaria de depender delas. As lições ainda estão como "Proposta da GPTI para o grupo revisar". Fechem as lições com o grupo antes de entregar o termo.
