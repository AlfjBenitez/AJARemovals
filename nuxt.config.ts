export default defineNuxtConfig({
  compatibilityDate: '2026-09-01',

  devtools: {
    enabled: true,
  },

  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  css: [
    '@fontsource-variable/manrope',
    '~/assets/css/main.css',
  ],

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },

      title: 'AJA Removals',

      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1',
        },
        {
          name: 'description',
          content:
            'Professional cleaning and removals services across the UK.',
        },
      ],
    },
  },
})
