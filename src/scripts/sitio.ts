import { actualizarEstadoHorario } from './horario';
import './cabecera';

document.documentElement.classList.add('js-ready');
actualizarEstadoHorario();

const estadoInicio = document.querySelector<HTMLButtonElement>('[data-ir-contacto]');
const movil = window.matchMedia('(max-width: 820px)');

function sincronizarEstadoContacto() {
  if (!estadoInicio) return;
  const activo = movil.matches && estadoInicio.dataset.abierto === 'false';
  estadoInicio.disabled = !activo;
  if (activo) estadoInicio.setAttribute('aria-label', 'Cerrado ahora. Ir a contacto');
  else estadoInicio.removeAttribute('aria-label');
}

sincronizarEstadoContacto();
movil.addEventListener('change', sincronizarEstadoContacto);
window.setInterval(() => {
  actualizarEstadoHorario();
  sincronizarEstadoContacto();
}, 60_000);

estadoInicio?.addEventListener('click', () => {
  if (estadoInicio.disabled) return;
  const contacto = document.getElementById('contacto');
  if (!contacto) return;
  const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  contacto.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
});
