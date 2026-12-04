# Movimentações e categorias no mobile

Contratos consultados no backend `MBF202602004`, branch `homologacao`, commit `8c7f4aa` (também presentes na `main` consultada). Os caminhos abaixo incluem o prefixo `/api`. Todas as operações requerem `Authorization: Bearer <token>`.

| Método | Caminho                   | Uso                                                                                    |
| ------ | ------------------------- | -------------------------------------------------------------------------------------- |
| GET    | `/usuarios/me`            | Nome do usuário autenticado: `{ "id": 1, "nome": "Ana", "email": "ana@example.com" }`. |
| GET    | `/movimentacoes?pagina=0` | Página Spring com `content`, `last` e `totalPages`; a tela lê todas as páginas.        |
| GET    | `/movimentacoes/{id}`     | Carrega movimentação para edição.                                                      |
| POST   | `/movimentacoes`          | Cria movimentação; resposta 201.                                                       |
| PUT    | `/movimentacoes/{id}`     | Atualiza movimentação.                                                                 |
| DELETE | `/movimentacoes/{id}`     | Exclui; resposta 204.                                                                  |
| GET    | `/categorias`             | Lista categorias.                                                                      |
| GET    | `/categorias/{id}`        | Carrega categoria.                                                                     |
| POST   | `/categorias`             | Cria categoria; resposta 201.                                                          |
| PUT    | `/categorias/{id}`        | Atualiza categoria.                                                                    |
| DELETE | `/categorias/{id}`        | Exclui categoria; resposta 204 quando permitido.                                       |

Movimentação para POST/PUT, com valor inteiro em centavos e data local ISO, sem fuso: `{"categoriaId":1,"tagId":null,"tipo":"SAIDA","valor":20000,"descricao":"Lanche","dataMovimentacao":"2026-06-05"}`. A resposta contém esses campos, `id`, `criadoEm` e `atualizadoEm`. Categoria para POST/PUT: `{"nome":"Alimentação","tipo":"SAIDA"}`; resposta: `{"id":1,"nome":"Alimentação","tipo":"SAIDA"}`. Esses exemplos ilustram o contrato, não dados do aplicativo.

O backend pode responder 400 para dados ou vínculos inválidos, 401 para sessão ausente ou expirada, 404 para registro inexistente e outros erros, inclusive falhas de relacionamento ao excluir categorias. A aplicação exibe os erros retornados. Os IDs de usuário são obtidos do JWT pelo backend.

O saldo atual apresentado soma todas as movimentações carregadas, independentemente do mês selecionado; receitas e despesas usam o mês selecionado. Nas categorias, o valor é a soma dos valores absolutos de receitas e despesas da categoria no mês atual; o percentual divide esse valor pela soma dos valores absolutos de todas as movimentações do mês, ou é zero quando o total é zero. Filtros por período, categoria e ID de tag são locais sobre todas as páginas; a API não oferece listagem de tags e seus nomes não podem ser obtidos dessa forma.

O contrato de movimentação não contém vínculo de recorrência. Embora existam endpoints de recorrência separados, criar uma recorrência não associa uma movimentação existente a ela; por isso o formulário não simula repetição. Para implementá-la com segurança é necessário um contrato de associação e uma forma de consultar essa associação. A API também não oferece agregados por categoria diretamente.

Fluxo: telas Expo Router → React Query → funções em `src/api` → `apiFetch` → backend Spring → persistência do backend. O mobile não acessa o banco diretamente.

## Execução e demonstração

Instale as dependências com `npm ci` e inicie com `npx expo start`. O cliente HTTP compartilhado foi preservado e aponta para `http://localhost:8080/api`, que em um telefone aponta para o próprio telefone. Ele lê `flowwer_token` de `localStorage`, disponível na web, mas não no React Native. A equipe responsável pela autenticação deve definir a origem do token e o armazenamento seguro no celular, a configuração da URL da API e o comportamento de expiração antes da integração real. A autenticação existente é provisória; não coloque tokens no código ou no repositório.

A saudação exibe carregamento e permite tentar novamente em caso de erro. O perfil é reconsultado ao montar e removido do cache quando não há observadores. Como ainda não existe um evento de troca de sessão disponível para estas telas, isso não garante isolamento se a conta mudar enquanto elas estiverem montadas. Ao integrar autenticação, a equipe deve vincular as consultas à identidade da sessão ou limpar os caches de perfil, movimentações e categorias em login, logout e troca de usuário, antes de renderizar dados da nova sessão.

Em ambiente de testes autorizado, com backend e sessão funcionais: crie uma categoria; crie uma movimentação vinculada; consulte, edite e filtre por mês e categoria; confira totais; exclua a movimentação e depois a categoria; reabra o aplicativo e confira a persistência. Teste isolamento com duas contas de teste. Não use dados de produção para esses procedimentos.

Participação nesta tarefa: implementação mobile das telas e chamadas de movimentações e categorias, filtros locais, totais, tratamento de estados e documentação dos contratos utilizados. A gravação de vídeo não foi realizada nesta tarefa.
