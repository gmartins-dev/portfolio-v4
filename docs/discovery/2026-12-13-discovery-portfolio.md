# Discovery de produto | Portfólio de Guilherme Martins

13 de dezembro de 2026 · [gmartins.dev](https://gmartins.dev/) · Seleção humana pendente

**Minha recomendação é facilitar o envio de uma decisão técnica específica a quem vai avaliar o trabalho.** Os três cases já têm essa informação. O leitor ainda precisa encontrar a passagem certa depois de receber o link. Em paralelo, vale resolver a incompatibilidade que travou as atualizações. Nenhuma proposta está aprovada.

## A. Diagnóstico e cobertura

O objetivo adotado é ajudar uma liderança técnica a decidir se vale iniciar uma conversa sobre uma vaga ou projeto. A prioridade internacional vem de [público e posicionamento](../../.agents/product-marketing.md). Se a meta principal for consultoria, O03 sobe na fila. Preservar a postura neutra sobre disponibilidade definida em [posicionamento](../positioning.md).

- Consultei `origin/main` em `d237705`. A cópia local `0847d44` difere apenas nos dois componentes de CI. Consultei a [auditoria anterior](../audit-2026-12-13.md), o [roadmap](../../ROADMAP.md), o histórico, os testes e os PRs. A consulta ao GitHub retornou zero issues abertas.
- Observei o site público em Chromium, sem login, em 390 × 844 e 1366 × 768, com navegador em inglês. Bloqueei requisições de escrita e telemetria. Não confirmei qual commit está publicado. Não enviei mensagens nem testei a caixa de entrada.
- Não tive dados de conversão, entrevistas, Search Console ou métricas de campo nesta rodada. As prioridades refletem tarefas observáveis e hipóteses. Uma página longa, por si só, não prova dificuldade.
- Manter inglês e português em conjunto, navegação por teclado, URLs existentes, HTML estático, identidade visual e sigilo. Qualquer afirmação nova sobre resultados depende de fonte verificável e autorização. Nenhuma proposta abaixo exige cadastro.

## B. Achados

### Evidência interna

| ID | O que foi verificado | O que isso permite concluir |
| --- | --- | --- |
| I1 | No desktop, abrir [Experiência](https://gmartins.dev/about#experience) e selecionar PT levou a `/pt-br/about` sem fragmento. O destino tem a seção equivalente. Ver [cabeçalho](../../src/components/site-header.tsx) e [Sobre](../../src/pages/about.tsx). | A posição lógica se perde nesse fluxo. Frequência desconhecida. |
| I2 | Nos três cases publicados, o título das decisões não tinha ID. O [componente](../../src/pages/case-study.tsx) percorre as seções sem âncoras. Há links para outros cases. No celular, a página de Priorize.me ocupou cerca de cinco telas. | É possível compartilhar a página. O link direto para a decisão não foi localizado no escopo inspecionado. |
| I3 | [Conteúdo dos cases](../../src/content/work.ts) e páginas públicas mostram destaques e decisões. Priorize.me e sdd-agentic-flow têm validação. O case financeiro delimita contribuição e sigilo. [Como trabalho](../../src/pages/how-i-work.tsx) já aponta para exemplos. | Há material para uma leitura rápida. Repetir os destaques seria redundante. |
| I4 | Em 390 px, o conteúdo principal de Priorize.me oferece app, lista e outros cases. O cabeçalho leva ao contato. [Contato](https://gmartins.dev/contact) mostrou formulário e e-mail. O [componente](../../src/components/contact-form.tsx) depende de chave e permite assunto opcional. | A conversa já é possível. A dificuldade de retomá-la ao fim da leitura é hipótese. |
| I5 | A página inicial conecta competências a projetos. Sobre em português oferece dois PDFs. A listagem tem três cases, produtos e link para mais projetos. O roadmap adia filtros e blog. | A seleção manual já cobre parte da triagem. Não há evidência de necessidade de busca. |
| I6 | O roadmap ainda descreve a migração e uma decisão sobre quais cases publicar. Em consulta pública, [o atalho do currículo](https://gmartins.dev/resume) terminou em `/about` com HTTP 200. Os três cases atuais diferem da lista histórica. | Confirmar pendências com o proprietário. O redirecionamento não prova que todos os itens de lançamento terminaram. |
| I7 | [PR 50](https://github.com/gmartins-dev/portfolio-v4/pull/50) fechado. Os 36 testes de página falharam com o mesmo aviso de `browsing-topics` em [Permissions-Policy](../../vercel.json). O [teste](../../e2e/pages.spec.ts) captura avisos. O pacote incluía 16 atualizações. | Há uma incompatibilidade reproduzida em CI. Atribuir a causa exclusivamente ao Playwright ainda exige isolamento. |
| I8 | A auditoria local registrou 570 ms de bloqueio e LCP de 0,8 s na home. O [ADR 006](../adr/006-real-user-web-vitals-with-vercel-speed-insights.md) prevê dados reais. | Investigar antes de dividir o código ou mudar imagens. A execução local não mede a experiência do público. |

### Referências externas

Consultadas em 13/12/2026. São exemplos de escolhas e alternativas, sem evidência de conversão para este portfólio.

| ID | Fonte e observação | Aplicação e limite |
| --- | --- | --- |
| E1 | [Brittany Chiang](https://brittanychiang.com/) apresenta contribuições profissionais junto de tecnologias e links. | Ajuda a pensar em O02. Os produtos públicos de um empregador não comprovam a autoria individual. |
| E2 | [Lee Robinson](https://leerob.com/) reúne tópicos e textos datados na própria página. | Referência para O06 se houver produção recorrente. O objetivo editorial do autor é diferente. |
| E3 | [GitHub](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile) documenta a seleção manual de até seis repositórios ou gists. | Alternativa barata para O04. Não cobre código privado nem contextualiza decisões confidenciais. |
| E4 | [Chrome Developers](https://developer.chrome.com/blog/chrome-144-beta#deprecate_the_topics_api) documenta a descontinuação planejada da Topics API. | Contexto para I7. Não determina sozinho a política adequada para navegadores antigos. |

## C. Oportunidades priorizadas

Confiança listada na ordem **necessidade / viabilidade**. Esforço relativo considera tradução, revisão, testes e manutenção. A recomendação não altera o roadmap.

| ID e tipo | Tarefa e menor mudança útil | Base e confiança | Valor, esforço e custo | Sugestão |
| --- | --- | --- | --- | --- |
| O01 · melhoria | Quem encaminha uma decisão pode copiar o link da seção e mudar de idioma sem perder o destino. Hoje só parte das seções tem ID. | I1, I2 · alta para a perda de destino, média para compartilhamento / alta | Alto, pequeno. Manter IDs públicos estáveis. | Agora |
| O02 · melhoria | Quem avalia autoria encontra uma decisão, a alternativa descartada e a evidência disponível em um destaque já existente. Piloto em um case. | I3, E1 · média / alta para apresentação, condicionada à fonte | Alto, pequeno a médio. Revisão factual bilíngue. | Validar |
| O03 · ampliação | Quem termina um case pode iniciar contato sobre aquele projeto com assunto editável. Hoje o caminho é genérico. | I4 · média / alta | Médio, pequeno. Tratar erro, privacidade e ausência de chave. | Validar |
| O04 · nova funcionalidade | Quem indica o profissional pode enviar uma seleção curta de trabalhos para uma vaga. Primeiro testar um texto manual com dois links e currículo. | I3, I5, E3 · baixa / alta para seleção estática | Médio, médio. Risco de duplicar a home e perder atualidade. | Depois |
| O05 · ampliação | Quem investiga arquitetura pode percorrer um cenário do diagrama por etapas, com explicação textual. Começar com uma sequência de um projeto aberto. | I2, I3 · baixa / média | Médio, médio. Sincronizar tradução, diagrama e repositório. | Depois |
| O06 · nova funcionalidade | Quem acompanha o trabalho pode ler uma nota técnica sobre uma decisão real. Publicar primeiro junto ao case se surgir material recorrente. | I3, I5, E2 · baixa / alta | Incerto, custo editorial contínuo. Já adiado. | Depois |
| O07 · nova funcionalidade | Quem busca uma tecnologia poderia filtrar os três cases. Os links por competência já oferecem outro caminho. | I5, E3 · baixa / alta | Baixo, médio. Taxonomia, estados vazios e manutenção. | Descartar no escopo atual |

## D. As três melhores candidatas

### O01. Um link que chega à decisão certa

Uma liderança recebe um case para revisar uma escolha de arquitetura. Proponho um link nativo junto ao título de decisões em cada case, com nome acessível e foco visível. O endereço seria estável nas duas línguas, mesmo após revisão do título. Na troca de idioma, preservar também destinos existentes como `#experience` quando houver equivalente. Se faltar o destino, abrir a página traduzida normalmente. Não copiar parâmetros arbitrários.

A versão menor corrige apenas a troca de idioma. Prefiro incluir as decisões porque resolve o encaminhamento com os mesmos IDs, sem menu flutuante, botão de área de transferência ou serviço externo. O risco é poluir títulos no celular. Links devem funcionar sem JavaScript e respeitar a navegação voltar.

**Validação proposta.** Pedir a uma pessoa que encaminhe uma decisão e a outra que a encontre em português no celular. Verificar destino, foco e retorno por teclado. Se chegam ao trecho mas não entendem a contribuição, priorizar O02. Se ninguém precisa compartilhar trechos, manter apenas a correção de idioma. Um teste de navegação não mede demanda.

### O02. Uma decisão que o leitor consegue verificar

Usar sdd-agentic-flow como piloto por ter código público. Substituir um destaque genérico, se houver, por uma escolha concreta com autoria, concessão e link para uma prova específica, como um teste ou documento em revisão fixa. Conferir a fonte e atualizar a data de revisão somente após a checagem. Se faltar evidência, manter o texto atual. No case anônimo, preservar os limites de divulgação.

Comparar com a alternativa de apenas apontar para a validação existente via O01. Um resumo extra custa espaço e pode envelhecer. Evitar métricas estimadas e uma nova seção repetida em todos os cases.

**Validação proposta.** Pedir a um líder técnico que explique o que o autor decidiu, o que deixou de ganhar e como verificaria a escolha. Comparar a página atual com um exemplo em texto. Se a resposta atual já for precisa, encerrar. Se o link ajudar mas a autoria continuar ambígua, revisar a contribuição antes de ampliar. Uma preferência estética isolada é inconclusiva.

### O03. Continuar a conversa depois de um case

Começar por um link simples ao final de Priorize.me para o contato existente. Se o contexto for útil, sugerir o título público do projeto no assunto. Não sobrescrever texto digitado. Permitir editar, remover, voltar e usar o e-mail sem formulário. Não preencher dados pessoais na URL, registrar rascunhos ou enviar automaticamente.

A alternativa de manter apenas o cabeçalho custa zero e pode bastar. Um link contextual compete com os outros cases. Não adicionar botão fixo ou agenda nesta etapa.

**Validação proposta.** Pedir a um potencial cliente que, após a leitura no celular, inicie uma pergunta sobre o projeto sem enviá-la. Observar onde procura contato e se mantém o assunto sugerido. Se localizar o contato atual facilmente, manter o caminho existente. Se procurar no fim e apagar o assunto, testar somente o link. Sem interesse real em conversar, o resultado é inconclusivo.

## E. Sequência recomendada

Separar correções operacionais da escolha de produto. Com espaço para uma única melhoria, O01 tem evidência direta e independe de nova copy factual. Para contratação, testar O02 em seguida. Para consultoria, testar O03 antes de O02. Um novo blog ou página de indicação consumiria o mesmo tempo de revisão dos cases sem demanda demonstrada.

| ID | Trabalho independente | Recomendação e condição de conclusão |
| --- | --- | --- |
| M01 | Destravar dependências | Agora. Isolar Playwright e Chromium, comparar com a versão atual, revisar a diretiva obsoleta e o suporte antigo. Preservar os demais controles e a detecção de avisos. Separar o restante em grupos menores. Exigir CI verde nos dois perfis e revisar o lockfile. |
| M02 | Conferir lançamento e currículo | Agora. Verificar PDFs, cargos, fatos autorizados, redirecionamentos e estado real de publicação antes de reconciliar o roadmap. Não alterar afirmações sem fonte. |
| M03 | Desempenho real | Validar. Conferir se há amostra de campo para home e cases em celular. Investigar a rota afetada se os dados justificarem. Sem amostra suficiente, manter a arquitetura e registrar a incerteza. |
| M04 | Alertas de dependências | Decidir separadamente. O GitHub informou alertas desativados na consulta anterior. Confirmar acesso, responsável e política de notificações antes de qualquer ativação. |

## F. Quadro de seleção

### 1. Qual é o objetivo principal?

- [ ] A. Atrair oportunidades de trabalho internacionais.
- [ ] B. Atrair clientes de consultoria.
- [ ] C. Fortalecer a reputação como referência técnica.
- [ ] D. Combinar os três objetivos, priorizando oportunidades internacionais.

### 2. Quais funcionalidades entram na próxima etapa?

As opções são **agora**, **depois**, **validar** ou **nunca**. Nunca significa excluir do plano por escolha do proprietário. A seleção orienta a próxima conversa e não autoriza alterações.

Minha sugestão é começar O02 agora com a validação de um único case. A publicação depende de evidência verificável. Para O07, sugiro marcar nunca enquanto o catálogo mantiver o tamanho atual.

| ID | Proposta | Sugestão | Decisão humana | Escopo escolhido | Condições |
| --- | --- | --- | --- | --- | --- |
| O01 | Links de seção e idioma | Agora | Pendente | | |
| O02 | Evidência de decisão | Agora, validar um case | Pendente | | |
| O03 | Contato contextual | Validar | Pendente | | |
| O04 | Seleção para indicação | Depois | Pendente | | |
| O05 | Arquitetura passo a passo | Depois | Pendente | | |
| O06 | Notas técnicas | Depois | Pendente | | |
| O07 | Filtros | Descartar no escopo atual | Pendente | | |

### 3. Quais melhorias técnicas entram na próxima etapa?

| ID | Proposta | Sugestão | Decisão humana | Escopo escolhido | Condições |
| --- | --- | --- | --- | --- | --- |
| M01 | Dependências | Agora | Pendente | | |
| M02 | Lançamento e currículo | Agora | Pendente | | |
| M03 | Desempenho real | Agora, investigar métricas | Pendente | | |
| M04 | Alertas do Dependabot | Agora, ativar somente após aprovação | Pendente | | |

### 4. Qual deve ser o alcance desta etapa?

- [ ] A. Melhorias pequenas e pontuais.
- [ ] B. Melhorias significativas que preservem a identidade atual.
- [ ] C. Exploração de novas experiências e diferenciais de maior porte.

### Exemplo de resposta para revisão

Este exemplo ilustra como registrar as escolhas. Todas as decisões continuam pendentes.

```text
Objetivo: D
Alcance: B
Agora: O01, O02, M01, M02, M03, M04
Validar: O03
Depois: O04, O05, O06
Nunca: O07
```

## G. Perguntas para decidir

1. Nos próximos meses, qual conversa deve ficar mais fácil de iniciar, contratação internacional, contratação no Brasil, consultoria ou colaboração?
2. Qual foi a última dúvida que alguém trouxe depois de ler o portfólio? Ela pode mudar a ordem entre O01, O02 e O03.
3. Qual case tem evidência pública que você gostaria de destacar? Há algum que deve ficar intocado?
4. Quais IDs ficam em agora, depois, validar e nunca? Algum limite de manutenção ou de publicação?

Eu deixaria de fora por enquanto um CMS, estatísticas automáticas de GitHub e um assistente de IA. As jornadas observadas já têm caminhos estáticos. Não encontrei evidência de uma necessidade que compense a operação adicional ou, no caso de respostas geradas, o risco de atribuir trabalho indevidamente.
