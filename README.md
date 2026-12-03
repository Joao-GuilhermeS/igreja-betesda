Equipe trabalho:
 MICHEL BARBOSA BRASI
 JOÃO GUILHERME PINTO SOUZA DO NASCIMENTO




# Igreja Betesda Central

Site institucional estático da Igreja Betesda Central, em Quixeramobim, Ceará. A aplicação reúne informações da igreja, ministérios, pequenos grupos, eventos, temas anuais e contato.

## Funcionalidades

- Navegação por páginas institucionais e páginas de ministérios.
- Listagem de eventos e detalhes selecionados pelo parâmetro `id` da URL.
- Detalhes de pequenos grupos selecionados pelo parâmetro `grupo`.
- Galerias de imagens com visualização ampliada.
- Links para redes sociais e localização.

## Tecnologias

- HTML5 semântico, CSS3 e JavaScript em módulos ES.
- Bootstrap e Bootstrap Icons carregados por CDN.
- Organização JavaScript no padrão Model-View-Controller (MVC): Models concentram os dados; Views atualizam o DOM; Controllers coordenam dados, navegação e interações.

## Estrutura do projeto

```text
.
├── assets/images/             # Imagens agrupadas por tipo de conteúdo
├── css/
│   ├── style.css              # Agregador dos estilos
│   └── modules/               # Estilos da camada visual por área
├── docs/                      # Diagnóstico, arquitetura e validação
├── js/
│   ├── main.js                # Inicializa os controllers
│   ├── model/                 # Dados e consultas
│   ├── view/                  # Renderização dinâmica no DOM
│   └── controller/            # Fluxos e interações
├── pages/                     # Páginas HTML do site
│   └── ministerios/           # Páginas individuais dos ministérios
└── index.html
```

O padrão MVC organiza as responsabilidades do JavaScript. As páginas HTML, os estilos e as imagens formam a camada visual; a documentação permanece separada do código executável. Veja [docs/arquitetura.md](docs/arquitetura.md) para o mapa completo.

## Integrantes da equipe

Preencher uma linha para cada integrante antes da entrega:

- Nome completo: [preencher] | Matrícula: [preencher] | Curso: [preencher]

## Execução local

Como o site usa módulos JavaScript, abra-o por um servidor HTTP local, não diretamente pelo protocolo `file://`.

1. Instale um navegador atualizado e tenha acesso à internet para os recursos carregados por CDN.
2. Na raiz do repositório, execute `python -m http.server 8000`.
3. Acesse `http://localhost:8000`.

Não há dependências locais nem backend para instalar. O conteúdo dos eventos e dos pequenos grupos permanece em arquivos JavaScript; o site não envia dados de formulários a um servidor.

## Acessos principais

- Início: `/`
- Sobre e história: `/pages/sobre.html` e `/pages/historia.html`
- Ministérios: `/pages/ministerios.html`
- Pequenos grupos: `/pages/pequenos-grupos.html`
- Eventos: `/pages/eventos.html`
- Detalhe de evento: `/pages/evento.html?id=retiro-mib`
- Detalhe de pequeno grupo: `/pages/pg.html?grupo=sintonia`
- Temas e contato: `/pages/temas.html` e `/pages/contato.html`

Os parâmetros `id` e `grupo` correspondem a registros existentes nos Models.

## Público beneficiado

A comunidade religiosa da Igreja Betesda Central, incluindo membros, participantes dos ministérios e pequenos grupos, visitantes e pessoas que procuram informações sobre a igreja.

## Interação realizada

A proposta surgiu de contato direto com Michael, que manifestou a necessidade de um serviço para a igreja. Foram realizadas conversas para levantar necessidades e confirmar a proposta.

## Problema e proposta

A comunicação institucional e a divulgação de atividades estavam distribuídas por diferentes canais. O site centraliza informações sobre eventos, ministérios, pequenos grupos, história e contato em um único ponto público de acesso. O diagnóstico comunitário e os objetivos da solução estão descritos em [docs/README.md](docs/README.md).

## Interação e validação

O README da primeira etapa registra a conversa inicial com um representante da igreja e o levantamento de necessidades. A validação da aplicação nesta etapa deve ser registrada em [docs/validacao-comunidade.md](docs/validacao-comunidade.md), incluindo data, participantes, retorno recebido e ajustes realizados.

## Escopo

A aplicação é informativa e estática. Não possui backend, banco de dados, autenticação ou painel administrativo; alterações de conteúdo são feitas nos arquivos do projeto.
