# MealBudget

Aplicação móvel em React Native, Expo SDK 58 e TypeScript para planear refeições e estimar a compra semanal. Esta primeira implementação segue a referência visual enviada pela equipa: fundo claro, castanho, verde suave, fotografias e navegação inferior.

## Executar

Usar Node.js **24 LTS (24.3 ou superior)** e npm. O ambiente onde esta versão foi preparada tinha Node 25.9.0; essa versão está fora dos intervalos suportados pelo Expo 58/React Native 0.88 e produz avisos de compatibilidade. Não é necessário alterar o SDK do projeto.

```powershell
cd MealBudgetApp
npm ci
npm start
```

Abrir no dispositivo com uma versão do Expo Go compatível com SDK 58 ou usar uma development build. A câmara deve ser validada num dispositivo Android/iOS real. Para pré-visualização web:

```powershell
npm run web
```

## O que já funciona

- Ecrã inicial com semana atual, seleção de dias, almoço/jantar e orçamento.
- Navegação entre início, compras, definições, edição do plano, receita e leitura de produtos.
- Alteração do orçamento, de 1 a 12 pessoas e de uma ou duas refeições por dia, com validação.
- Ajuste das quantidades e agregação dos ingredientes da semana antes de arredondar para embalagens completas.
- Aviso quando o custo da compra excede o orçamento.
- Lista de compras com produtos assinaláveis e total dos produtos no cesto.
- Português e inglês em todos os ecrãs implementados.
- Persistência local do plano, idioma, produtos assinalados e associações entre códigos de barras e ingredientes.
- Fotografias incluídas nos assets, para não depender de rede durante a utilização.
- Layout com scroll, áreas seguras e adaptação a diferentes larguras/orientações.

O plano contém quatro receitas demonstrativas numa semana fixa. O orçamento **não gera novas receitas** nesta versão; só altera o limite com que a compra é comparada. O custo de uma receita considera apenas as quantidades utilizadas; o total da semana considera a compra das embalagens completas. Não há desconto de ingredientes da despensa.

Os preços são um catálogo de exemplo datado de **10/12/2026**, sem ligação a supermercados. O plano inicial para duas pessoas e duas refeições por dia custa **72,40 €** nesse catálogo. Fotografias e receitas são ilustrativas e não constituem validação de alergias.

## Câmara: uma utilização útil de hardware

1. Abrir **Compras → Ler código de barras**.
2. No Android/iOS, pedir acesso à câmara através do botão e apontar para um código de barras. Sem permissão ou com falha da câmara, usar a entrada manual.
3. Na primeira leitura de um código desconhecido, escolher a que produto da lista corresponde. A associação fica guardada neste dispositivo e o produto é assinalado.
4. Numa leitura seguinte, esse código assinala diretamente o produto associado.

Não existe reconhecimento automático de produtos por API nesta fase. O fluxo associa um código a um **ingrediente**, não valida a marca, a quantidade comprada, o preço nem os alergénios. A associação e a lista continuam editáveis através de novas leituras e da seleção manual.

A câmara é desmontada quando há um resultado e suspensa quando a app deixa de estar ativa. Não são guardadas fotografias e a app não pede microfone. A versão web permite testar o fluxo por entrada manual; a leitura pela câmara é disponibilizada apenas no Android/iOS.

## Design e Figma

