# Agro Guia

O **Agro Guia** é um sistema criado para centralizar e organizar o registro de chamados realizados por agricultores junto à Secretaria de Agricultura do município. A solução permite o cadastro de produtores rurais, seus endereços, técnicos responsáveis, usuários do sistema e chamados, possibilitando maior controle, rastreabilidade e geração de dados sobre os atendimentos realizados, especialmente na zona rural.

## Contexto e Origem do Projeto

O projeto teve início durante um hackathon realizado na minha cidade, organizado pela faculdade na qual estudo. Os desafios apresentados no evento foram propostos pela prefeitura e distribuídos por sorteio entre as equipes participantes.

Devido ao tempo extremamente limitado da competição — iniciando na sexta-feira às 22h e com apresentação no sábado às 20h —, foi desenvolvida apenas uma **prova de conceito (POC)**. Nesse primeiro momento, o foco foi exclusivamente no frontend, sem a implementação de um backend próprio. A aplicação foi construída utilizando **ReactJS**, com **ViteJS** como ferramenta de build, e **Supabase** para persistência de dados.

Embora o projeto não tenha sido vencedor do hackathon, a experiência foi extremamente enriquecedora. Alguns dias após o evento, em conversa com um professor, surgiu a informação de que a Secretaria de Agricultura havia tomado conhecimento da solução e demonstrado interesse. A partir disso, foi agendada uma reunião para apresentação da POC desenvolvida durante a competição.

Durante essa reunião, foram levantadas diversas necessidades reais do órgão público e pontos de melhoria, o que motivou a evolução do projeto e o início de um desenvolvimento mais estruturado, com foco em atender de forma concreta as demandas do município.

## Motivação e Problema de Negócio

Moro em uma região do interior do Paraná onde a agricultura é o principal motor da economia. Somente no município onde resido existem mais de **2.500 agricultores**, e a Secretaria de Agricultura frequentemente precisa realizar atendimentos em propriedades rurais.

O grande problema identificado é que **não existe qualquer tipo de controle formal sobre esses atendimentos**:  
não há registro do que foi feito, se o problema foi resolvido, nem dados consolidados para geração de relatórios ou prestação de contas à população.

Partindo desse cenário, decidimos evoluir o sistema para algo além de um projeto acadêmico. A ideia passou a ser estruturar o Agro Guia como um produto, abrir uma empresa e oferecer a solução para prefeituras da região. Considerando que o município onde moro é o maior da região e não possui nenhum controle desse tipo, é muito provável que as cidades menores enfrentem o mesmo problema.

## Início do Desenvolvimento Backend

Após o levantamento inicial de requisitos, iniciei o desenvolvimento do backend. A escolha do **NestJS** se deu por diversos fatores.

No momento em que escrevo este artigo, possuo cerca de **5 anos de experiência em desenvolvimento de software**. Atuei aproximadamente **1 ano como full stack**, mas desde então venho trabalhando majoritariamente com **React no frontend**. Justamente por estar há algum tempo distante do backend, optei por uma tecnologia baseada em **Node.js**, pela familiaridade com o ecossistema, mas que ao mesmo tempo fosse **fortemente opinada**, forçando o uso de boas práticas e uma arquitetura bem definida.

Outro fator decisivo foi a documentação completa do NestJS, que atende perfeitamente às necessidades do projeto e evita que o código se torne um “frankenstein” arquitetural por falta de padrões claros.

Como ainda não havia validação completa com os possíveis clientes — as Secretarias de Agricultura dos municípios da região —, o desenvolvimento começou pelo básico, conforme alinhado inicialmente:

- Cadastro de prefeituras
- Cadastro de usuários
- Cadastro de produtores
- Cadastro de endereços
- Cadastro de técnicos
- Cadastro de chamados

## Planejamento das Entregas

O desenvolvimento do sistema foi dividido em entregas incrementais.

### Primeira Entrega — Operação Básica

