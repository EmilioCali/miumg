# Portal estudiantil UVQ (proyecto académico)

Portal estudiantil móvil de una universidad ficticia. Tarea de frontend: sin backend, sin autenticación y sin datos reales.

## Reglas de trabajo
- Trabajar una fase a la vez. Explicar el plan y esperar confirmación antes de escribir código.
- No agregar funciones, librerías ni archivos fuera de este alcance sin preguntar.
- Al cerrar cada fase, indicar cómo probarla y esperar la validación.

## Stack
- HTML, CSS y JavaScript puros, con módulos ES. Sin frameworks ni build.
- Los módulos ES necesitan servidor: usar Live Server o `npx serve` en desarrollo.
- Despliegue en Vercel: preset "Other", sin build command.

## Identidad (toda ficticia)
- Universidad: Universidad Valle del Quetzal (UVQ).
- Logo: monograma "UVQ" en SVG, creado para este proyecto.
- Estudiante: "NERY RODRIGO", carné `0000-26-12345`.
- Carrera: Licenciatura en Psicología Industrial/Organizacional, sábado matutina.
- Aviso visible en todas las pantallas: "Proyecto académico, datos ficticios".
- No usar nombre, logo, lema, fotografías ni textos de universidades reales, ni datos de personas reales. Excepción: foto del aula en Inicio y Home, recortada sin logos.
- No incluir botones de acceso de Google ni campos de usuario o contraseña.

## Paleta (variables CSS, ajustables)
| Variable | Valor | Uso |
|---|---|---|
| `--azul-oscuro` | `#24487A` | Inicio, degradado superior |
| `--azul-claro` | `#2478A0` | Inicio, degradado inferior |
| `--naranja` | `#FF8000` | Pensum |
| `--amarillo` | `#F0B800` | Cursos |
| `--verde` | `#2E7D32` | Aprobado |
| `--rojo` | `#C62828` | Reprobado |
| `--fondo` | `#FAF7FC` | Fondo de pantallas internas |

Verificar contraste: texto oscuro sobre naranja y amarillo cuando el blanco no sea legible.

## Estructura
```
index.html
css/styles.css
js/data.js      datos ficticios y nota mínima
js/router.js    rutas por hash
js/views.js     render de cada pantalla
js/app.js       arranque y eventos
assets/         logo e íconos SVG, foto del aula
```

## Pantallas
### Inicio `#/`
- Fondo azul en degradado, encabezado curvo con la foto del aula, logo UVQ y botón "Entrar a la demo".

### Home `#/home`
- Encabezado curvo, datos del estudiante y cuadrícula de 3 columnas con íconos circulares.
- Accesos: Horarios, Pensum, Cursos, Estado de cuenta, Biblioteca y Seguro.
- Botones flotantes: Salir, que regresa a Inicio, y Ajustes.
- Solo funcionan Pensum, Cursos y Salir. Los demás muestran "No disponible en la demo".

### Pensum `#/pensum`
- Encabezado curvo naranja con botón de regreso.
- Créditos aprobados, calculados desde los datos.
- 5 ciclos en acordeón. Los 4 primeros tienen 4 cursos cada uno: código, nombre, créditos y requisitos. El quinto no tiene cursos y muestra "No hay cursos registrados".
- Cursos aprobados en verde.

### Cursos `#/cursos`
- Encabezado curvo amarillo con botón de regreso.
- Selectores de semestre y año. Los resultados aparecen al presionar "Ver".
- Tarjeta por curso: P1, P2, A, Z, EF, NF y estado.
- Sin resultados: "No hay cursos registrados".

## Datos
- 16 cursos de Psicología con notas inventadas, todos aprobados.
- Guardar solo P1, P2, A y EF. Calcular Z = P1 + P2 + A y NF = Z + EF.
- Máximos: P1 10, P2 10, A 45, EF 35 (total 100).
- `NOTA_MINIMA = 61`, supuesto por confirmar.
- El estado aprobado de Pensum debe salir de las notas de Cursos, sin duplicarlo.

## Diseño y accesibilidad
- Diseño fluido de 320 a 430 px, sin scroll horizontal.
- En pantallas mayores, contenido centrado con ancho máximo de 430 px.
- Acordeón con `<button>`, `aria-expanded` y uso con teclado.
- Aprobado y reprobado se distinguen con ícono y texto, no solo con color.
- Áreas táctiles de al menos 44 px.

## Fases
1. Base: estructura, variables CSS, datos y router.
2. Inicio y Home.
3. Pensum.
4. Cursos.
5. Pruebas en 320, 375 y 430 px, accesibilidad y despliegue.
