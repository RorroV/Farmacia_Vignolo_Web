export type FranjaHoraria = { desde: string; hasta: string };

export type HorariosSemana = {
  lunes: FranjaHoraria[];
  martes: FranjaHoraria[];
  miercoles: FranjaHoraria[];
  jueves: FranjaHoraria[];
  viernes: FranjaHoraria[];
  sabado: FranjaHoraria[];
  domingo: FranjaHoraria[];
};

const DIAS: Record<string, keyof HorariosSemana> = {
  Sunday: 'domingo',
  Monday: 'lunes',
  Tuesday: 'martes',
  Wednesday: 'miercoles',
  Thursday: 'jueves',
  Friday: 'viernes',
  Saturday: 'sabado',
};

function minutos(hora: string) {
  const [horas, mins] = hora.split(':').map(Number);
  return horas * 60 + mins;
}

export function partesEnZona(zonaHoraria: string, fecha = new Date()) {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: zonaHoraria,
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(fecha);

  const valor = (tipo: Intl.DateTimeFormatPartTypes) => partes.find((parte) => parte.type === tipo)?.value || '';
  const weekday = valor('weekday');
  const hora = Number(valor('hour'));
  const minuto = Number(valor('minute'));

  return {
    dia: DIAS[weekday],
    minutos: hora * 60 + minuto,
  };
}

export function estaAbierto(horarios: HorariosSemana, zonaHoraria: string, fecha = new Date()) {
  const ahora = partesEnZona(zonaHoraria, fecha);
  if (!ahora.dia) return false;
  return horarios[ahora.dia].some((franja) => ahora.minutos >= minutos(franja.desde) && ahora.minutos < minutos(franja.hasta));
}

function horaVisible(hora: string) {
  const [horas, mins] = hora.split(':');
  return `${Number(horas)}:${mins}`;
}

export function textoFranjas(franjas: FranjaHoraria[]) {
  if (franjas.length === 0) return 'Cerrado';
  return franjas.map((franja) => `${horaVisible(franja.desde)} a ${horaVisible(franja.hasta)} hs`).join(' y ');
}

export function textoFranjasCorto(franjas: FranjaHoraria[]) {
  if (franjas.length === 0) return 'Cerrado';
  return franjas.map((franja) => `${horaVisible(franja.desde)}–${horaVisible(franja.hasta)}`).join(' y ');
}

export function textoHorariosBarra(horarios: HorariosSemana) {
  return `Lun-Vie: ${textoFranjas(horarios.lunes)} | Sáb: ${textoFranjas(horarios.sabado)}`;
}

function franjaActual(horarios: HorariosSemana, zonaHoraria: string, fecha: Date) {
  const ahora = partesEnZona(zonaHoraria, fecha);
  if (!ahora.dia) return undefined;
  return horarios[ahora.dia].find((item) => ahora.minutos >= minutos(item.desde) && ahora.minutos < minutos(item.hasta));
}

export function textoCierreCorto(horarios: HorariosSemana, zonaHoraria: string, fecha = new Date()) {
  const franja = franjaActual(horarios, zonaHoraria, fecha);
  return franja ? `· cierra ${horaVisible(franja.hasta)}` : '';
}

export function textoCierreLargo(horarios: HorariosSemana, zonaHoraria: string, fecha = new Date()) {
  const franja = franjaActual(horarios, zonaHoraria, fecha);
  return franja ? ` · hasta las ${horaVisible(franja.hasta)}` : '';
}
