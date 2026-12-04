<img width="1366" height="436" alt="image" src="https://github.com/user-attachments/assets/73826f6c-61de-40ae-b4f9-a1551ea48fed" />

# **1. Introdução**

A proposta é desenvolver uma plataforma mobile de organização financeira pessoal que permita aos usuários controlar suas receitas, despesas, contas e metas financeiras em um único lugar. O sistema deve apresentar as informações de maneira clara e intuitiva, ajudando o usuário a entender sua situação financeira e a planejar melhor o uso do dinheiro.

# **2.Objetivo do Sistema**

Criar uma plataforma mobile para que os usuários possam registrar movimentações financeiras, acompanhar seus gastos, organizar seus orçamentos mensais e estabelecer metas de economia.

# **3. Público-alvo**

- Pessoas que desejam organizar suas finanças pessoais.
- Estudantes que precisam administrar uma renda limitada.
- Pessoas que desejam economizar para alcançar objetivos específicos.

# **4. Requisitos Funcionais (RF)**

| ID | Requisito | Descrição |
| --- | --- | --- |
| RF01 | Cadastro de usuários | Permitir que novos usuários criem uma conta informando nome, e-mail e senha |
| RF02 | Registro de receitas e despesas | Permitir cadastrar entradas e saídas de dinheiro, informando valor, data, categoria e descrição |
| RF03 | Categorias de gastos | Permitir classificar despesas em categorias como alimentação, transporte, moradia, lazer, educação e saúde |
| RF04 | Dashboard | Apresentar despesas, distribuição de gastos por categoria |
| RF05 | Metas financeiras | Permitir criar objetivos financeiros, definindo valor desejado, prazo e acompanhamento do progresso |
| RF06 | Edição e exclusão de registros | Permitir consultar, editar e excluir receitas, despesas, categorias e metas cadastradas |

# **5. Requisitos Não Funcionais (RNF)**

| Código | Classificação | Requisito |
| --- | --- | --- |
| RNF01 | Segurança | Apenas usuários autenticados podem acessar as matérias e tarefas; |
| RNF02 | Desempenho | A criação/edição de matérias e tarefas devem demorar no máximo 1 segundo; |
| RNF03 | Disponibilidade | O sistema deve estar disponível a maior parte do tempo; |
| RNF04 | Escalabilidade | O sistema deve suportar o aumento no número de matérias e tarefas, além do número de usuários; |
| RNF05 | Manutenibilidade | O sistema deve permirtir alterações sem mudanças em todas as partes; |
| RNF06 | Usabilidade | O usuário deve conseguir, facilmente, criar, editar e excluir matérias e tarefas em poucos passos. |

# **6. Instruções para execução**

## 6.1 Pré-requisitos

