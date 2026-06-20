# Tipo: Font Weight

Representa o peso (espessura) de um tipo de letra.

## Estrutura do Token

O tipo (`$type`) deve ser definido como `fontWeight`. O valor (`$value`) deve ser:
* Um **número** inteiro no intervalo de `[1 - 1000]` correspondente às especificações OpenType (ex: `400` para regular, `700` para bold).
* Uma **string** correspondente a um dos aliases pré-definidos na especificação:
  * `thin` / `hairline` (100)
  * `extra-light` / `ultra-light` (200)
  * `light` (300)
  * `normal` / `regular` / `book` (400)
  * `medium` (500)
  * `semi-bold` / `demi-bold` (600)
  * `bold` (700)
  * `extra-bold` / `ultra-bold` (800)
  * `black` / `heavy` (900)
  * `extra-black` / `ultra-black` (950)

---

## Exemplo em JSON

```json
{
  "font-weight-bold": {
    "$type": "fontWeight",
    "$value": 700,
    "$description": "Peso de fonte negrito"
  }
}
```
