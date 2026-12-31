// Todos los datos de este archivo son ficticios.

// Supuesto por confirmar.
export const NOTA_MINIMA = 61;

export const estudiante = {
  nombre: 'NERY RODRIGO',
  carne: '0000-26-12345',
  carrera: 'LICENCIATURA EN PSICOLOGÍA INDUSTRIAL/ORGANIZACIONAL, SÁBADO MATUTINA',
  universidad: 'Universidad Mariano Gálvez',
};

export const cursos = [
  { codigo: '100', ciclo: 1, nombre: 'Filosofía', creditos: 4, requisitos: [] },
  { codigo: '101', ciclo: 1, nombre: 'Desarrollo Humano y Profesional', creditos: 7, requisitos: [] },
  { codigo: '102', ciclo: 1, nombre: 'Biología Humana', creditos: 7, requisitos: [] },
  { codigo: '103', ciclo: 1, nombre: 'Sociología General', creditos: 4, requisitos: [] },

  { codigo: '104', ciclo: 2, nombre: 'Antropología General', creditos: 4, requisitos: [] },
  { codigo: '105', ciclo: 2, nombre: 'Lógica Formal', creditos: 4, requisitos: [] },
  { codigo: '106', ciclo: 2, nombre: 'Psicología General', creditos: 4, requisitos: [] },
  { codigo: '107', ciclo: 2, nombre: 'Metodología de la Investigación', creditos: 4, requisitos: [] },

  { codigo: '108', ciclo: 3, nombre: 'Anatomía y Fisiología del Sistema Nervioso', creditos: 4, requisitos: ['102'] },
  { codigo: '109', ciclo: 3, nombre: 'Estadística Fundamental', creditos: 5, requisitos: ['107'] },
  { codigo: '110', ciclo: 3, nombre: 'Psicología Evolutiva del Niño y del Adolescente', creditos: 4, requisitos: [] },
  { codigo: '111', ciclo: 3, nombre: 'Semiología Psicológica', creditos: 5, requisitos: [] },

  { codigo: '112', ciclo: 4, nombre: 'Psicometría I', creditos: 5, requisitos: [] },
  { codigo: '113', ciclo: 4, nombre: 'Teorías de la Personalidad', creditos: 4, requisitos: [] },
  { codigo: '114', ciclo: 4, nombre: 'Estadística Aplicada a la Psicología', creditos: 5, requisitos: ['109'] },
  { codigo: '115', ciclo: 4, nombre: 'Psicología Evolutiva del Adulto', creditos: 4, requisitos: ['110'] },

  { codigo: '116', ciclo: 5, nombre: 'Psicometría II', creditos: 5, requisitos: ['112'] },
  { codigo: '117', ciclo: 5, nombre: 'Psicología del Deporte y la Recreación', creditos: 4, requisitos: [] },
  { codigo: '118', ciclo: 5, nombre: 'Psicología Social', creditos: 4, requisitos: [] },
  { codigo: '119', ciclo: 5, nombre: 'Neurofisiología', creditos: 5, requisitos: ['108'] },

  { codigo: '120', ciclo: 6, nombre: 'Psicología Clínica', creditos: 5, requisitos: ['118'] },
  { codigo: '121', ciclo: 6, nombre: 'Introducción a la Psicología Forense', creditos: 4, requisitos: [] },
  { codigo: '122', ciclo: 6, nombre: 'Introducción a la Psicología', creditos: 4, requisitos: [] },
  { codigo: '123', ciclo: 6, nombre: 'Fundamentos de Informática', creditos: 5, requisitos: [] },
];

// Máximos: p1 10, p2 10, a 45, ef 35. Z y NF se calculan, no se guardan.
// Un curso repetido tiene un registro por intento.
export const notas = [
  { codigo: '100', anio: 2025, semestre: 1, p1: 7, p2: 7, a: 35, ef: 23 },
  { codigo: '101', anio: 2025, semestre: 1, p1: 8, p2: 7, a: 36, ef: 25 },
  { codigo: '102', anio: 2025, semestre: 1, p1: 6, p2: 7, a: 34, ef: 22 },
  { codigo: '103', anio: 2025, semestre: 1, p1: 7, p2: 8, a: 35, ef: 26 },

  { codigo: '104', anio: 2025, semestre: 2, p1: 7, p2: 6, a: 36, ef: 24 },
  { codigo: '105', anio: 2025, semestre: 2, p1: 6, p2: 7, a: 33, ef: 22 },
  { codigo: '106', anio: 2025, semestre: 2, p1: 8, p2: 8, a: 36, ef: 26 },
  { codigo: '107', anio: 2025, semestre: 2, p1: 7, p2: 7, a: 34, ef: 23 },

  { codigo: '108', anio: 2026, semestre: 1, p1: 7, p2: 6, a: 35, ef: 24 },
  { codigo: '109', anio: 2026, semestre: 1, p1: 6, p2: 7, a: 35, ef: 21 },
  { codigo: '110', anio: 2026, semestre: 1, p1: 8, p2: 7, a: 36, ef: 26 },
  { codigo: '111', anio: 2026, semestre: 1, p1: 7, p2: 8, a: 34, ef: 24 },

  { codigo: '112', anio: 2026, semestre: 2, p1: 6, p2: 7, a: 34, ef: 23 },
  { codigo: '113', anio: 2026, semestre: 2, p1: 8, p2: 7, a: 35, ef: 25 },
  { codigo: '114', anio: 2026, semestre: 2, p1: 7, p2: 6, a: 33, ef: 22 },
  { codigo: '115', anio: 2026, semestre: 2, p1: 7, p2: 8, a: 36, ef: 25 },
];

export function calcularNota({ p1, p2, a, ef }) {
  const z = p1 + p2 + a;
  const nf = z + ef;
  return { z, nf, aprobado: nf >= NOTA_MINIMA };
}

// Basta un intento aprobado para dar el curso por aprobado.
export function estaAprobado(codigo) {
  return notas.some((nota) => nota.codigo === codigo && calcularNota(nota).aprobado);
}

export function creditosAprobados() {
  return cursos
    .filter((curso) => estaAprobado(curso.codigo))
    .reduce((total, curso) => total + curso.creditos, 0);
}
