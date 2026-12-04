import { initAudioPlayer } from "./audio-player.js"

const albums = [
  {
    id: "frijolhop",
    title: "Frijol con Hop",
    artist: "Leinad Odreiuqzi",
    year: "2026",
    image: "assets/lausGod.jpg",
    audio: "assets/frijolhop.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "petite-house",
    title: "Petite House",
    artist: "Leinad Odreiuqzi",
    year: "2026",
    image: "assets/lausGod.jpg",
    audio: "assets/petite-House.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "empty-noise",
    title: "Empty Noise",
    artist: "Leinad Odreiuqzi",
    year: "2026",
    image: "assets/lausGod.jpg",
    audio: "assets/empty-noise.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "Fincacho",
    title: "Fincacho",
    artist: "Leinad Odreiuqzi",
    year: "2025",
    image: "assets/fincacho.png",
    audio: "assets/Ficancho.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "jogo",
    title: "Jogo",
    artist: "Leinad Odreiuqzi",
    year: "2025",
    image: "assets/cavendish.png",
    audio: "assets/Jogo-No-terminado.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "ending",
    title: "Ending",
    artist: "Leinad Odreiuqzi",
    year: "2025",
    image: "assets/cavendish.png",
    audio: "assets/ending.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "mainhouse",
    title: "Mainhouse",
    artist: "Leinad Odreiuqzi",
    year: "2025",
    image: "assets/cavendish.png",
    audio: "assets/MainHouse.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "cumbion-no-terminado",
    title: "Cumbion No Terminado",
    artist: "Leinad Odreiuqzi",
    year: "2025",
    image: "assets/cavendish.png",
    audio: "assets/cumbion-No-terminado.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "drophouse",
    title: "Drophouse",
    artist: "Leinad Odreiuqzi",
    year: "2024",
    image: "assets/drophouse.png",
    audio: "assets/DropHouse.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "finalwave",
    title: "Final wave",
    artist: "Leinad Odreiuqzi",
    year: "2024",
    image: "assets/drophouse.png",
    audio: "assets/FinalWave.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "hopconhip",
    title: "Hop con Hip",
    artist: "Leinad Odreiuqzi",
    year: "2024",
    image: "assets/drophouse.png",
    audio: "assets/HopConHip.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "me_tal",
    title: "ME__TAL__",
    artist: "Leinad Odreiuqzi",
    year: "2024",
    image: "assets/drophouse.png",
    audio: "assets/ME__TAL__.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "coordenadabeatloop",
    title: "Coordenada beat loop",
    artist: "Leinad Odreiuqzi",
    year: "2024",
    image: "assets/drophouse.png",
    audio: "assets/CoordenadaBeatLoop.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "sintitulo",
    title: "Sin titulo",
    artist: "Leinad Odreiuqzi",
    year: "2024",
    image: "assets/drophouse.png",
    audio: "assets/Sintitulo.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "50",
    title: "50",
    artist: "Leinad Odreiuqzi",
    year: "2023",
    image: "assets/drophouse.png",
    audio: "assets/50.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "laniakea",
    title: "Laniakea",
    artist: "Leinad Odreiuqzi",
    year: "2021",
    image: "assets/LaniakeaPortada.png",
    audio: "assets/laniakea.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "intro",
    title: "Intro",
    artist: "Leinad Odreiuqzi",
    year: "2020",
    image: "assets/LaniakeaPortada.png",
    audio: "assets/Intro.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "outro",
    title: "Outro",
    artist: "Leinad Odreiuqzi",
    year: "2020",
    image: "assets/LaniakeaPortada.png",
    audio: "assets/Outro.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "hiphopeast",
    title: "Hip Hop east",
    artist: "Leinad Odreiuqzi",
    year: "2020",
    image: "assets/LaniakeaPortada.png",
    audio: "assets/HipHopEAst.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
  {
    id: "hiphopbasic",
    title: "Hip Hop Basic",
    artist: "Leinad Odreiuqzi",
    year: "2020",
    image: "assets/LaniakeaPortada.png",
    audio: "assets/BeatBasic.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
]

const bestBeats = [
  {
    id: "laniakea",
    title: "Laniakea",
    artist: "Leinad Odreiuqzi",
    year: "2021",
    image: "assets/LaniakeaPortada.png",
    audio: "assets/laniakea.mp3",
    description:
      "Un viaje sonoro épico que combina elementos atmosféricos con ritmos profundos, inspirado en el supercúmulo galáctico.",
  },
  {
    id: "drophouse",
    title: "Drophouse",
    artist: "Leinad Odreiuqzi",
    year: "2024",
    image: "assets/drophouse.png",
    audio: "assets/DropHouse.mp3",
    description: "Un beat energético con influencias house y elementos de drop que te harán mover el cuerpo sin parar.",
  },
  {
    id: "ending",
    title: "Ending",
    artist: "Leinad Odreiuqzi",
    year: "2025",
    image: "assets/cavendish.png",
    audio: "assets/ending.mp3",
    description: "Este beat fue creado con inspiración lo-fi, tiene 82 BPM y un bajo profundo.",
  },
]

function coverImage(beat, featured = false) {
  const base = beat.image.slice(0, beat.image.lastIndexOf("."))
  const size = featured ? 300 : 200
  return `<img src="${base}-300.webp" srcset="${base}-300.webp 300w, ${base}-600.webp 600w"
    sizes="${size}px" width="${size}" height="${size}" loading="lazy"
    alt="${beat.title} - ${beat.artist}">`
}

function createBestBeat(bestbeat) {
  return `
  <div class="best-beat-container">
    <div class="beat-image">
      ${coverImage(bestbeat, true)}
    </div>
    <div class="beat-info">
      <h3 class="beat-name">${bestbeat.title}</h3>
      <p class="beat-description">${bestbeat.description}</p>
      <div class="custom-audio-player">
        <audio preload="none" src="${bestbeat.audio}">
          Tu navegador no soporta audio.
        </audio>
        <div class="player-controls">
          <button class="play-btn" aria-label="Reproducir/Pausar">
            <span class="play-icon">▶</span>
            <span class="pause-icon">❚❚</span>
          </button>
          <div class="progress-container">
            <div class="progress-bar">
              <div class="progress"></div>
            </div>
            <div class="time-display">
              <span class="current-time">0:00</span> / <span class="duration">0:00</span>
            </div>
          </div>
          <button class="mute-btn" aria-label="Silenciar/Activar sonido">
            <span class="volume-icon">🔊</span>
            <span class="mute-icon">🔇</span>
          </button>
          <input type="range" class="volume-slider" aria-label="Volumen" min="0" max="1" step="0.01" value="1">
        </div>
      </div>
    </div>
  </div>`
}

function createAlbumHTML(album) {
  return `
    <article class="album" id="${album.id}">
      ${coverImage(album)}
      <div class="card-header">
        <h3>${album.title}</h3>
        <p>${album.artist}</p>
        <p>${album.year}</p>
        <button class="toggle-btn" aria-expanded="false">Ver más</button>
      </div>
      <div class="card-content" inert>
        <div class="card-content-inner">
          <p>${album.description}</p>
          <div class="custom-audio-player">
            <audio preload="none" src="${album.audio}">
              Tu navegador no soporta audio.
            </audio>
            <div class="player-controls">
              <button class="play-btn" aria-label="Reproducir/Pausar">
                <span class="play-icon">▶</span>
                <span class="pause-icon">❚❚</span>
              </button>
              <div class="progress-container">
                <div class="progress-bar">
                  <div class="progress"></div>
                </div>
                <div class="time-display">
                  <span class="current-time">0:00</span> / <span class="duration">0:00</span>
                </div>
              </div>
              <button class="mute-btn" aria-label="Silenciar/Activar sonido">
                <span class="volume-icon">🔊</span>
                <span class="mute-icon">🔇</span>
              </button>
              <input type="range" class="volume-slider" aria-label="Volumen" min="0" max="1" step="0.01" value="1">
            </div>
          </div>
        </div>
      </div>
    </article>
    `
}

function initAudioPlayers() {
  document.querySelectorAll(".custom-audio-player").forEach((player) => {
    if (player.dataset.initialized === "true") return
    initAudioPlayer(player)
    player.dataset.initialized = "true"
  })
}

// Variables para la paginación
const ALBUMS_PER_PAGE = 8;
let currentPage = 1;
let displayedAlbums = 0;
let documentToggleListenerAdded = false;

function renderAlbums() {
  const albumList = document.querySelector(".album-list");
  if (!albumList) return;

  // Limpiar solo si es la primera página
  if (currentPage === 1) {
    albumList.innerHTML = "";
  }

  // Calcular índices de los álbumes a mostrar
  const startIndex = (currentPage - 1) * ALBUMS_PER_PAGE;
  const endIndex = startIndex + ALBUMS_PER_PAGE;
  const albumsToShow = albums.slice(startIndex, endIndex);

  // Agregar los álbumes de la página actual
  albumsToShow.forEach((album) => {
    albumList.insertAdjacentHTML("beforeend", createAlbumHTML(album));
    displayedAlbums++;
  });

  // Inicializar reproductores de audio
  initAudioPlayers();
  setupToggleButtons();

  // Agregar o actualizar el botón de carga
  updateLoadMoreButton(albumList);
}

function updateLoadMoreButton(container) {
  // Eliminar el botón anterior si existe
  const existingButton = document.getElementById('load-more-button');
  if (existingButton) {
    existingButton.remove();
  }

  // Verificar si hay más álbumes por mostrar
  if (displayedAlbums < albums.length) {
    const loadMoreButton = document.createElement('button');
    loadMoreButton.id = 'load-more-button';
    loadMoreButton.className = 'load-more-button';
    loadMoreButton.textContent = 'Cargar más';
    loadMoreButton.addEventListener('click', () => {
      currentPage++;
      renderAlbums();
      container.children[(currentPage - 1) * ALBUMS_PER_PAGE]?.querySelector(".toggle-btn")?.focus();
    });

    container.insertAdjacentElement('afterend', loadMoreButton);
  }
}

function setCardExpanded(content, expanded) {
  const button = content.closest(".album").querySelector(".toggle-btn")
  const audio = content.querySelector("audio")
  content.classList.toggle("expanded", expanded)
  content.inert = !expanded
  button.setAttribute("aria-expanded", String(expanded))
  button.textContent = expanded ? "Ver menos" : "Ver más"
  if (expanded && audio.preload === "none") audio.preload = "metadata"
  if (!expanded) audio.pause()
}

function setupToggleButtons() {
  document.querySelectorAll(".toggle-btn").forEach((button) => {
    if (button.dataset.listenerAdded === "true") return

    button.addEventListener("click", (e) => {
      e.stopPropagation()
      const cardContent = button.closest(".album").querySelector(".card-content")
      const isExpanding = !cardContent.classList.contains("expanded")

      if (isExpanding) {
        document.querySelectorAll(".card-content.expanded").forEach((expandedContent) => {
          if (expandedContent !== cardContent) {
            setCardExpanded(expandedContent, false)
          }
        })
      }

      setCardExpanded(cardContent, isExpanding)
    })

    button.dataset.listenerAdded = "true"
  })

  if (!documentToggleListenerAdded) {
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".album")) {
        document.querySelectorAll(".card-content.expanded").forEach((content) => {
          setCardExpanded(content, false)
        })
      }
    })
    documentToggleListenerAdded = true
  }
}

