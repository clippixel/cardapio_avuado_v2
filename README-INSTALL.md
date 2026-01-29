# Instruções para o Cardápio Digital Consolidado

Este projeto foi consolidado em 4 arquivos principais para facilitar a integração em um novo projeto Next.js.

## Arquivos Entregues:
1. `menu-core.ts`: Contém os tipos, serviços de dados e lógica de processamento de CSV.
2. `menu-components.tsx`: Contém o Contexto do Carrinho e componentes de UI (Card de Produto, Carrinho Lateral).
3. `menu-client-page.tsx`: Componente principal do lado do cliente que gerencia a exibição e busca.
4. `page.tsx`: Arquivo de entrada do Next.js (App Router) que busca os dados no servidor.

## Como usar:
1. Copie estes 4 arquivos para a pasta do seu projeto (ex: `app/cardapio/`).
2. Certifique-se de ter as seguintes dependências instaladas:
   ```bash
   npm install lucide-react clsx tailwind-merge
   ```
3. Configure o Tailwind CSS no seu projeto para aceitar as cores e estilos usados.
4. No arquivo `menu-core.ts`, você pode alterar a variável `SHEET_ID` para o ID da sua planilha do Google Sheets.

## Dependências de Estilo:
O código utiliza classes do Tailwind CSS. Certifique-se de que o Tailwind está configurado corretamente no seu projeto.
