import { estaAbierto, partesEnZona, textoCierreCorto, textoCierreLargo, type HorariosSemana } from '../lib/horarios';

type ConfigHorario = {
  zonaHoraria: string;
  horarios: HorariosSemana;
  abiertoEtiqueta: string;
  cerradoEtiqueta: string;
  cerradoEtiquetaReceta: string;
};

function leerConfig(): ConfigHorario | null {
  const nodo = document.getElementById('horario-config');
  if (!nodo?.textContent) return null;
  return JSON.parse(nodo.textContent) as ConfigHorario;
}

export function actualizarEstadoHorario() {
  const config = leerConfig();
  if (!config) return;

  const abierto = estaAbierto(config.horarios, config.zonaHoraria);
  const etiqueta = abierto ? config.abiertoEtiqueta : config.cerradoEtiqueta;
  const etiquetaReceta = abierto ? config.abiertoEtiqueta : config.cerradoEtiquetaReceta;
  const cierre = abierto ? textoCierreCorto(config.horarios, config.zonaHoraria) : '';
  const hasta = abierto ? textoCierreLargo(config.horarios, config.zonaHoraria) : '';

  document.querySelectorAll<HTMLElement>('[data-estado-farmacia]').forEach((bloque) => {
    bloque.dataset.abierto = abierto ? 'true' : 'false';
    const texto = bloque.querySelector('[data-estado-etiqueta]');
    if (texto) texto.textContent = etiqueta;
    const cierreNodo = bloque.querySelector('[data-barra-cierre]');
    if (cierreNodo) cierreNodo.textContent = cierre;
    const hastaNodo = bloque.querySelector('[data-estado-hasta]');
    if (hastaNodo) hastaNodo.textContent = hasta;
  });

  document.querySelectorAll<HTMLElement>('[data-estado-farmacia-receta]').forEach((bloque) => {
    bloque.dataset.abierto = abierto ? 'true' : 'false';
    const texto = bloque.querySelector('[data-estado-etiqueta-receta]');
    if (texto) texto.textContent = etiquetaReceta;
    const cierreNodo = bloque.querySelector('[data-barra-cierre]');
    if (cierreNodo) cierreNodo.textContent = cierre;
    const hastaNodo = bloque.querySelector('[data-estado-hasta]');
    if (hastaNodo) hastaNodo.textContent = hasta;
  });

  const hoy = partesEnZona(config.zonaHoraria).dia;
  document.querySelectorAll<HTMLElement>('[data-horario-dia]').forEach((fila) => {
    fila.classList.toggle('is-hoy', fila.dataset.horarioDia === hoy);
  });
}
