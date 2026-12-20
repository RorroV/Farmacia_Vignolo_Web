import { actualizarEstadoHorario } from './horario';
import './cabecera';

document.documentElement.classList.add('js-ready');
actualizarEstadoHorario();
window.setInterval(actualizarEstadoHorario, 60_000);
