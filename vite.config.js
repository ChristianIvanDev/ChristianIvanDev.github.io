import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        desarrollador: resolve(__dirname, 'desarrollador.html'),
        cv: resolve(__dirname, 'cv.html'),
        'caso-turno': resolve(__dirname, 'caso-turno.html'),
        'caso-rastro': resolve(__dirname, 'caso-rastro.html'),
        'caso-glosa': resolve(__dirname, 'caso-glosa.html'),
        'caso-folio': resolve(__dirname, 'caso-folio.html'),
        'caso-pacto': resolve(__dirname, 'caso-pacto.html'),
      },
    },
  },
  // Entornos de Python y material de trabajo, con miles de archivos: vigilarlos cuelga el modo de desarrollo.
  server: { watch: { ignored: ['**/.venv*/**', '**/.superpowers/**', '**/_material/**', '**/social/**', '**/dist/**'] } },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.js'],
  },
});