- [Node.js](https://nodejs.org/) 20 ou superior (inclui o `npm`)
- [Git](https://git-scm.com/)
- Para rodar no celular: app **Expo Go** (Android/iOS) ou um *development build*
- Para rodar em emulador (opcional):
  - Android: [Android Studio](https://developer.android.com/studio) com um AVD criado
  - iOS: Xcode (somente macOS)

## 6.2 Instalar as dependências

```bash
git clone <url-do-repositorio>
cd flowwer-mobile
npm ci
```

> Use `npm install` se não quiser respeitar o `package-lock.json`.

## 6.3 Configurar a URL da API

O app lê a URL do back-end da variável `EXPO_PUBLIC_API_URL`. Crie um arquivo `.env` na raiz do projeto:

```env
EXPO_PUBLIC_API_URL=https://mbf202602004-flowwer.onrender.com/api
```

Para usar um back-end local, aponte para o IP da sua máquina na rede (não use `localhost` no celular, pois ele aponta para o próprio aparelho):

```env
EXPO_PUBLIC_API_URL=http://192.168.0.10:8080/api
```

Depois de alterar o `.env`, reinicie o servidor com `npx expo start -c`.

> A API hospedada no Render pode demorar alguns segundos na primeira requisição (o servidor "dorme" quando fica sem uso).

## 6.4 Iniciar o projeto

```bash
npm start
```

Isso abre o servidor de desenvolvimento do Expo. Em seguida:

| Onde rodar | Como |
| --- | --- |
| Celular (Expo Go) | Escaneie o QR Code exibido no terminal (celular e computador na mesma rede Wi-Fi) |
| Emulador Android | Pressione `a` no terminal |
| Simulador iOS | Pressione `i` no terminal (somente macOS) |
| Navegador | Pressione `w` ou rode `npm run web` |

Para rodar como build nativo (caso algum módulo não funcione no Expo Go):

```bash
npm run android   # expo run:android
npm run ios       # expo run:ios (somente macOS)
```

## 6.5 Usar o app

1. Acesse a tela de **Cadastro** e crie uma conta (nome, e-mail e senha).
2. Faça **Login**. O token de sessão é guardado de forma segura com `expo-secure-store`.
3. Navegue pela barra inferior: **Início (Dashboard)**, **Movimentações**, **Categorias** e **Metas**.

## 6.6 Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm start` | Inicia o servidor de desenvolvimento do Expo |
| `npm run android` | Compila e roda no Android |
| `npm run ios` | Compila e roda no iOS |
| `npm run web` | Roda a versão web |
| `npm run lint` | Executa o lint (`expo lint`) |
| `npx tsc --noEmit` | Verifica os tipos do TypeScript |

## 6.7 Estrutura do projeto

```
src/
├── app/          # Rotas (Expo Router): (auth), (domain)/goals, transactions, categories
├── api/          # Chamadas HTTP ao back-end (fetch.ts, goals.api.ts, ...)
├── components/   # Componentes de UI, formulários e dashboard
├── hooks/        # Hooks do React Query (useMetas, useDashboard, ...)
└── utils/        # Dinheiro, datas, formatação e helpers
tests/            # Testes automatizados
docs/             # Documentação dos contratos da API
```

## 6.8 Solução de problemas

- **O app não conecta na API:** confira o `EXPO_PUBLIC_API_URL` no `.env` e reinicie com `npx expo start -c`. Em back-end local, use o IP da máquina e mantenha celular e PC na mesma rede.
- **QR Code não abre no celular:** tente `npx expo start --tunnel`.
- **Erros estranhos de cache ou Metro:** rode `npx expo start -c`.
- **Dependências incompatíveis:** rode `npx expo install --fix` e `npx expo-doctor`.
- **Primeira requisição lenta ou com erro:** a API no Render pode estar "acordando"; aguarde e tente novamente.

# **7. Tecnologias**

**Frameworks:**

- Mobile: React Native com expo
- Back-End: Spring Boot

**Controladores de versão**: Git e Github

**APIs:** (apenas a nossa)

**Ferramentas de design**: Canva

**Ferramentas de estilização**: NativeWind (Tailwind CSS)

# **8. Participação e Contribuintes:**
| Integrante / Setor | Lígia Andreza - @ligiandrz | Bernardo James - @salsapunk | João Pedro da Silva - @jpedrooss | Luiz Carlos - @lucarl07 | Maria Eduarda - @madubr |
|---|---|---|---|---|---|
| **Web** | • UI/UX design;<br>• Páginas:<br>◦ Home (Landing Page)<br>◦ Login<br>◦ Cadastro <br>◦ Documentação geral<br>| Páginas:<br>• Início (Dashboard)<br>• Metas | Chamadas de API | • Config. do router<br>• Testes automatizados<br>• Suporte geral | Páginas:<br>• Categorias<br>• Movimentações |
| **Mobile** | • Relatório final/Documentação<br>• (+ mesmo da web) | • Diagrama UML<br>• (+ mesmo da web) | • (mesmo da web) | • (mesmo da web)<br>• (- testes) | • (mesmo da web) |
| **Back-end** | • Metas  • AporteMetas | • Swagger (Docs.) • Usuários • Recorrências | • Categorias | Movimentações | Banco de dados |
