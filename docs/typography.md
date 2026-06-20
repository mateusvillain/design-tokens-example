# Tipo: Typography

Representa um estilo tipográfico completo para textos, agrupando diversas propriedades de fonte.

## Estrutura do Token

O tipo (`$type`) deve ser definido como `typography`. O valor (`$value`) deve ser um objeto contendo as propriedades listadas a seguir:

### Propriedades do Objeto `$value`

* **`fontFamily`** (obrigatório): String única de fonte, array de fontes (font stack) ou referência a um token do tipo `fontFamily`.
* **`fontSize`** (obrigatório): Objeto de dimensão ou referência a um token do tipo `dimension` indicando o tamanho da fonte.
* **`fontWeight`** (obrigatório): Peso numérico (`[1 - 1000]`), string de alias ou referência a um token do tipo `fontWeight`.
* **`letterSpacing`** (obrigatório): Objeto de dimensão (unidades `"px"` ou `"rem"`) ou referência a um token do tipo `dimension`. *Nota: A especificação DTCG não permite a unidade "em"*.
* **`lineHeight`** (obrigatório): Um número puro que atua como multiplicador do `fontSize` (ex: `1.2`), ou uma referência a um token do tipo `number`.

---

## Exemplo em JSON

```json
{
  "typography-h1": {
    "$type": "typography",
    "$value": {
      "fontFamily": "{font-family.sans}",
      "fontWeight": "{font-weight.bold}",
      "fontSize": {
        "value": 32,
        "unit": "px"
      },
      "lineHeight": 1.25,
      "letterSpacing": {
        "value": -0.64,
        "unit": "px"
      }
    },
    "$description": "Estilo para títulos de primeiro nível"
  }
}
```
