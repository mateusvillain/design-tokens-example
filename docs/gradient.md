# Tipo: Gradient

Representa transições gradientes de cor. É um tipo composto.

## Estrutura do Token

O tipo (`$type`) deve ser definido como `gradient`. O valor (`$value`) consiste em um **array de objetos representando as paradas de cor (color stops)** e/ou referências a outros tokens de degradê.

### Propriedades de cada Parada de Cor (Color Stop)

* **`color`** (obrigatório): Objeto de cor válido seguindo o formato DTCG, ou referência a um token de cor.
* **`position`** (obrigatório): Um número de `0` a `1` indicando a posição relativa daquela cor ao longo do eixo do gradiente.

---

## Exemplo em JSON

```json
{
  "gradient-ocean": {
    "$type": "gradient",
    "$value": [
      {
        "color": "{color.brand.primary}",
        "position": 0
      },
      {
        "color": {
          "colorSpace": "srgb",
          "components": [0.0235, 0.7137, 0.8314],
          "hex": "#06b6d4"
        },
        "position": 1
      }
    ],
    "$description": "Gradiente linear do azul primário da marca para ciano"
  }
}
```
