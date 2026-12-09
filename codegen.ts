import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'https://api.morpho.org/graphql',
  documents: ['src/graphql/**/*.ts'],
  hooks: { afterOneFileWrite: 'oxfmt --' },
  generates: {
    './src/graphql/__generated__/': {
      preset: 'client',
      presetConfig: {
        fragmentMasking: false,
      },
      config: {
        useTypeImports: true,
        scalars: {
          Address: 'string',
          BigInt: 'string',
          HexString: 'string',
          MarketId: 'string',
        },
      },
      hooks: {
        beforeOneFileWrite: (_path, content) =>
          content
            .replace(/^\/\* eslint-disable \*\/\n/m, '')
            .replace(
              '(documents as any)[source]',
              '(documents as Partial<Record<string, unknown>>)[source]',
            )
            .replace('DocumentNode<any, any>', 'DocumentNode<unknown, never>')
            .replace(/DocumentNode<\s*infer TType,\s*any\s*>/, 'DocumentNode<infer TType, never>'),
      },
    },
  },
  ignoreNoDocuments: true,
};

export default config;
