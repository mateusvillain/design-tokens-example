# Tipo: Dimension

Representa valores de distância ou tamanho em uma única dimensão (como margens, preenchimentos, raios e espessuras).

## Estrutura do Token

O valor (`$value`) de um token do tipo `dimension` deve ser um **objeto estruturado** que define o valor numérico e a unidade.

### Propriedades do Objeto `$value`

* **`value`** (obrigatório): Um número (inteiro ou decimal) representando a magnitude da distância.
* **`unit`** (obrigatório): A unidade de medida. A especificação DTCG suporta estritamente:
  * `"px"`: Pixel ideal.
  * `"rem"`: Multiplicador do tamanho de fonte padrão do sistema.

---

## Exemplo em JSON

```json
{
  "spacing-medium": {
    "$type": "dimension",
    "$value": {
      "value": 16,
      "unit": "px"
    },
    "$description": "Espaçamento médio padrão"
  }
}
```
