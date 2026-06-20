# Tipo: Border

Representa o estilo completo de borda de um elemento, sendo um tipo composto que une cor, espessura e estilo de traço.

## Estrutura do Token

O tipo (`$type`) deve ser definido como `border`. O valor (`$value`) deve ser um objeto contendo os seguintes atributos:

### Propriedades do Objeto `$value`

* **`color`** (obrigatório): Um objeto de cor válido seguindo o formato DTCG, ou uma referência a um token de cor (ex: `"{color.brand.primary}"`).
* **`width`** (obrigatório): Um objeto de dimensão válido seguindo o formato DTCG, ou uma referência a um token de dimensão (ex: `"{dimension.border-width.thin}"`).
* **`style`** (obrigatório): Um estilo de traço válido (string ou objeto `strokeStyle`), ou uma referência a um token de estilo de traço (ex: `"{stroke.solid}"`).

---

## Exemplo em JSON

```json
{
  "border-card": {
    "$type": "border",
    "$value": {
      "color": "{color.neutral.text}",
      "width": "{dimension.border-width.thin}",
      "style": "{stroke.solid}"
    },
    "$description": "Borda padrão para componentes do tipo card"
  }
}
```
