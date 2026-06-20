# Tipo: Cubic Bézier

Representa curvas de aceleração/timing (ease) para progressão de animações.

## Estrutura do Token

O tipo (`$type`) deve ser definido como `cubicBezier` (note a caixa alta camelCase no 'B'). O valor (`$value`) deve ser um **array com exatamente quatro números**:

```json
[P1x, P1y, P2x, P2y]
```

### Regras dos Componentes:
* **`P1x`** e **`P2x`** (coordenadas X do ponto inicial e final) devem obrigatoriamente estar na faixa de `[0 - 1]`.
* **`P1y`** e **`P2y`** (coordenadas Y) representam valores que podem ultrapassar a faixa, estando entre `[-Infinity - Infinity]`, permitindo efeitos de recuo (bounce).

---

## Exemplo em JSON

```json
{
  "ease-in-out": {
    "$type": "cubicBezier",
    "$value": [0.42, 0, 0.58, 1],
    "$description": "Curva padrão de aceleração e desaceleração suave"
  }
}
```
