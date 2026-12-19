# Muellamues: Cultivos y Territorio (INGEX NOVATECH)

Aplicación web estática hecha en HTML, CSS y JavaScript puro para documentar los lotes de papa (P1 y P2), registrar visitas en campo y apoyar el taller comunitario en el Resguardo Indígena de Muellamues.

## Cómo publicarla en GitHub Pages

1. Crea un repositorio público nuevo en GitHub (por ejemplo `muellamues-cultivos`).
2. Sube todos los archivos de esta carpeta (`index.html`, `styles.css`, `app.js` y la carpeta `img/`).
3. Entra a **Settings > Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**, elige `main` y carpeta `/ (root)`, y guarda.
5. En 1 o 2 minutos GitHub te dará el enlace público para abrirla desde celular o computador.

## Cómo agregar las fotos de hoy (Sectores A, B y C)

1. Copia tus fotos nuevas dentro de la carpeta `img/` (por ejemplo `p1_sector_a.jpg`).
2. Abre `app.js` y agrega la línea correspondiente dentro del arreglo `fotos` de `P1` o `P2`:
   ```js
   { src: "img/p1_sector_a.jpg", texto: "Lote P1 - Sector A" }
   ```
3. Guarda los cambios y súbelos a GitHub.
