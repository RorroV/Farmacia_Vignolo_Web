import { estaAbierto, type HorariosSemana } from '../lib/horarios';

type ConfigHorario = {
  zonaHoraria: string;
  horarios: HorariosSemana;
  abiertoEtiqueta: string;
  cerradoEtiqueta: string;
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

  document.querySelectorAll<HTMLElement>('[data-estado-farmacia]').forEach((bloque) => {
    bloque.dataset.abierto = abierto ? 'true' : 'false';
    const texto = bloque.querySelector('[data-estado-etiqueta]');
    if (texto) texto.textContent = etiqueta;
  });
}
