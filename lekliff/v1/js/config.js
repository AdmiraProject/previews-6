/* Ajustes del sitio */
window.LK = {
  // true: el nombre gigante va sobre la película. false: va en una franja sólida, arriba de la película.
  nombreSobrePelicula: true,
  // Sistema de reservas del restaurante. Vacío = calendario de ejemplo.
  reservas: { es: '', en: '' },
  whatsapp: '523221214935'
};
document.documentElement.classList.add('js');
if (!window.LK.nombreSobrePelicula) document.documentElement.classList.add('franja');
