import { createSwaggerSpec } from 'next-swagger-doc';

export const getApiDocs = async () => {
  const spec = createSwaggerSpec({
    apiFolder: 'pages/api', 
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'API yoriel en Next.js',
        version: '1.0.0',
        description: 'Los  3 endpoints ',
      },
      components: {},
      security: [],
    },
  });
  return spec;
};
