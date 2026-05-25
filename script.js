const songs = [
    {
        title: "Dreamers",
        artist: "JungKook",
        src: "songs/song1.mp3",
        cover: "images/song1.png"
    },

    {
        title: "Life Goes On",
        artist: "BTS",
        src: "songs/song2.mp3",
        cover: "images/song2.png"
    },

    {
        title: "Mic Drop",
        artist: "BTS",
        src: "songs/song3.mp3",
        cover: "images/song3.png"
    }
];


const audio = document.getElementById("audio");

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");

const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const volumeSlider = document.getElementById("volume");

const playlist = document.getElementById("playlist");

const autoplay = document.getElementById("autoplay");

let songIndex = 0;
let isPlaying = false;

function loadSong(song){

    title.innerText = song.title;
    artist.innerText = song.artist;

    audio.src = song.src;
    cover.src = song.cover;

    updatePlaylistUI();
}


function playSong(){

    isPlaying = true;

    audio.play();

    playBtn.innerHTML =
        '<i class="fas fa-pause"></i>';
}


function pauseSong(){

    isPlaying = false;

    audio.pause();

    playBtn.innerHTML =
        '<i class="fas fa-play"></i>';
}


function nextSong(){

    songIndex++;

    if(songIndex > songs.length - 1){
        songIndex = 0;
    }

    loadSong(songs[songIndex]);

    playSong();
}

function prevSong(){

    songIndex--;

    if(songIndex < 0){
        songIndex = songs.length - 1;
    }

    loadSong(songs[songIndex]);

    playSong();
}

function updateProgress(e){

    const { duration, currentTime } = e.srcElement;

    const progressPercent =
        (currentTime / duration) * 100;

    progress.style.width =
        `${progressPercent}%`;

    let currentMinutes =
        Math.floor(currentTime / 60);

    let currentSeconds =
        Math.floor(currentTime % 60);

    if(currentSeconds < 10){
        currentSeconds = `0${currentSeconds}`;
    }

    currentTimeEl.innerText =
        `${currentMinutes}:${currentSeconds}`;

    let durationMinutes =
        Math.floor(duration / 60);

    let durationSeconds =
        Math.floor(duration % 60);

    if(durationSeconds < 10){
        durationSeconds = `0${durationSeconds}`;
    }

    if(durationSeconds){
        durationEl.innerText =
            `${durationMinutes}:${durationSeconds}`;
    }
}

function setProgress(e){

    const width = this.clientWidth;

    const clickX = e.offsetX;

    const duration = audio.duration;

    audio.currentTime =
        (clickX / width) * duration;
}

volumeSlider.addEventListener("input", () => {

    audio.volume = volumeSlider.value;

});

audio.addEventListener("ended", () => {

    if(autoplay.checked){
        nextSong();
    }
    else{
        pauseSong();
    }

});


function createPlaylist(){

    playlist.innerHTML = "";

    songs.forEach((song, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${song.title}</strong><br>
            <small>${song.artist}</small>
        `;

        li.addEventListener("click", () => {

            songIndex = index;

            loadSong(songs[songIndex]);

            playSong();
        });

        playlist.appendChild(li);
    });
}


function updatePlaylistUI(){

    const items = playlist.querySelectorAll("li");

    items.forEach((item, index) => {

        item.classList.remove("active");

        if(index === songIndex){
            item.classList.add("active");
        }
    });
}


playBtn.addEventListener("click", () => {

    if(isPlaying){
        pauseSong();
    }
    else{
        playSong();
    }
});

prevBtn.addEventListener("click", prevSong);

nextBtn.addEventListener("click", nextSong);

audio.addEventListener("timeupdate", updateProgress);

progressContainer.addEventListener("click", setProgress);


loadSong(songs[songIndex]);

createPlaylist();