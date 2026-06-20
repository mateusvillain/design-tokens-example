/**
 * Configuração do Style Dictionary.
 *
 * Este arquivo é o "cérebro" da pipeline de Design Tokens: ele diz
 * (1) onde estão os tokens de origem (source) e
 * (2) o que fazer com eles para cada plataforma de destino (platforms).
 *
 * Fluxo geral: tokens/*.json -> transforms -> formats -> arquivos em build/
 */
module.exports = {
  // Os arquivos em tokens/ usam a sintaxe oficial do W3C DTCG
  // ($value, $type, $description) em vez da sintaxe legada (value, type, comment).
  usesDtcg: true,

  // Onde o Style Dictionary deve procurar os arquivos de tokens.
  source: ["tokens/**/*.json"],

  platforms: {
    // Saída em CSS: gera variáveis (custom properties) dentro de :root.
    css: {
      // "transformGroup" é um conjunto pronto de transforms (conversões) para web:
      // nomes em kebab-case (--cor-primaria), cores em hex/rgb, dimensões em px/rem etc.
      transformGroup: "css",
      buildPath: "build/css/",
      files: [
        {
          destination: "tokens.css",
          format: "css/variables",
          options: {
            // Mantém as referências entre tokens visíveis no CSS final, em vez de
            // resolvê-las para o valor literal. É assim que o alias
            // "color-primary" aparece como `var(--color-base-blue-500)`.
            outputReferences: true,
          },
        },
      ],
    },

    scss: {
      // "transformGroup" é um conjunto pronto de transforms (conversões) para web:
      // nomes em kebab-case (--cor-primaria), cores em hex/rgb, dimensões em px/rem etc.
      transformGroup: "scss",
      buildPath: "build/scss/",
      files: [
        {
          destination: "_tokens.scss",
          format: "scss/variables",
          options: {
            // Mantém as referências entre tokens visíveis no SCSS final, em vez de
            // resolvê-las para o valor literal. É assim que o alias
            // "color-primary" aparece como `$color-base-blue-500`.
            outputReferences: true,
          },
        },
      ],
    },

    // Saída em JavaScript: gera um objeto exportado via CommonJS (module.exports),
    // pronto para ser importado em código JS/TS.
    js: {
      // Conjunto de transforms para JS: nomes em PascalCase, cores em hex, tamanhos em rem.
      transformGroup: "js",
      buildPath: "build/js/",
      files: [
        {
          destination: "tokens.js",
          // "javascript/module-flat" gera um objeto simples, só com os valores
          // já resolvidos (sem metadados internos do Style Dictionary)
          format: "javascript/module-flat",
        },
      ],
    },

    // Saída em Flutter/Dart: gera uma classe Dart com os tokens como
    // constantes estáticas (Color, double etc.), pronta para ser importada
    // num projeto Flutter.
    flutter: {
      // Conjunto de transforms para Flutter: cores em Color(0x...), tamanhos
      // convertidos de rem para double.
      transformGroup: "flutter",
      buildPath: "build/flutter/",
      files: [
        {
          destination: "tokens.dart",
          format: "flutter/class.dart",
          options: {
            className: "StyleDictionary",
          },
        },
      ],
    },

  },
};