Ficheiro indicado pela equipa: [MealBudget no Figma](https://www.figma.com/design/WUnCDnAidPCJ89oPbM9jNP/Untitled?node-id=0-1). O ficheiro remoto não foi alterado: a integração não estava ligada nesta sessão e o link não permitiu leitura pela ferramenta web.

Existe uma alternativa editável em [mealbudget-home.svg](MealBudgetApp/design/mealbudget-home.svg), com texto, formas, grupos identificados e fotografias incorporadas. Arrastar o SVG para o canvas do Figma ou usar **Place image** permite trabalhar a referência no ficheiro da equipa. É um mockup estático, não um protótipo com navegação. A captura real da aplicação está em [home-preview.png](MealBudgetApp/design/home-preview.png).

Para voltar a gerar o SVG:

```powershell
cd MealBudgetApp
node scripts/export-design.cjs
```

O mockup tem 390 × 844 px. As datas do mockup são fixas; as datas na aplicação são calculadas no dispositivo.

| Elemento | Decisão |
| --- | --- |
| Fundo | `#F7F8F2` |
| Texto principal | `#171A14` |
| Destaque castanho | `#432D03` |
| Verde suave | `#E8EFE3` |
| Barra de orçamento | `#D5E8AA` |
| Tipografia | Fonte do sistema na app; Arial no SVG editável |
| Navegação | Início, Compras e Definições |
| Interação | Botões com feedback, seleção de dias, receitas e edição do plano |

## Organização do código

```text
MealBudgetApp/
  src/app/                  Ecrãs e navegação com Expo Router
    (tabs)/                 Início, compras e definições
    recipe/[id].tsx         Detalhes de uma receita
    plan.tsx                Edição do plano
    scan.tsx                Câmara e entrada manual de códigos
  src/components/           Estilos, componentes partilhados e orçamento
  src/data/catalogue.ts     Receitas e catálogo demonstrativos
  src/domain/plan.ts        Quantidades, embalagens, custos e validação
  src/state/                Estado partilhado e AsyncStorage
  assets/food/              Fotografias locais
  tests/                    Testes da lógica de negócio
  design/                   Mockup para Figma e captura do ecrã inicial
```

O ponto de entrada `index.ts` carrega o Expo Router; o layout principal está em `src/app/_layout.tsx`. `App.tsx` mantém apenas uma reexportação de compatibilidade. Não existem pastas nativas `android/` ou `ios/`, pelo que a versão do Gradle não se aplica a esta entrega. A configuração da câmara está em `app.json`; alterações às permissões numa development build exigem uma nova build.

## Validação

```powershell
cd MealBudgetApp
npm run typecheck
npm run lint
npm test
```

Os oito testes verificam o total de referência, ingredientes repetidos, embalagens parcialmente utilizadas, ajuste de pessoas, plano só de almoços, arredondamento dos custos das porções, dados inválidos e mudança de ano no calendário.

O browser serve para validar o fluxo web e o layout; não substitui os testes de permissões e leitura física de códigos num telemóvel.

Nesta sessão passaram TypeScript, ESLint e os oito testes. Os fluxos de orçamento, receitas, compras, persistência, idioma e associação/reconhecimento de códigos introduzidos manualmente foram verificados no Chrome, assim como os layouts de 320 × 740, 390 × 844, 844 × 390 e 1024 × 768. A exportação JavaScript/Hermes para Android também passou; isto não é uma build APK nem um teste físico da câmara.

## Leitura do enunciado e do relatório

O relatório é uma boa **proposta de implementação**: define o problema, os requisitos, os riscos dos preços portugueses e a diferença entre custo consumido e custo de compra. A proteção das restrições de alergia e a indicação da fonte/data dos preços são decisões que devem ser mantidas na versão final.

Antes da entrega é necessário:

1. Atualizar a secção 3.3: atualmente afirma que não haverá sensores na versão inicial. A implementação agora prevê a câmara para ler códigos de barras e a associação local a ingredientes. O enunciado apresenta sensores como funcionalidades extra; a equipa optou por incluí-los.
2. Resolver as decisões ainda em aberto: fornecedor da API de receitas, autenticação/base de dados e fonte dos preços. Fazer uma prova pequena de acesso e qualidade dos dados antes de prometer a comparação de supermercados.
3. Distinguir funcionalidades implementadas, demonstrativas e futuras. O nome “Relatório Final” ainda não corresponde ao conteúdo escrito como proposta.
4. Atualizar os mockups com capturas da versão final e confirmar no Word/PDF que o relatório respeita o limite de cinco páginas A4. A extração do texto não confirma a paginação.
5. Incluir manual com capturas, README, vídeo, ZIP e referências/licenças. Criar o repositório privado, adicionar o docente e distribuir commits reais pelos quatro elementos; esta pasta ainda não tinha um repositório Git inicializado.

O enunciado exige pelo menos cinco ecrãs, login e registo, armazenamento local, validação, português/inglês, definições e uma página inicial interativa. A app já tem seis ecrãs distintos, mas **não cumpre ainda todos os requisitos de entrega**.

## Etapas seguintes

1. **Design:** importar/refinar o ecrã no Figma e definir os componentes dos restantes fluxos, incluindo login e preferências.
2. **Contas e preferências:** implementar login/registo reais, validação de email, logout, gostos e restrições alimentares. Não guardar palavras-passe em AsyncStorage.
3. **Receitas e planeamento:** integrar a API escolhida, validar os dados e implementar a geração do plano com orçamento e alergias. Não relaxar restrições alimentares para atingir o orçamento.
4. **Preços:** ligar fontes verificáveis, comparar supermercados e identificar valores ausentes/estimados. Chaves privadas devem ficar no backend.
5. **Entrega e dispositivos:** finalizar identidade/splash nativa, testar Android/iOS e as permissões da câmara, testar falhas de rede e de armazenamento, rever traduções, preparar manual/vídeo e atualizar o relatório.

Não foram implementados nesta etapa: autenticação, perfil alimentar/alergias, API externa, geração automática do plano, comparação de supermercados, backend ou notificações.

## Bibliotecas e licenças

Versões instaladas nesta implementação; as versões exatas e dependências transitivas constam de `MealBudgetApp/package-lock.json`. Todas as bibliotecas diretas abaixo declaram licença MIT; conservar as licenças distribuídas com cada pacote.

| Biblioteca | Versão instalada | Referência |
| --- | --- | --- |
| Expo | 58.1.1 | [Expo](https://github.com/expo/expo) |
| React / React DOM | 19.3.0 | [React](https://github.com/facebook/react) |
| React Native | 0.88.1 | [React Native](https://github.com/facebook/react-native) |
| React Native Web | 0.21.4 | [React Native Web](https://github.com/necolas/react-native-web) |
| Expo Router | 58.0.35 | [Expo Router](https://docs.expo.dev/versions/v58.0.0/sdk/router/) |
| Expo Camera | 58.0.14 | [Camera](https://docs.expo.dev/versions/v58.0.0/sdk/camera/) |
| Expo Constants | 58.0.16 | [Constants](https://docs.expo.dev/versions/v58.0.0/sdk/constants/) |
| Expo Linking | 58.0.17 | [Linking](https://docs.expo.dev/versions/v58.0.0/sdk/linking/) |
| Expo Status Bar | 58.0.6 | [Status Bar](https://docs.expo.dev/versions/v58.0.0/sdk/status-bar/) |
| Expo Vector Icons | 15.1.1 | [Vector Icons](https://github.com/expo/vector-icons) |
| AsyncStorage | 2.2.0 | [AsyncStorage](https://github.com/react-native-async-storage/async-storage) |
| Safe Area Context | 5.11.1 | [Safe Area Context](https://github.com/AppAndFlow/react-native-safe-area-context) |
| React Native Screens | 4.31.0 | [Screens](https://github.com/software-mansion/react-native-screens) |

Ferramentas de desenvolvimento: [TypeScript](https://github.com/microsoft/TypeScript) 6.0.3 (Apache-2.0), [tipos de React](https://github.com/DefinitelyTyped/DefinitelyTyped) 19.3.x (MIT), [ESLint](https://github.com/eslint/eslint) 9.39.5 (MIT) e [eslint-config-expo](https://github.com/expo/expo) 58.0.4 (MIT). Os ícones Ionicons distribuídos por `@expo/vector-icons` usam licença MIT.

Fotografias ilustrativas descarregadas do Unsplash, sujeitas à [licença do Unsplash](https://unsplash.com/license): [frango](https://images.unsplash.com/photo-1532550907401-a500c9a57435), [massa](https://images.unsplash.com/photo-1473093295043-cdd812d0e601), [legumes](https://images.unsplash.com/photo-1512621776951-a57141f2eefd) e [sopa](https://images.unsplash.com/photo-1547592166-23ac45744acd). As fotografias não representam uma execução exata das receitas demonstrativas.
