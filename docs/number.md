# Tipo: Number

Representa valores numéricos puros (escalares) no sistema de design, úteis para fatores de opacidade, multiplicadores de escala ou índices ordenados.

## Estrutura do Token

O tipo (`$type`) deve ser definido como `number`. O valor (`$value`) deve ser um **número válido em JSON** (inteiro, decimal, positivo ou negativo).

---

## Exemplo em JSON

```json
{
  "opacity-disabled": {
    "$type": "number",
    "$value": 0.38,
    "$description": "Fator de opacidade de componentes desativados"
  }
}
```
