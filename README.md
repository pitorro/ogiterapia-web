# ogiterapia-web

Nueva web de [ogiterapia.com](https://www.ogiterapia.com): talleres de pan y masa madre.

- `docs/especificacion-web.md`: especificación de la web (qué tiene que hacer y decisiones tomadas).
- `migracion/wordpress/`: textos, fotos y hojas de mano de las entradas de talleres de la web antigua, para migrarlas.
- `docs/plan-implementacion.md`: plan de implementación por fases.

## Desarrollo

Necesita Node.js 22.23.4 o superior.

```bash
npm install
npm run dev
```

`npm run build` genera la web estática en `dist/`.
