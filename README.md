# Design Tokens Example

Este projeto é um exemplo prático de **Design Tokens** usando o [Style Dictionary](https://styledictionary.com/). Ele foi pensado para fins didáticos: mesmo que você nunca tenha usado Node.js, npm ou Git, este guia vai te ajudar a instalar tudo que é necessário e rodar o projeto do zero.

## O que são Design Tokens?

Design Tokens são a forma de guardar as decisões visuais de um produto — cores, espaçamentos, tamanhos de fonte, bordas, etc. — em um único lugar, como **dados** (arquivos `.json`), em vez de espalhar valores soltos (como `#2563eb` ou `16px`) por todo o código e pelo design.

Em vez de um desenvolvedor escrever `color: #2563eb;` e um designer usar a mesma cor em um arquivo do Figma com outro nome, ambos passam a usar o mesmo **token**: `color.primary`. Se a cor da marca mudar um dia, ela é atualizada em um único arquivo e se propaga para todas as plataformas (web, iOS, Android, etc.).

### Tipos (sintaxe usada aqui)

Este projeto usa a sintaxe oficial do **W3C Design Tokens Community Group (DTCG)**, que define cada token com três chaves:

```json
{
  "color": {
    "primary": {
      "$value": "#2563eb",
      "$type": "color",
      "$description": "Cor principal da marca. Usada em botões primários, links e elementos de destaque."
    }
  }
}
```

- **`$value`** — o valor do token (a cor, o número, o texto, etc.).
- **`$type`** — o tipo do token (`color`, `dimension`, `fontWeight`, `number`...). Isso diz ao Style Dictionary como converter o valor para cada plataforma.
- **`$description`** — uma explicação em texto livre sobre quando e onde usar aquele token. Não é processada, é só documentação para humanos.

Tokens também podem **referenciar outros tokens** (chamamos isso de *alias*), usando `{caminho.do.token}`:

```json
"primary": {
  "$value": "{color.base.blue.500}"
}
```

Isso cria uma camada de **tokens semânticos** (`color.primary`, `color.error`) que apontam para uma camada de **tokens base** (`color.base.blue.500`). É uma boa prática: você usa `color.primary` no código, e por trás dele pode trocar a paleta inteira sem precisar caçar cada cor usada.

### Onde estão os tokens deste projeto

A pasta [`tokens/`](./tokens) contém os tokens de origem, organizados por categoria:

| Arquivo | O que define |
| --- | --- |
| `tokens/color.json` | Paleta de cores base e cores semânticas (`primary`, `success`, `error`...) |
| `tokens/spacing.json` | Escala de espaçamento (margens, paddings, gaps) |
| `tokens/radius.json` | Escala de arredondamento de bordas |
| `tokens/typography.json` | Fontes, pesos, tamanhos e alturas de linha |

A pasta [`example/`](./example) e [`docs/`](./docs) contêm exemplos e documentação de referência da especificação DTCG para os demais tipos de token (`border`, `shadow`, `gradient`, `duration`, etc.), úteis para quem quiser estudar a especificação mais a fundo.

### O que o Style Dictionary faz com isso

O [Style Dictionary](https://styledictionary.com/) é a ferramenta que **lê** os arquivos em `tokens/` e **gera** o código final para cada plataforma. A configuração está em [`style-dictionary.config.js`](./style-dictionary.config.js) e, hoje, gera saída em 4 formatos dentro da pasta `build/` (essa pasta não fica versionada no Git — ela é recriada sempre que você roda o build):

- `build/css/tokens.css` — variáveis CSS (`:root { --color-primary: ... }`)
- `build/scss/_tokens.scss` — variáveis SCSS (`$color-primary: ...`)
- `build/js/tokens.js` — um objeto JavaScript exportável
- `build/flutter/tokens.dart` — uma classe Dart para projetos Flutter

Ou seja: você edita os tokens **uma vez** em JSON, e o Style Dictionary cuida de "traduzir" para a linguagem de cada plataforma.

## Pré-requisitos: instalando as ferramentas

Para rodar este projeto você precisa de duas ferramentas no seu computador: **Git** (para baixar/clonar o projeto) e **Node.js** (que vem com o **npm**, usado para instalar e rodar o Style Dictionary).

Se você já tem as duas instaladas, pode pular direto para [Como rodar o projeto](#como-rodar-o-projeto).

### 1. Instalar o Git

O Git é o programa que permite "baixar" (clonar) este repositório e salvar seu histórico de alterações.

**macOS**
1. Abra o app **Terminal** (pesquise por "Terminal" no Spotlight, `Cmd + Espaço`).
2. Digite `git --version` e aperte Enter.
   - Se aparecer um número de versão, o Git já está instalado — pode seguir para o próximo passo.
   - Se aparecer uma janela pedindo para instalar as "Command Line Tools", clique em **Instalar** e aguarde.

**Windows**
1. Acesse [git-scm.com/downloads](https://git-scm.com/downloads) e baixe o instalador para Windows.
2. Execute o instalador e clique em "Next" em todas as etapas (as opções padrão funcionam bem).
3. Depois de instalado, abra o programa **Git Bash** (foi instalado junto) para usar os comandos deste guia.

**Linux (Ubuntu/Debian)**
```bash
sudo apt update
sudo apt install git
```

Para confirmar que funcionou, em qualquer sistema, rode:
```bash
git --version
```

### 2. Instalar o Node.js (e o npm)

O Node.js é o que executa JavaScript fora do navegador, e o **npm** (Node Package Manager) vem incluído nele — é o programa que baixa e gerencia as bibliotecas que o projeto usa (como o próprio Style Dictionary).

1. Acesse [nodejs.org](https://nodejs.org/) e baixe a versão **LTS** (a recomendada, mais estável — evite a "Current").
2. Execute o instalador baixado e siga os passos com as opções padrão (Next, Next, Install).
3. Reinicie o Terminal (ou Git Bash, no Windows) depois de instalar.
4. Confirme que funcionou rodando:
   ```bash
   node --version
   npm --version
   ```
   Ambos devem mostrar um número de versão (ex.: `v20.11.0` e `10.2.4`).

> Dica: se você for trabalhar com vários projetos Node no futuro, vale aprender sobre o [nvm](https://github.com/nvm-sh/nvm) (Node Version Manager), que permite alternar entre versões do Node facilmente. Não é necessário para este projeto.

## Como rodar o projeto

Com Git e Node.js instalados, siga os passos abaixo no Terminal (macOS/Linux) ou Git Bash (Windows).

### 1. Clonar o repositório

```bash
git clone https://github.com/mateusvillain/design-tokens-example.git
cd design-tokens-example
```

### 2. Instalar as dependências do projeto

Este comando lê o arquivo `package.json` e baixa todas as bibliotecas necessárias (incluindo o Style Dictionary) para a pasta `node_modules/`:

```bash
npm install
```

### 3. Gerar os arquivos a partir dos tokens

```bash
npm run tokens:build
```

Se tudo der certo, você verá uma mensagem do Style Dictionary listando os arquivos gerados, e uma nova pasta `build/` vai aparecer no projeto com os arquivos `tokens.css`, `_tokens.scss`, `tokens.js` e `tokens.dart`.

Abra qualquer um desses arquivos em um editor de texto para ver o resultado — por exemplo, `build/css/tokens.css` vai conter algo como:

```css
:root {
  --color-primary: var(--color-base-blue-500);
  --color-base-blue-500: #2563eb;
}
```

### 4. Limpar os arquivos gerados (opcional)

Caso queira remover a pasta `build/` e gerar tudo de novo do zero:

```bash
npm run tokens:clean
```

## Experimente

Um bom exercício para fixar o conceito: abra `tokens/color.json`, altere o valor de `color.base.blue.500` para outra cor (por exemplo `"#ff0000"`), rode `npm run tokens:build` novamente e veja como o valor muda automaticamente em `build/css/tokens.css`, `build/scss/_tokens.scss`, `build/js/tokens.js` **e** `build/flutter/tokens.dart` — tudo a partir de uma única alteração.

## Estrutura do projeto

```
.
├── tokens/                     # Tokens de origem deste projeto (a "fonte da verdade")
│   ├── color.json
│   ├── spacing.json
│   ├── radius.json
│   └── typography.json
├── example/                    # Exemplos de referência da especificação DTCG
├── docs/                       # Documentação de referência sobre cada tipo de token
├── style-dictionary.config.js  # Configuração de entrada/saída do Style Dictionary
├── package.json                # Scripts e dependências do projeto
└── build/                      # Saída gerada (não versionada — criada pelo build)
```

## Saiba mais

- [Documentação oficial do Style Dictionary](https://styledictionary.com/)
- [Especificação do W3C Design Tokens Community Group (DTCG)](https://www.designtokens.org/)

## Licença

Este repositório tem fins exclusivamente didáticos (material de aula) e está sob a licença [MIT](./LICENSE).
