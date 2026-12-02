# Arquitetura e organização

O projeto é um site estático multipágina. O MVC organiza a lógica JavaScript; HTML, CSS e imagens compõem a apresentação e continuam em diretórios próprios.

## Áreas do repositório

| Área | Responsabilidade |
| --- | --- |
| `pages/` e `index.html` | Páginas HTML e conteúdo apresentado ao visitante |
| `css/style.css` | Agregador dos estilos, incluído pelas páginas |
| `css/modules/` | Estilos base e módulos separados por área de conteúdo |
| `assets/images/` | Imagens agrupadas por tipo de conteúdo |
| `js/model/` | Dados e consultas de eventos e pequenos grupos |
| `js/view/` | Atualização do DOM e apresentação de dados dinâmicos |
| `js/controller/` | Seleção de dados, inicialização e eventos de interação |
| `js/main.js` | Ponto de entrada que inicializa os controllers |
| `docs/` | Diagnóstico comunitário, arquitetura e registro de validação |

## Como o MVC funciona aqui

1. `main.js` inicializa os controllers das páginas e componentes.
2. Um controller identifica o fluxo da página, consulta o Model e passa os dados necessários à View.
3. A View atualiza o DOM. O HTML define a estrutura estática, e os módulos CSS aplicam a apresentação.
4. Imagens e outros recursos visuais são carregados de `assets/`; não são código de Model ou Controller.

O arquivo `css/style.css` importa os módulos em ordem para manter a cascata existente. As páginas continuam carregando esse único arquivo agregador.