import { calcularNota, cursos, creditosAprobados, estaAprobado, estudiante, notas } from './data.js';

const accesos = [
  { nombre: 'Horarios', icono: 'horarios', color: '#9B1C1C' },
  { nombre: 'Pensum', icono: 'pensum', color: 'var(--naranja)', ruta: '#/pensum' },
  { nombre: 'Cursos', icono: 'cursos', color: 'var(--amarillo)', ruta: '#/cursos' },
  { nombre: 'Estado de cuenta', icono: 'estado-cuenta', color: '#4B7F2A' },
  { nombre: 'Biblioteca', icono: 'biblioteca', color: '#2A9DB0' },
  { nombre: 'Seguro', icono: 'seguro', color: '#6B1230' },
];

export function vistaInicio() {
  return `
    <section class="inicio">
      <div class="portada portada--inicio">
        <img src="assets/aula.jpg" alt="">
      </div>
      <img class="logo inicio__logo" src="assets/logo.png" alt="Logo UVQ" width="160" height="160">
      <h1 class="inicio__titulo">Portal <strong>UMG</strong></h1>
      <p class="inicio__universidad">${estudiante.universidad}</p>
      <a class="inicio__entrar" href="#/home">
        Entrar
        <img src="assets/google.svg" alt="" width="20" height="20">
      </a>
    </section>`;
}

function acceso({ nombre, icono, color, ruta }) {
  const contenido = `
    <span class="acceso__icono" style="--color-acceso: ${color}">
      <img src="assets/${icono}.svg" alt="" width="48" height="48">
    </span>
    <span>${nombre}</span>`;

  return ruta
    ? `<li><a class="acceso" href="${ruta}">${contenido}</a></li>`
    : `<li><button class="acceso" type="button" data-no-disponible>${contenido}</button></li>`;
}

export function vistaHome() {
  return `
    <section class="home">
      <div class="portada">
        <img src="assets/aula.jpg" alt="">
      </div>
      ${marca}
      <span class="avatar" aria-hidden="true">${estudiante.nombre[0]}</span>
      <a class="accion accion--salir" href="#/" aria-label="Salir" title="Salir">
        <img src="assets/salir.svg" alt="" width="24" height="24">
      </a>
      <button class="accion accion--ajustes" type="button" aria-label="Ajustes" title="Ajustes" data-no-disponible>
        <img src="assets/ajustes.svg" alt="" width="26" height="26">
      </button>
      <div class="datos">
        <p>${estudiante.carrera}</p>
        <p>${estudiante.carne}</p>
        <h1>${estudiante.nombre}</h1>
      </div>
      <ul class="accesos">${accesos.map(acceso).join('')}</ul>
      <p class="mensaje" id="mensaje" role="status"></p>
    </section>`;
}

const nombresCiclo = ['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto', 'Sexto'];

const marca = `
  <p class="marca">
    <img class="logo" src="assets/logo.png" alt="" width="48" height="48">
    Portal UMG
  </p>`;

function encabezado(titulo, variante) {
  return `
    <header class="encabezado encabezado--${variante}">
      ${marca}
      <a class="encabezado__regresar" href="#/home" aria-label="Regresar a Home">
        <img src="assets/regresar.svg" alt="" width="28" height="28">
      </a>
      <span class="encabezado__icono" aria-hidden="true"></span>
      <h1>${titulo}</h1>
      <span class="avatar" aria-hidden="true">${estudiante.nombre[0]}</span>
    </header>`;
}

function filaCurso({ codigo, nombre, creditos, requisitos }) {
  const aprobado = estaAprobado(codigo);
  const estado = aprobado
    ? '<img src="assets/aprobado.svg" alt="" width="14" height="14"> Aprobado'
    : 'Pendiente';

  return `
    <tr class="${aprobado ? 'curso--aprobado' : ''}">
      <td>${codigo}</td>
      <th scope="row">${nombre}<span class="curso__estado">${estado}</span></th>
      <td>${creditos}</td>
      <td>${requisitos.join('<br>') || 'Ninguno'}</td>
    </tr>`;
}

