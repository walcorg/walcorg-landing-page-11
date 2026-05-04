const donut = document.getElementById("donutChart");

// Leer datos desde HTML
const A = parseFloat(donut.dataset.seccionA);
const B = parseFloat(donut.dataset.seccionB);
const C = parseFloat(donut.dataset.seccionC);
const D = parseFloat(donut.dataset.seccionD);

// Validación
const total = A + B + C + D;
if (total !== 100) {
  console.warn("⚠️ Los porcentajes no suman 100%");
}

// Acumulados
const A_end = A;
const B_end = A + B;
const C_end = A + B + C;

// Gradiente dinámico
const gradient = `
conic-gradient(
  var(--color-A) 0% ${A_end}%,
  var(--color-B) ${A_end}% ${B_end}%,
  var(--color-C) ${B_end}% ${C_end}%,
  var(--color-D) ${C_end}% 100%
)
`;

// Aplicar
donut.style.background = gradient;