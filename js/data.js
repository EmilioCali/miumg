// Todos los datos de este archivo son ficticios.

// Supuesto por confirmar.
export const NOTA_MINIMA = 61;

export const estudiante = {
  nombre: 'Estudiante Demo',
  carne: '0000-00-00000',
  carrera: 'Ingeniería en Sistemas',
  universidad: 'Universidad Valle del Quetzal',
};

export const cursos = [
  { codigo: 'SIS-101', ciclo: 1, nombre: 'Introducción a la Programación', creditos: 5, requisitos: [] },
  { codigo: 'SIS-102', ciclo: 1, nombre: 'Fundamentos de Sistemas', creditos: 4, requisitos: [] },
  { codigo: 'MAT-101', ciclo: 1, nombre: 'Matemática I', creditos: 5, requisitos: [] },
  { codigo: 'HUM-101', ciclo: 1, nombre: 'Comunicación Efectiva', creditos: 3, requisitos: [] },

  { codigo: 'SIS-201', ciclo: 2, nombre: 'Programación Orientada a Objetos', creditos: 5, requisitos: ['SIS-101'] },
  { codigo: 'MAT-201', ciclo: 2, nombre: 'Cálculo I', creditos: 5, requisitos: ['MAT-101'] },
  { codigo: 'MAT-202', ciclo: 2, nombre: 'Matemática Discreta', creditos: 4, requisitos: ['MAT-101'] },
  { codigo: 'FIS-201', ciclo: 2, nombre: 'Física I', creditos: 4, requisitos: ['MAT-101'] },

  { codigo: 'SIS-301', ciclo: 3, nombre: 'Estructuras de Datos', creditos: 5, requisitos: ['SIS-201'] },
  { codigo: 'SIS-302', ciclo: 3, nombre: 'Bases de Datos I', creditos: 5, requisitos: ['SIS-201', 'MAT-202'] },
  { codigo: 'MAT-301', ciclo: 3, nombre: 'Cálculo II', creditos: 5, requisitos: ['MAT-201'] },
  { codigo: 'FIS-301', ciclo: 3, nombre: 'Electrónica Digital', creditos: 4, requisitos: ['FIS-201'] },

  { codigo: 'SIS-401', ciclo: 4, nombre: 'Análisis de Algoritmos', creditos: 5, requisitos: ['SIS-301', 'MAT-202'] },
  { codigo: 'SIS-402', ciclo: 4, nombre: 'Bases de Datos II', creditos: 5, requisitos: ['SIS-302'] },
  { codigo: 'SIS-403', ciclo: 4, nombre: 'Arquitectura de Computadoras', creditos: 4, requisitos: ['FIS-301'] },
  { codigo: 'EST-401', ciclo: 4, nombre: 'Estadística', creditos: 4, requisitos: ['MAT-201'] },

  { codigo: 'SIS-501', ciclo: 5, nombre: 'Ingeniería de Software', creditos: 5, requisitos: ['SIS-402'] },
  { codigo: 'SIS-502', ciclo: 5, nombre: 'Redes de Computadoras', creditos: 5, requisitos: ['SIS-403'] },
  { codigo: 'SIS-503', ciclo: 5, nombre: 'Sistemas Operativos', creditos: 5, requisitos: ['SIS-401', 'SIS-403'] },
  { codigo: 'SIS-504', ciclo: 5, nombre: 'Desarrollo Web', creditos: 4, requisitos: ['SIS-402'] },
];

// Máximos: p1 10, p2 10, a 45, ef 35. Z y NF se calculan, no se guardan.
// Un curso repetido tiene un registro por intento.
export const notas = [
  { codigo: 'SIS-101', anio: 2024, semestre: 1, p1: 9, p2: 8, a: 40, ef: 29 },
  { codigo: 'SIS-102', anio: 2024, semestre: 1, p1: 8, p2: 9, a: 38, ef: 27 },
  { codigo: 'MAT-101', anio: 2024, semestre: 1, p1: 6, p2: 7, a: 33, ef: 20 },
  { codigo: 'HUM-101', anio: 2024, semestre: 1, p1: 10, p2: 9, a: 42, ef: 31 },

  { codigo: 'SIS-201', anio: 2024, semestre: 2, p1: 8, p2: 8, a: 39, ef: 26 },
  { codigo: 'MAT-201', anio: 2024, semestre: 2, p1: 4, p2: 5, a: 26, ef: 14 },
  { codigo: 'MAT-202', anio: 2024, semestre: 2, p1: 7, p2: 8, a: 35, ef: 24 },
  { codigo: 'FIS-201', anio: 2024, semestre: 2, p1: 6, p2: 6, a: 31, ef: 18 },

  { codigo: 'MAT-201', anio: 2025, semestre: 1, p1: 7, p2: 7, a: 34, ef: 22 },
  { codigo: 'SIS-301', anio: 2025, semestre: 1, p1: 8, p2: 7, a: 37, ef: 25 },
  { codigo: 'SIS-302', anio: 2025, semestre: 1, p1: 9, p2: 9, a: 41, ef: 30 },
  { codigo: 'FIS-301', anio: 2025, semestre: 1, p1: 7, p2: 6, a: 32, ef: 21 },

  { codigo: 'MAT-301', anio: 2025, semestre: 2, p1: 6, p2: 7, a: 32, ef: 19 },
  { codigo: 'SIS-401', anio: 2025, semestre: 2, p1: 5, p2: 4, a: 28, ef: 16 },
  { codigo: 'SIS-402', anio: 2025, semestre: 2, p1: 9, p2: 8, a: 40, ef: 28 },
  { codigo: 'SIS-403', anio: 2025, semestre: 2, p1: 7, p2: 8, a: 36, ef: 23 },

  { codigo: 'SIS-401', anio: 2026, semestre: 1, p1: 8, p2: 7, a: 36, ef: 24 },
  { codigo: 'EST-401', anio: 2026, semestre: 1, p1: 5, p2: 6, a: 29, ef: 15 },
  { codigo: 'SIS-502', anio: 2026, semestre: 1, p1: 8, p2: 8, a: 37, ef: 26 },
  { codigo: 'SIS-504', anio: 2026, semestre: 1, p1: 10, p2: 9, a: 43, ef: 32 },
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
