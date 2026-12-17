# amazon-flows

[![Playwright Tests](https://github.com/begnp/amazon-flows/actions/workflows/playwright.yml/badge.svg)](https://github.com/begnp/amazon-flows/actions/workflows/playwright.yml)

Automação de 6 fluxos de teste end-to-end no site da Amazon Brasil, escrita com Playwright e TypeScript.

## Sobre o projeto

O **amazon-flows** é um projeto de estudo sobre automação de testes com Playwright e TypeScript. Ele automatiza fluxos reais de navegação em [amazon.com.br](https://www.amazon.com.br), como pesquisa de produtos e uso do carrinho de compras, aplicando boas práticas como Page Object Model e separação da massa de dados.

## Tecnologias

- [Playwright Test](https://playwright.dev/): framework de testes end-to-end
- [TypeScript](https://www.typescriptlang.org/): tipagem estática nos testes e nos Page Objects
- [Node.js](https://nodejs.org/): ambiente de execução
- [GitHub Actions](https://github.com/features/actions): integração contínua
- Chromium: único navegador ativo na configuração (Firefox, WebKit e emulação mobile estão comentados em `playwright.config.ts`)

## Dependências

Todas são dependências de desenvolvimento:

| Pacote             | Versão    | Uso                                    |
| ------------------ | --------- | -------------------------------------- |
| `@playwright/test` | `^1.66.0` | Framework de testes e runner           |
| `@types/node`      | `^26.6.12`| Tipagens do Node.js                    |

Requisito de ambiente: **Node.js LTS** (versão usada no CI) e npm.

## Cenários de teste

| #   | Arquivo                | Cenário                                                                      | O que valida                                                                          |
| --- | ---------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 1   | `tests/cart.spec.ts`   | Adiciona 2 livros em oferta ao carrinho e verifica ao final                  | Cada livro adicionado aparece no carrinho                                             |
| 2   | `tests/cart.spec.ts`   | Adiciona até 9 unidades do mesmo produto e confere a quantidade              | A quantidade exibida no carrinho é 9                                                  |
| 3   | `tests/cart.spec.ts`   | Alerta de produto com quantidade limitada para compra                        | Mensagem de erro ao tentar adicionar o item de novo; o carrinho mantém 1 unidade      |
| 4   | `tests/cart.spec.ts`   | Verifica o cálculo do valor total                                            | O subtotal do carrinho corresponde à soma dos preços dos produtos adicionados         |
| 5   | `tests/search.spec.ts` | Utiliza a barra de pesquisa para encontrar produtos e verifica os resultados | O nome do produto pesquisado aparece na lista de resultados                           |
| 6   | `tests/search.spec.ts` | Verifica o uso da pesquisa mais recente para encontrar um produto            | Ao escolher a primeira sugestão do autocomplete, o produto aparece nos resultados     |

## Padrões de projeto e boas práticas

- **Page Object Model (POM):** a interação com a página fica em classes dedicadas (`SearchPage` e `ProductsPage`), e os testes só chamam métodos de alto nível.
- **Massa de dados externa:** os produtos ficam em `tests/fixtures/products.json`, tipados pela interface `ProductModel`, o que separa os dados da lógica.
- **Setup compartilhado:** o `test.beforeEach` instancia o Page Object antes de cada teste.
- **Configuração centralizada:** a `baseURL` (`https://www.amazon.com.br`) e o timeout (90 s) ficam em `playwright.config.ts`.
- **Ajustes para CI:** 2 retries, 1 worker e `forbidOnly` quando a variável `CI` está definida. O trace é coletado na primeira repetição de um teste que falhou.

## Estrutura de pastas

```
amazon-flows/
├── .github/
│   └── workflows/
│       └── playwright.yml      # Pipeline de CI no GitHub Actions
├── tests/
│   ├── cart.spec.ts            # Testes do carrinho (4)
│   ├── search.spec.ts          # Testes de pesquisa (2)
│   ├── fixtures/
│   │   ├── product.model.ts    # Interface ProductModel
│   │   └── products.json       # Massa de dados (produtos)
│   └── support/
│       ├── helpers.ts          # Funções auxiliares (ainda vazio)
│       └── pages/
│           ├── cart/index.ts   # Page Object do carrinho (ProductsPage)
│           └── search/index.ts # Page Object da pesquisa (SearchPage)
├── playwright.config.ts        # Configuração do Playwright
├── package.json
└── README.md
```

As pastas `playwright-report/` e `test-results/` são geradas na execução e estão no `.gitignore`.

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS) e npm
- Git

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/begnp/amazon-flows.git
cd amazon-flows

# 2. Instale as dependências
npm ci

# 3. Instale os navegadores do Playwright
npx playwright install
```

> No Linux, use `npx playwright install --with-deps` para instalar também as dependências do sistema.

### Executando os testes

O projeto ainda não tem scripts npm, então os comandos usam `npx`:

```bash
# Todos os testes (headless)
npx playwright test

# Com o navegador visível
npx playwright test --headed

# Em modo UI (interativo)
npx playwright test --ui

# Apenas um arquivo
npx playwright test tests/search.spec.ts

# Apenas um teste, pelo título
npx playwright test -g "calculo do valor total"
```

### Visualizando o relatório

```bash
npx playwright show-report
```

## CI/CD

O workflow `.github/workflows/playwright.yml` (**Playwright Tests**) é executado:

- a cada `push` e `pull request` nas branches `main` e `master`;
- manualmente, pela aba **Actions** (`workflow_dispatch`).

Passos do pipeline: checkout, Node.js LTS, `npm ci`, instalação dos navegadores com `npx playwright install --with-deps`, execução com `npx playwright test` e envio do relatório HTML como artefato (`playwright-report`, retido por 30 dias). Para ver o relatório, abra a execução em **Actions** e baixe o artefato no fim da página.

## Limitações conhecidas

- **Dependência de dados reais:** os testes usam produtos reais da Amazon (`products.json`). Preço, estoque ou links podem mudar e quebrar os testes.
- **Seletores frágeis:** alguns seletores dependem do HTML da Amazon, como `data-a-selector="inner-value"` e `id*="sc-subtotal-amount"`, e podem mudar sem aviso.
- **Bloqueios anti-bot:** a Amazon pode exibir CAPTCHA ou bloquear execuções automatizadas, principalmente em IPs de CI.
- **Cálculo do total:** o teste converte a soma em texto e troca `.` por `,`. Isso pode falhar com milhares ou com problemas de arredondamento de ponto flutuante.
- **Estado no Page Object:** o total acumulado fica dentro do Page Object (`ProductsPage`), e uma nova instância é criada a cada teste.

## Próximos passos

- Implementar o teste comentado "retira itens do carrinho e salva para mais tarde".
- Ativar Firefox, WebKit e viewports mobile em `playwright.config.ts`.
- Centralizar os seletores em constantes e usar variáveis de ambiente (`.env`) para a configuração.
- Usar ou remover o arquivo `tests/support/helpers.ts`, que está vazio.
- Renomear `ProductsPage` para `CartPage`, para refletir a pasta `pages/cart`.
- Adicionar scripts ao `package.json` (por exemplo, `npm test`).

## Licença

Distribuído sob a licença [MIT](LICENSE).
