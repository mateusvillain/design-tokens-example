# Tipo: Transition

Representa transições completas entre dois estados de interface, agrupando tempo de duração, atraso inicial e curva de aceleração.

## Estrutura do Token

O tipo (`$type`) deve ser definido como `transition`. O valor (`$value`) deve ser um objeto contendo os seguintes atributos:

### Propriedades do Objeto `$value`

* **`duration`** (obrigatório): Um objeto de duração válido seguindo o formato DTCG, ou referência a um token do tipo `duration`.
* **`delay`** (obrigatório): Um objeto de duração válido para o atraso (delay), ou referência a um token do tipo `duration`.
* **`timingFunction`** (obrigatório): Um array de quatro números representando uma curva Bézier, ou referência a um token do tipo `cubicBezier`.

---

## Exemplo em JSON

```json
{
  "transition-fade": {
    "$type": "transition",
    "$value": {
      "duration": "{duration.fast}",
      "delay": "{duration.instant}",
      "timingFunction": "{cubic-bezier.linear}"
    },
    "$description": "Transição suave e rápida de esvanecimento linear"
  }
}
```