A primeira entrega contempla os cadastros essenciais:

- Técnicos
- Usuários
- Produtores
- Endereços dos produtores
- Chamados

O controle de permissões foi pensado por **funcionalidade**, e não por cargos fixos (_roles_). Ou seja, é possível definir exatamente quais telas e ações cada usuário pode acessar, como permissões A, B ou C em determinada funcionalidade.

A abertura de chamados pode ser feita tanto por usuários da secretaria quanto pelos técnicos. Os produtores **não abrem chamados diretamente** nessa primeira fase. Essa decisão foi tomada por diversos motivos:

- Evitar cadastros de solicitações fora do escopo da secretaria
- Reduzir ruídos e informações desnecessárias
- Evitar sobrecarga operacional
- Facilitar o treinamento (capacitar cerca de 20 pessoas da secretaria é mais viável do que atender 2.500 produtores, muitos deles idosos)

Na prática, o produtor entra em contato com a secretaria pelo **WhatsApp**, como já acontece atualmente. O atendente registra o chamado no sistema, vinculando:

- Categoria
- Título
- Descrição
- Anexos (imagens)
- Técnico responsável

O técnico tem acesso apenas aos chamados vinculados a ele. A partir disso, pode:

- Agendar o atendimento
- Iniciar o chamado
- Adicionar anexos e comentários
- Finalizar o atendimento descrevendo o que foi feito
- Informar se o problema foi resolvido ou não

O técnico também pode abrir chamados diretamente; nesse caso, o chamado já fica automaticamente vinculado a ele.

### Segunda Entrega — Relatórios e Comunicação

Após a estabilização da primeira versão em produção, a segunda entrega será focada em:

- Relatórios gerenciais
- Dashboards
- Mapas de calor
- Indicadores de atendimento

Além disso, está prevista a integração com **WhatsApp**, permitindo que o produtor receba uma cópia de todas as atualizações do seu chamado, servindo como histórico e comprovante do atendimento realizado.

### Terceira Entrega — Abertura Direta pelo Produtor

A terceira fase prevê a criação de um fluxo para que o **produtor possa abrir chamados diretamente**, eliminando a necessidade de um intermediário e reduzindo a carga de trabalho da secretaria.

## Frontend, Mobile e Estratégia de Validação

No frontend web, foi escolhido o **ViteJS** pela rapidez no setup, performance e pela familiaridade com a ferramenta. Para a interface, estão sendo utilizados **TailwindCSS** e **Shadcn/UI**, garantindo uma identidade visual inicial, mesmo sem a definição final de cores e design system.

Atualmente, todas as telas iniciais já estão prontas, aguardando a primeira apresentação na **incubadora**, onde o projeto será integrado a um programa chamado **Sandbox**. Esse programa tem como objetivo testar soluções dentro da prefeitura por um período de até um ano, utilizando dados reais. Durante esse período, os custos são arcados por nós, com a possibilidade de contratação ao final do processo.

Essa estratégia foi considerada extremamente positiva, pois permite validar o sistema na maior prefeitura da região e utilizá-la como **case de sucesso** para expansão para outros municípios.

No mobile, a aplicação será destinada exclusivamente aos **técnicos**, com foco em funcionamento **offline-first**, já que grande parte dos atendimentos ocorre em áreas sem cobertura de rede. A tecnologia escolhida foi **React Native**, por ser multiplataforma e por sua semelhança com o ecossistema React, além de ser minha primeira experiência prática com desenvolvimento mobile.

## Status Atual

Até o momento, todas essas etapas descritas foram desenvolvidas ou estão em andamento. Com o avanço do projeto, este artigo será atualizado com aprendizados, mudanças de escopo e decisões tomadas ao longo do processo.

## Tecnologias Utilizadas

- NestJS
- TypeScript
- Prisma
- Docker
- React
- ViteJS
- TailwindCSS
- Shadcn/UI
- React Native
