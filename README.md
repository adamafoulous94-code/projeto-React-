# MealBudget

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Estado](https://img.shields.io/badge/Estado-Em_desenvolvimento-orange?style=for-the-badge)

## Sobre o projeto

O **MealBudget** é uma aplicação móvel que ajuda os utilizadores a planear refeições semanais, organizar listas de compras e controlar o orçamento alimentar.

O objetivo é simplificar a organização das refeições, reduzir o desperdício alimentar e facilitar a gestão das despesas com alimentação.

Projeto académico desenvolvido no âmbito do CTeSP em Tecnologias e Programação de Sistemas de Informação, no Instituto Politécnico de Setúbal (IPS).

## Interface da aplicação

<p align="center">
  <img src="MealBudgetApp/design/home-preview.png" alt="Ecrã inicial do MealBudget" width="300" />
</p>

Consulta o [design no Figma](https://www.figma.com/design/WUnCDnAidPCJ89oPbM9jNP/Untitled?node-id=0-1).

## Funcionalidades

- Planeamento semanal de almoços e jantares.
- Consulta de receitas e respetivos ingredientes.
- Definição do orçamento e do número de pessoas.
- Cálculo dos custos e das quantidades necessárias para as compras.
- Aviso quando o custo estimado ultrapassa o orçamento.
- Lista de compras interativa.
- Leitura de códigos de barras e associação local a ingredientes.
- Armazenamento local de dados e preferências.
- Suporte para português e inglês.
- Interface adaptável a diferentes tamanhos de ecrã.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
| --- | --- |
| React Native | Desenvolvimento da aplicação móvel |
| Expo (SDK 58) | Ambiente de desenvolvimento |
| TypeScript | Linguagem de programação |
| Expo Router | Navegação entre ecrãs |
| Expo Camera | Leitura de códigos de barras |
| AsyncStorage | Armazenamento local |
| Figma | Design e prototipagem |
| Git e GitHub | Controlo de versões e colaboração |

## Instalação e execução

**Pré-requisitos:** Git, Node.js 24 LTS (24.3 ou superior) e npm.

Depois de clonar o repositório, executar:

```bash
cd MealBudgetApp
npm ci
npm start
```

Ler o código QR com uma versão do Expo Go compatível com o SDK 58 ou utilizar uma development build.

Para executar a versão web:

```bash
npm run web
```

## Estrutura do projeto

```text
MealBudgetApp/
├── assets/           # Imagens e recursos
├── design/           # Mockups e capturas de ecrã
├── src/
│   ├── app/          # Ecrãs e navegação (Expo Router)
│   ├── components/   # Componentes reutilizáveis
│   ├── data/         # Receitas e catálogo de exemplo
│   ├── domain/       # Cálculos do plano, calendário e códigos de barras
│   ├── i18n/         # Textos em português e inglês
│   ├── state/        # Estado da app e armazenamento local
│   └── theme.ts      # Cores e estilos partilhados
├── tests/            # Testes automatizados
├── app.json          # Configuração do Expo
└── package.json      # Dependências e scripts
```

## Testes e qualidade do código

A partir da pasta `MealBudgetApp`:

```bash
npm run typecheck
npm run lint
npm test
npm run format   # formata o código com o Prettier
```

Os testes abrangem o cálculo de custos, quantidades e embalagens, a validação do orçamento e dos dados guardados e o calendário. A leitura física de códigos de barras deve ser testada num dispositivo Android ou iOS.

## Estado do desenvolvimento

- [x] Ecrã inicial e navegação
- [x] Planeamento semanal demonstrativo
- [x] Lista de compras e gestão do orçamento
- [x] Armazenamento local e suporte multilingue
- [x] Fluxo de leitura e associação de códigos de barras
- [ ] Validação da câmara em dispositivos físicos
- [ ] Login e registo de utilizadores
- [ ] Preferências e restrições alimentares
- [ ] Integração com API de receitas
- [ ] Geração automática de planos de refeições
- [ ] Comparação de preços entre supermercados

> **Nota:** Atualmente, as receitas e os preços são demonstrativos. O catálogo de preços é datado de 10/12/2026 e não está ligado a supermercados. O orçamento não gera automaticamente novas receitas e a leitura de códigos não identifica produtos através de uma API externa. As receitas ainda não incluem validação de alergénios.

## Equipa de desenvolvimento

| Membro |
| --- |
| Nicolas Mariano |
| Henrique Milheiro |
| Adam Afoulous |
| Guilherme Herdy |

## Referências e licenças

- [React Native](https://reactnative.dev/)
- [Expo](https://docs.expo.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [AsyncStorage](https://github.com/react-native-async-storage/async-storage)
- Fotografias ilustrativas: [Unsplash](https://unsplash.com/license) — [frango](https://images.unsplash.com/photo-1532550907401-a500c9a57435), [massa](https://images.unsplash.com/photo-1473093295043-cdd812d0e601), [legumes](https://images.unsplash.com/photo-1512621776951-a57141f2eefd) e [sopa](https://images.unsplash.com/photo-1547592166-23ac45744acd).

As versões exatas das dependências encontram-se no ficheiro `package-lock.json`. Aplicam-se as licenças próprias de cada biblioteca e recurso utilizado.

---

<p align="center">MealBudget — Instituto Politécnico de Setúbal · 2026/2027</p>