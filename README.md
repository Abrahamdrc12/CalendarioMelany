# Calendario de adviento Melany
npm install
npm start   -> http://localhost:4200

- Textos, tipos y canciones de cada dia: src/app/gifts.ts
- Canciones (mp3): copialas en public/musica/ y pon su nombre en `cancion` (ej: 'musica/dia05.mp3')
- Fotos: public/fotos/ y `imagen: 'fotos/dia07.jpg'`
- Para probar: en gifts.ts pon modoPrueba: true (abre todo) o fechaSimulada: '2026-12-10'
- Para reiniciar el progreso: borra localStorage del navegador (clave melany-adviento)
- Publicar: npm run build y subir dist/calendario-melany/browser a Netlify/Vercel/Firebase
