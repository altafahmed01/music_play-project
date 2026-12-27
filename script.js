const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

const audio = document.getElementById('audio');
const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume');

// Song List / Playlist
const songs = [
  {
    name: 'SoundHelix-Song-1',
    title: 'Electronic Groove',
    artist: 'SoundHelix'
  },
  {
    name: 'SoundHelix-Song-2',
    title: 'Ambient Breeze',
    artist: 'SoundHelix'
  },
  {
    name: 'SoundHelix-Song-3',
    title: 'Retro Wave',
    artist: 'SoundHelix'
  }
];

let songIndex = 0;

// Load initial song details
loadSong(songs[songIndex]);

function loadSong(song) {
  title.innerText = song.title;
  artist.innerText = song.artist;
  audio.src = `[link removed]{song.name}.mp3`;
}

function playSong() {
  playBtn.innerHTML = '&#10074;&#10074;'; // Pause icon
  audio.play();
}

function pauseSong() {
  playBtn.innerHTML = '&#9654;'; // Play icon
  audio.pause();
}

function prevSong() {
  songIndex--;
  if (songIndex < 0) {
    songIndex = songs.length - 1;
  }
  loadSong(songs[songIndex]);
  playSong();
}

function nextSong() {
  songIndex++;
  if (songIndex > songs.length - 1) {
    songIndex = 0;
  }
  loadSong(songs[songIndex]);
  playSong();
}

function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  // Calculate display time
  if (duration) {
    const durMinutes = Math.floor(duration / 60);
    let durSeconds = Math.floor(duration % 60);
    if (durSeconds < 10) durSeconds = `0${durSeconds}`;
    durationEl.innerText = `${durMinutes}:${durSeconds}`;
  }

  const currentMinutes = Math.floor(currentTime / 60);
  let currentSeconds = Math.floor(currentTime % 60);
  if (currentSeconds < 10) currentSeconds = `0${currentSeconds}`;
  currentTimeEl.innerText = `${currentMinutes}:${currentSeconds}`;
}

function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}

// Event Listeners
playBtn.addEventListener('click', () => {
  const isPlaying = !audio.paused;
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', nextSong); // Autoplay next song

progressContainer.addEventListener('click', setProgress);

volumeSlider.addEventListener('input', (e) => {
  audio.volume = e.target.value;
});