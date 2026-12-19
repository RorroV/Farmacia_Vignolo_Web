import { useEffect } from 'react';

type Props = {
  whatsappNumero: string;
};

export default function WhatsAppConsult({ whatsappNumero }: Props) {
  useEffect(() => {
    const btns = document.querySelectorAll<HTMLButtonElement>('.btn-consultar-preparado');

    const onClick = (event: Event) => {
      event.preventDefault();
      const btn = event.currentTarget as HTMLButtonElement;
      const nombre = btn.getAttribute('data-nombre') || 'un preparado magistral';
      const categoria = btn.getAttribute('data-categoria') || 'General';
      const texto = `Hola Farmacia Vignolo! Quisiera consultar sobre el preparado: *${nombre}* (${categoria}). ¿Podrían brindarme información y disponibilidad?`;
      window.open(`https://wa.me/${whatsappNumero}?text=${encodeURIComponent(texto)}`, '_blank');
    };

    btns.forEach((btn) => btn.addEventListener('click', onClick));
    return () => btns.forEach((btn) => btn.removeEventListener('click', onClick));
  }, [whatsappNumero]);

  return null;
}
