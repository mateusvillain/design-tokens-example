# Tipo: Stroke Style

Representa o estilo a ser aplicado a traços, linhas ou contornos de bordas.

## Estrutura do Token

O tipo (`$type`) deve ser definido como `strokeStyle`. O valor (`$value`) pode assumir duas formas:

### 1. Valor String (Palavras-chave)
String contendo um dos estilos de linha suportados (idênticos aos estilos de borda CSS):
* `solid`
* `dashed`
* `dotted`
* `double`
* `groove`
* `ridge`
* `outset`
* `inset`

### 2. Valor Objeto (Estilo Customizado)
Um objeto contendo controle refinado do traço:
* **`dashArray`** (obrigatório): Array de dimensões (objetos de dimensão ou referências a dimensões) representando a alternância entre traço e espaço.
* **`lineCap`** (obrigatório): Formato de terminação da linha (`"round"`, `"butt"` ou `"square"`).

---

## Exemplo em JSON

```json
{
  "stroke-dashed-custom": {
    "$type": "strokeStyle",
    "$value": {
      "dashArray": [
        { "value": 8, "unit": "px" },
        { "value": 4, "unit": "px" }
      ],
      "lineCap": "round"
    },
    "$description": "Estilo de traço tracejado customizado com extremidades arredondadas"
  }
}
```
