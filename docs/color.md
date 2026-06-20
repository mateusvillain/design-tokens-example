# Tipo: Color

Representa uma cor no sistema de design seguindo a especificação W3C DTCG (2025.10).

## Estrutura do Token

O valor (`$value`) de um token do tipo `color` deve ser um **objeto estruturado** que define o espaço de cor e seus respectivos componentes.

### Propriedades do Objeto `$value`

* **`colorSpace`** (obrigatório): String identificadora do espaço ou modelo de cor utilizado. Exemplos: `"srgb"`, `"hsl"`, `"oklch"`.
* **`components`** (obrigatório): Um array contendo os valores dos componentes de cor daquele espaço. Cada componente deve ser um número ou a palavra-chave `"none"` (indicando componente ausente/não aplicável).
* **`alpha`** (opcional): Número de `0` (totalmente transparente) a `1` (totalmente opaco). O padrão é `1` caso seja omitido.
* **`hex`** (opcional): String contendo a representação hexadecimal de 6 dígitos da cor (útil como fallback para ferramentas antigas).

---

## Exemplo em JSON

```json
{
  "brand-primary": {
    "$type": "color",
    "$value": {
      "colorSpace": "srgb",
      "components": [0.0078, 0.5176, 0.7804],
      "alpha": 1,
      "hex": "#0284c7"
    },
    "$description": "Cor primária da marca (azul céu)"
  }
}
```
