# Tipo: Shadow

Representa estilos de sombra projetada (drop shadow) ou interna (inner shadow). É um tipo composto ou composto múltiplo.

## Estrutura do Token

O tipo (`$type`) deve ser definido como `shadow`. O valor (`$value`) pode ser:
* Um **único objeto de sombra** com as propriedades abaixo.
* Um **array de objetos de sombra** (ou referências), o que permite a composição de camadas de sombras.

### Propriedades do Objeto de Sombra

* **`color`** (obrigatório): Objeto de cor válido seguindo o formato DTCG, ou referência a um token de cor.
* **`offsetX`** (obrigatório): Objeto de dimensão contendo o valor do deslocamento horizontal e sua respectiva unidade.
* **`offsetY`** (obrigatório): Objeto de dimensão contendo o valor do deslocamento vertical e sua respectiva unidade.
* **`blur`** (obrigatório): Objeto de dimensão para o raio de desfoque.
* **`spread`** (obrigatório): Objeto de dimensão para o raio de espalhamento da sombra.
* **`inset`** (opcional): Booleano indicando se a sombra é renderizada internamente (`true` para sombra interna, `false` ou omitido para sombra externa projetada).

---

## Exemplo em JSON

```json
{
  "shadow-medium": {
    "$type": "shadow",
    "$value": {
      "color": {
        "colorSpace": "srgb",
        "components": [0, 0, 0],
        "alpha": 0.1,
        "hex": "#000000"
      },
      "offsetX": { "value": 0, "unit": "px" },
      "offsetY": { "value": 4, "unit": "px" },
      "blur": { "value": 6, "unit": "px" },
      "spread": { "value": 0, "unit": "px" }
    },
    "$description": "Sombra média padrão para cards e elevações secundárias"
  }
}
```
