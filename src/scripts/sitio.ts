import { actualizarEstadoHorario } from './horario';

document.documentElement.classList.add('js-ready');
actualizarEstadoHorario();
window.setInterval(actualizarEstadoHorario, 60_000);
