# Tipo: Duration

Representa a duração de tempo de transições e animações em uma interface de usuário.

## Estrutura do Token

O valor (`$value`) de um token do tipo `duration` deve ser um **objeto estruturado** que define o tempo e a unidade.

### Propriedades do Objeto `$value`

* **`value`** (obrigatório): Um número (inteiro ou decimal) representando a magnitude do tempo.
* **`unit`** (obrigatório): A unidade de tempo. A especificação DTCG suporta estritamente:
  * `"ms"`: Milissegundos.
  * `"s"`: Segundos.

---

## Exemplo em JSON

```json
{
  "duration-fast": {
    "$type": "duration",
    "$value": {
      "value": 150,
      "unit": "ms"
    },
    "$description": "Duração rápida para micro-interações"
  }
}
```
