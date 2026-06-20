# Propriedades Especiais de Tokens e Grupos (W3C DTCG)

A especificação W3C DTCG reserva nomes de propriedades prefixados com cifrão (`$`) para definir metadados e comportamentos especiais para tokens e grupos.

Abaixo estão descritas as cinco propriedades principais de grupo e token:

---

## 1. `$description`
* **Escopo**: Tokens e Grupos.
* **Tipo**: String.
* **Descrição**: Serve para documentar a finalidade do token ou do grupo. Ferramentas de documentação e plugins de design usam esse texto para exibir dicas ou especificações aos designers e desenvolvedores.

---

## 2. `$type`
* **Escopo**: Tokens e Grupos.
* **Tipo**: String.
* **Descrição**: Define a categoria do token (ex: `color`, `dimension`, `typography`).
  * Quando definida **no token**, determina de forma estrita o formato do seu `$value`.
  * Quando definida **em um grupo**, funciona como herança de tipo para todos os tokens dentro desse grupo que não declarem explicitamente seu próprio `$type`.

---

## 3. `$extends`
* **Escopo**: Grupos.
* **Tipo**: String (referência em chaves `{}`).
* **Descrição**: Permite que um grupo herde os tokens e metadados de outro grupo, estendendo suas definições. O mecanismo realiza uma mesclagem profunda (deep merge), permitindo sobrescrever propriedades específicas do grupo herdado.
  * Funciona como açúcar sintático para o `$ref` do JSON Schema.
  * Não pode referenciar um token individual, apenas outros grupos.

---

## 4. `$deprecated`
* **Escopo**: Tokens e Grupos.
* **Tipo**: Booleano (`true`) ou String.
* **Descrição**: Indica que o token ou grupo foi descontinuado e não deve mais ser utilizado em novos projetos.
  * Se for uma **string**, o texto deve explicar o motivo da depreciação ou sugerir o token substituto.
  * Se aplicado a **um grupo**, todos os tokens filho herdam o status de depreciação de forma automática.

---

## 5. `$extensions`
* **Escopo**: Tokens e Grupos.
* **Tipo**: Objeto.
* **Descrição**: Espaço dedicado para armazenar metadados específicos de ferramentas ou fluxos de trabalho (ex: Figma, Style Dictionary, Adobe XD).
  * A especificação exige que as chaves filhas de `$extensions` utilizem namespaces únicos (geralmente baseados na notação reversa de domínio, ex: `com.figma.designer`) para evitar colisões entre ferramentas.

---

## Exemplo Completo de Uso

Consulte o arquivo de exemplos práticos em [group-properties.token.json](file:///Users/mateusvillain/Desktop/detach-aula-2/tokens/group-properties.token.json).
