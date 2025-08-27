# Contadores — Nuxt 3 + Vue 3 + Pinia

Migración desde Nuxt 2/Vuex a Nuxt 3/Pinia manteniendo todas las reglas de negocio.

## Ejecutar
```bash
npm install
npm run dev
```

## Detalles
- Persistencia: localStorage (lista) + sessionStorage (preferencias).
- Límite de 20 contadores; valores entre 0 y 20.
- Suma global en barra inferior (independiente de filtros).
- Orden por nombre/valor asc/desc; filtros > x / < x; buscador por nombre.
