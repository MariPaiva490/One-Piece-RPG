# 🏴‍☠️ One Piece RPG — Sistema d20

Ficha de personagem interativa e guia/painel do Mestre para campanhas de **One Piece RPG** no sistema **d20**, ambientadas na Grand Line e no East Blue.

## ✨ Funcionalidades

- **Cartaz WANTED dinâmico:** Atualiza nome, alcunha, recompensa em Berries (com contagem animada e inclinação ao mover o mouse) e foto enviada pelo jogador.
- **Recursos vitais e atributos:** Cálculo automático de PV, CA e PE a partir dos atributos (`FOR`, `AGI`, `AST`, `VON`), botões rápidos de ajuste, rastro visual nas barras e descanso.
- **Trilhas:** Escolha de trilha focada em combate, estilo, tática ou liderança, com níveis progressivos controlados pelo Mestre.
- **Perícias:** Suporte a seleção de perícias com graus de treino, CDs de referência, efeitos práticos, expansão da descrição ao clicar e integração com a rolagem de dados.
- **Equipamentos, inventário e lore:** Arma principal, lista de itens e abas dedicadas a História, Aparência e Personalidade, além de campos para Fruta do Diabo e Haki.
- **Rolagem com moeda Berry:** Modal de rolagem `1d20` e moedas nos atributos com efeito sonoro, cálculo de modificadores e animações.
- **Visão do Mestre:** Guia de CDs, rolagem rápida do Mestre, gerenciamento de inimigos/bestiário e visualização, importação e exportação das fichas da tripulação em JSON.
- **Refinamentos de interface e persistência local:** Barra superior compacta ao rolar, indicadores de rolagem nas abas, botão de voltar ao topo, responsividade no celular e salvamento automático no `localStorage`.

## 🗂️ Estrutura do projeto

- `index.html` — Estrutura da interface do jogador, painel do Mestre e modal de rolagem.
- `style.css`, `theme.css` e `polish.css` — Estilos base, visual de diário de bordo, cartaz WANTED e ajustes de responsividade/refinamento visual.
- `config.js` — Configurações da campanha (pontos de atributo, limites de trilha e liberações).
- `script.js` — Lógica principal da ficha, atributos, recursos vitais, bestiário e rolagem `d20`.
- `trails.js` — Sistema de trilhas e níveis.
- `crew.js` — Gerenciamento da tripulação na visão do Mestre e importação/exportação de fichas.
- `catalog.js` — Catálogos de equipamentos e itens.
- `effects.js` e `effects_2.js` — Efeitos visuais, notificações (toasts), moedas e interações da interface.
- `polish.js` — Comportamentos de rolagem, barra compacta, navegação por abas e expansão de textos.

## 🚀 Como usar

1. Baixe ou clone o repositório para uma pasta local.
2. Abra o arquivo `index.html` no navegador (ou sirva a pasta com um servidor local).
3. Crie ou edite seu pirata na **Visão do Jogador** e clique em **Salvar Ficha** ou **Exportar para o Mestre**.
