import { vistaInicio, vistaHome, vistaPensum, vistaCursos } from './views.js';

const rutas = {
  '#/': { titulo: 'Inicio', render: vistaInicio },
  '#/home': { titulo: 'Home', render: vistaHome },
  '#/pensum': { titulo: 'Pensum', render: vistaPensum },
  '#/cursos': { titulo: 'Cursos', render: vistaCursos },
};

export function iniciarRouter(contenedor) {
  function mostrar({ enfocar }) {
    const ruta = Object.hasOwn(rutas, location.hash) ? rutas[location.hash] : null;

    // Ruta vacía o desconocida: volver a Inicio sin ensuciar el historial.
    if (!ruta) {
      location.replace('#/');
      return;
    }

    contenedor.innerHTML = ruta.render();
    document.title = `${ruta.titulo} | Portal UMG`;
    window.scrollTo(0, 0);
    if (enfocar) contenedor.focus({ preventScroll: true });
  }

  window.addEventListener('hashchange', () => mostrar({ enfocar: true }));
  mostrar({ enfocar: false });
}
