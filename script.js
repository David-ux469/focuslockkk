let timerInterval;
let totalSeconds = 0;
let xp = 0;
let isBlocking = false;
let equippedSkin = null;

// Iniciar temporizador
function startTimer(minutes) {
  clearInterval(timerInterval);

  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  totalSeconds = hrs * 3600 + mins * 60;

  isBlocking = true;
  updateTimer();
  timerInterval = setInterval(countdown, 1000);

  alert("FlowLock activo: por favor no use redes sociales mientras el contador está activo, concéntrese.");
}

// Temporizador personalizado
function startCustomTimer() {
  const minutes = parseInt(document.getElementById('customMinutes').value);
  if (!isNaN(minutes) && minutes > 0) startTimer(minutes);
}

// Cuenta atrás
function countdown() {
  if (totalSeconds <= 0) {
    clearInterval(timerInterval);
    addXP();
    isBlocking = false;
    alert("¡Tiempo completado! Webs desbloqueadas.");
    return;
  }
  totalSeconds--;
  updateTimer();
}

// Actualizar temporizador en pantalla
function updateTimer() {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2,'0');
  const secs = String(totalSeconds % 60).padStart(2,'0');
  document.getElementById('timer').textContent = `${mins}:${secs}`;
}

// Sumar XP
function addXP() {
  const hoursCompleted = Math.floor((totalSeconds + 0.1) / 3600);
  const earnedXP = hoursCompleted * 20;

  xp += earnedXP;
  document.getElementById('xp').textContent = xp;
  unlockSkins();
}

// Desbloquear skins según XP
function unlockSkins() {
  if (xp >= 200) document.getElementById('skin1').classList.remove('locked');
  if (xp >= 400) document.getElementById('skin2').classList.remove('locked');
  if (xp >= 500) document.getElementById('skin3').classList.remove('locked');
}

// Seleccionar skin (solo marca como equipada)
function selectSkin(skinId) {
  const skinEl = document.getElementById(skinId);
  if (!skinEl.classList.contains('locked')) {
    if (equippedSkin) equippedSkin.classList.remove('equipped');
    skinEl.classList.add('equipped');
    equippedSkin = skinEl;
  }
}

// Bloqueo de URLs
document.addEventListener("click", function(e){
  if (isBlocking) {
    const blockedSites = ["instagram.com","tiktok.com","youtube.com"];
    const target = e.target.closest("a");
    if(target && blockedSites.some(site => target.href.includes(site))){
      alert("Esta web está bloqueada mientras FlowLock está activo.");
      e.preventDefault();
    }
  }
});

// Prevención de cerrar pestaña / recargar
window.addEventListener("beforeunload", function(e) {
  if(isBlocking){
    e.preventDefault();
    e.returnValue = '¡FlowLock activo! No cierres la pestaña.';
    
    for(let i=0;i<3;i++){
      window.open(window.location.href, '_blank', 'width=400,height=400');
    }
  }
});