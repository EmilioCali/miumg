import { iniciarRouter } from './router.js';
import { resultadosCursos } from './views.js';

const contenedor = document.getElementById('vista');
let temporizador;

function avisarNoDisponible() {
  const mensaje = document.getElementById('mensaje');
  mensaje.textContent = 'No disponible en la demo';
  clearTimeout(temporizador);
  temporizador = setTimeout(() => { mensaje.textContent = ''; }, 3000);
}

// Solo un ciclo abierto a la vez; tocar el abierto lo cierra.
function alternarCiclo(boton) {
  const abrir = boton.getAttribute('aria-expanded') === 'false';

  contenedor.querySelectorAll('.ciclo button').forEach((otro) => {
    const abierto = otro === boton && abrir;
    otro.setAttribute('aria-expanded', String(abierto));
    document.getElementById(otro.getAttribute('aria-controls')).hidden = !abierto;
  });
}

contenedor.addEventListener('click', (evento) => {
  const boton = evento.target.closest('button');
  if (!boton) return;

  if (boton.matches('[data-no-disponible]')) avisarNoDisponible();
  if (boton.matches('.ciclo button')) alternarCiclo(boton);
});

contenedor.addEventListener('submit', (evento) => {
  if (evento.target.id !== 'filtro') return;
  evento.preventDefault();

  const datos = new FormData(evento.target);
  const { resumen, tarjetas } = resultadosCursos(Number(datos.get('semestre')), Number(datos.get('anio')));
  document.getElementById('resumen').textContent = resumen;
  document.getElementById('resultados').innerHTML = tarjetas;
});

iniciarRouter(contenedor);