function tablaCursos(filas) {
  return `
    <table class="pensum">
      <thead>
        <tr>
          <th scope="col">Código</th>
          <th scope="col">Curso</th>
          <th scope="col"><abbr title="Créditos">CTS</abbr></th>
          <th scope="col">Requisitos</th>
        </tr>
      </thead>
      <tbody>${filas}</tbody>
    </table>`;
}

function ciclo(nombre, indice) {
  const numero = indice + 1;
  const filas = cursos.filter((curso) => curso.ciclo === numero).map(filaCurso).join('');

  return `
    <h2 class="ciclo">
      <button type="button" id="ciclo-${numero}" aria-expanded="false" aria-controls="panel-${numero}">
        ${nombre} ciclo
      </button>
    </h2>
    <div class="ciclo__panel" id="panel-${numero}" role="region" aria-labelledby="ciclo-${numero}" hidden>
      ${filas ? tablaCursos(filas) : '<p class="ciclo__vacio">No hay cursos registrados</p>'}
    </div>`;
}

export function vistaPensum() {
  return `
    ${encabezado('Pensum', 'pensum')}
    <section class="interna">
      <div class="datos">
        <p>${estudiante.carrera}</p>
        <p>${estudiante.nombre}</p>
      </div>
      <p class="creditos">Créditos aprobados <strong>${creditosAprobados()}</strong></p>
      <div class="acordeon">${nombresCiclo.map(ciclo).join('')}</div>
    </section>`;
}

const leyenda = [
  ['P1', 'Primer parcial'],
  ['P2', 'Segundo parcial'],
  ['A', 'Actividades'],
  ['Z', 'Zona'],
  ['EF', 'Examen final'],
  ['NF', 'Nota final'],
];

export function vistaCursos() {
  const anios = [...new Set(notas.map((nota) => nota.anio))].sort((a, b) => b - a);

  return `
    ${encabezado('Cursos', 'cursos')}
    <section class="interna">
      <div class="datos">
        <p>${estudiante.nombre}</p>
      </div>
      <form class="filtro" id="filtro">
        <label>Semestre
          <select name="semestre">
            <option>1</option>
            <option>2</option>
          </select>
        </label>
        <label>Año
          <select name="anio">${anios.map((anio) => `<option>${anio}</option>`).join('')}</select>
        </label>
        <button type="submit">Ver</button>
      </form>
      <ul class="leyenda">
        ${leyenda.map(([sigla, nombre]) => `<li><strong>${sigla}</strong> ${nombre}</li>`).join('')}
      </ul>
      <p class="resumen" id="resumen" role="status"></p>
      <div id="resultados"></div>
    </section>`;
}

function tarjetaCurso(nota) {
  const { nombre } = cursos.find((curso) => curso.codigo === nota.codigo);
  const { z, nf, aprobado } = calcularNota(nota);
  const estado = aprobado ? 'aprobado' : 'reprobado';
  const valores = [['P1', nota.p1], ['P2', nota.p2], ['A', nota.a], ['Z', z], ['EF', nota.ef], ['NF', nf]];

  return `
    <article class="tarjeta tarjeta--${estado}">
      <span class="tarjeta__icono" aria-hidden="true"></span>
      <h2>${nombre}</h2>
      <dl class="notas">
        ${valores.map(([sigla, valor]) => `<div><dt>${sigla}</dt><dd>${valor}</dd></div>`).join('')}
      </dl>
      <p class="tarjeta__estado">
        <img src="assets/${estado}.svg" alt="" width="18" height="18">
        ${aprobado ? 'Aprobado' : 'Reprobado'}
      </p>
    </article>`;
}

export function resultadosCursos(semestre, anio) {
  const encontrados = notas.filter((nota) => nota.semestre === semestre && nota.anio === anio);

  return {
    resumen: encontrados.length
      ? `Semestre ${semestre} de ${anio}`
      : 'No hay cursos registrados',
    tarjetas: encontrados.map(tarjetaCurso).join(''),
  };
}
