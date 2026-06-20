# Tipo: Font Family

Representa o nome de uma fonte ou um conjunto de fontes alternativas (fallback stack).

## Estrutura do Token

O tipo (`$type`) deve ser definido como `fontFamily`. O valor (`$value`) pode ser:
* Uma **string única** representando o nome de uma única família de fontes.
* Um **array de strings** representando uma pilha de fontes ordenadas da mais preferida para a menos preferida.

---

## Exemplo em JSON

```json
{
  "font-body": {
    "$type": "fontFamily",
    "$value": [
      "Inter",
      "system-ui",
      "-apple-system",
      "sans-serif"
    ],
    "$description": "Pilha padrão de fontes sem serifa para textos de corpo"
  }
}
```
