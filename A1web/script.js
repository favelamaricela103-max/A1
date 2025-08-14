let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Mostrar primera slide al cargar
showSlide(currentSlide);

// Cambiar cada 4 segundos
setInterval(nextSlide, 4000);

const modal = document.getElementById('modal');
const modalContent = document.getElementById('modal-content');
const btns = document.querySelectorAll('.btn-modal');
const spanCerrar = document.querySelector('.cerrar');

// Fotos de referencia por servicio
const mediosServicios = {
  ventanas: [
    { tipo: 'foto', src: 'media/ventanas/ventanas1.jpg' },
    { tipo: 'video', src: 'media/ventanas/videos/ventanas1.mp4' },
    { tipo: 'foto', src: 'media/ventanas/ventanas2.jpg' }
  ],
  patio: [
    { tipo: 'foto', src: 'media/patio/patio1.jpg' },
    { tipo: 'video', src: 'media/patio/videos/patio1.mp4' }
  ],
  electrico: [
    { tipo: 'foto', src: 'media/electrico/electrico1.jpg' },
    { tipo: 'video', src: 'media/electrico/videos/electrico1.mp4' }
  ]
};


btns.forEach(btn => {
    btn.addEventListener('click', () => {
        const servicio = btn.getAttribute('data-servicio');
        modalContent.innerHTML = ''; // Limpiar contenido
        fotosServicios[servicio].forEach(foto => {
            const img = document.createElement('img');
            img.src = foto;
            modalContent.appendChild(img);
        });
        modal.style.display = 'block';
    });
});

// Cerrar modal
spanCerrar.onclick = () => modal.style.display = 'none';
window.onclick = e => { if(e.target == modal) modal.style.display = 'none'; }


const params = new URLSearchParams(window.location.search);
const servicio = params.get('servicio');

const carruselContenedor = document.getElementById('carrusel-contenedor');
const miniaturasDiv = document.getElementById('miniaturas');

let mediosActuales = mediosServicios[servicio] || [];
let indexActual = 0;

// Función para mostrar un medio (foto o video)
function mostrarMedio(i) {
  indexActual = i;
  carruselContenedor.innerHTML = ''; // limpiar

  const medio = mediosActuales[i];
  let elemento;
  if (medio.tipo === 'foto') {
    elemento = document.createElement('img');
    elemento.src = medio.src;
  } else if (medio.tipo === 'video') {
    elemento = document.createElement('video');
    elemento.src = medio.src;
    elemento.controls = true;
  }
  elemento.classList.add('carrusel-contenido');
  carruselContenedor.appendChild(elemento);

  // Resaltar miniatura activa
  document.querySelectorAll('#miniaturas *').forEach((m, idx) => {
    m.classList.toggle('active', idx === i);
  });
}

// Crear miniaturas
mediosActuales.forEach((medio, i) => {
  let mini;
  if (medio.tipo === 'foto') mini = document.createElement('img');
  else if (medio.tipo === 'video') mini = document.createElement('video');
  mini.src = medio.src;
  if (medio.tipo === 'video') mini.muted = true; // para reproducir miniatura sin sonido
  mini.addEventListener('click', () => mostrarMedio(i));
  miniaturasDiv.appendChild(mini);
});

// Inicializar carrusel
if (mediosActuales.length > 0) mostrarMedio(0);

// Botones navegación
document.querySelector('.prev').onclick = () => mostrarMedio((indexActual - 1 + mediosActuales.length) % mediosActuales.length);
document.querySelector('.next').onclick = () => mostrarMedio((indexActual + 1) % mediosActuales.length);