// SLIDER NAVEGACIÓN CÍCLICA SUAVE
function initBestBeatsSlider() {
  const track = document.querySelector(".slider-track")
  const dotsContainer = document.querySelector(".slider-dots")
  const prevBtn = document.querySelector(".slider-arrow.prev")
  const nextBtn = document.querySelector(".slider-arrow.next")

  if (!track || !dotsContainer || !prevBtn || !nextBtn) return

  let currentIndex = 0
  const slider = track.closest(".best-beat")

  // Crear slides dinámicamente
  function createSlides() {
    track.innerHTML = ""
    dotsContainer.innerHTML = ""

    bestBeats.forEach((beat, index) => {
      // Crear slide
      const slide = document.createElement("div")
      slide.className = "best-beat-slide"
      slide.innerHTML = createBestBeat(beat)
      track.appendChild(slide)

      // Crear dot
      const dot = document.createElement("button")
      dot.className = "slider-dot"
      dot.setAttribute("aria-label", `Ir al beat ${index + 1}`)
      dot.addEventListener("click", () => goToSlide(index))
      dotsContainer.appendChild(dot)
    })

    initAudioPlayers()
    updateSlider()
  }

  // Actualizar slider con animación suave
  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`
    Array.from(track.children).forEach((slide, index) => {
      slide.inert = index !== currentIndex
      if (slide.inert) slide.querySelector("audio").pause()
    })

    // Actualizar dots
    document.querySelectorAll(".slider-dot").forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex)
    })


  }

  // Navegación cíclica mejorada
  function goToSlide(index) {

    // Navegación cíclica
    if (index < 0) {
      currentIndex = bestBeats.length - 1
    } else if (index >= bestBeats.length) {
      currentIndex = 0
    } else {
      currentIndex = index
    }

    updateSlider()
  }

  // Event listeners para las flechas
  prevBtn.addEventListener("click", () => {
    goToSlide(currentIndex - 1)
  })

  nextBtn.addEventListener("click", () => {
    goToSlide(currentIndex + 1)
  })

  // Navegación con teclado
  slider.addEventListener("keydown", (e) => {
    if (e.target.closest(".custom-audio-player")) return
    if (e.key === "ArrowLeft") {
      goToSlide(currentIndex - 1)
    } else if (e.key === "ArrowRight") {
      goToSlide(currentIndex + 1)
    }
  })

  // Soporte para gestos táctiles (swipe)
  let startX = 0
  let endX = 0

  track.addEventListener("touchstart", (e) => {
    if (e.target.closest(".custom-audio-player")) return
    startX = e.touches[0].clientX
  })

  track.addEventListener("touchend", (e) => {
    if (e.target.closest(".custom-audio-player")) return
    endX = e.changedTouches[0].clientX
    handleSwipe()
  })

  function handleSwipe() {
    const swipeThreshold = 50
    const diff = startX - endX

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        // Swipe left - next slide
        goToSlide(currentIndex + 1)
      } else {
        // Swipe right - previous slide
        goToSlide(currentIndex - 1)
      }
    }
  }

  // Inicializar
  createSlides()
  const heroButton = document.querySelector(".hero-play")
  const featuredSlide = track.children[0]
  const featuredAudio = featuredSlide.querySelector("audio")
  const syncHeroButton = () => {
    heroButton.textContent = featuredAudio.paused ? "Escuchar Laniakea" : "Pausar Laniakea"
  }
  featuredAudio.addEventListener("play", syncHeroButton)
  featuredAudio.addEventListener("pause", syncHeroButton)
  featuredAudio.addEventListener("ended", syncHeroButton)
  heroButton.addEventListener("click", () => {
    goToSlide(0)
    featuredSlide.querySelector(".play-btn").click()
  })
}

// Inicializar cuando el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
  initBestBeatsSlider()
  renderAlbums()
})
