console.log("Welcome to spotify");
//Intialize the variables
let songIndex = 0;
let audioElement = new Audio('song/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));
    
    let songs = [
        {songName: "HIM & I", filePath: "song/1.mp3", coverPath: "cover1.jpg"},
        {songName: "Warriyo - Mortals (feat. Laura Brehm)", filePath: "song/2.mp3", coverPath: "download (2).jpeg"},
        {songName: "i wanna be yours ", filePath: "song/3.mp3", coverPath: "download (3).jpeg"},
        {songName: "Back in Time", filePath: "song/4.mp3", coverPath: "download (4).jpeg"},
        {songName: "safety Dance", filePath: "song/5.mp3", coverPath: "download(5).png"},
        {songName: "Saiyaara", filePath: "song/6.mp3", coverPath: "download(6).jpeg"},
        {songName: "Haareya", filePath: "song/7.mp3", coverPath: "images (1).jpeg"},
        {songName: "Tera Ban Jaunga", filePath: "song/8.mp3", coverPath: "images.jpeg"},
    
    ];

    //audioElement.play();
    songItems.forEach((element, i) => {
    if (songs[i]) {
        element.getElementsByTagName("img")[0].src = songs[i].coverPath;
        element.getElementsByClassName("songName")[0].innerText = songs[i].songName;

        element.addEventListener("click", () => {
            songIndex = i;
            audioElement.src = songs[songIndex].filePath;
            masterSongName.innerText = songs[songIndex].songName;
            audioElement.currentTime = 0;
            audioElement.play();

            masterPlay.classList.remove("fa-circle-play");
            masterPlay.classList.add("fa-circle-pause");
        });
    }
});
    /*songItems.forEach((element, i) => {
    if (songs[i]) {
        element.getElementsByTagName("img")[0].src = songs[i].coverPath;
        element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
    }
});*/
    //songItems.forEach((element, i)=>{
       // element.getElementsByTagName("img")[0].src = songs[i].coverPath;
       // element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
    //})

    //Handle play/pause click

    document.addEventListener('click', (e) => {

    if (e.target.closest('#masterPlay')) {

        if (audioElement.paused || audioElement.currentTime <= 0) {

            audioElement.play();

            masterPlay.classList.remove('fa-circle-play');
            masterPlay.classList.add('fa-circle-pause');

        } else {

            audioElement.pause();

            masterPlay.classList.remove('fa-circle-pause');
            masterPlay.classList.add('fa-circle-play');
        }
    }
});
    /*masterPlay.addEventListener('click', ()=>{
        if(audioElement.paused || audioElement.currentTime<=0){
            audioElement.play();
            masterPlay.classList.remove('fa-circle-play');
            masterPlay.classList.add('fa-circle-pause');
        }
        else{
            audioElement.pause();
            masterPlay.classList.remove('fa-circle-pause');
            masterPlay.classList.add('fa-circle-play');
        }
        }
    )*/
    //Listen to events

    audioElement.addEventListener('timeupdate', ()=>{
        //update Seekbar
        progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
        myProgressBar.value = progress;
    })


    myProgressBar.addEventListener('change', ()=>{
        audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
    })


    const makeAllPlays = ()=>{
        Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
            element.classList.remove('fa-circle-pause');
            element.classList.add('fa-circle-play');
        })  
    }
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.addEventListener('click', (e)=>{
            makeAllPlays(); 
            songIndex = parseInt(e.target.id);
            e.target.classList.remove('fa-circle-play');
            e.target.classList.add('fa-circle-pause');
            //audioElement.src = `song/${songIndex+1}.mp3`;
            audioElement.src=songs[songIndex].filePath;
            masterSongName.innerText = songs[songIndex].songName;
            audioElement.currentTime = 0;
            audioElement.play();
            masterPlay.classList.remove('fa-circle-play');
            masterPlay.classList.add('fa-circle-pause');
        })
    })

    document.getElementById('next').addEventListener('click', ()=>{
        if(songIndex>=4){
            songIndex = 0
        }
        else{
            songIndex += 1;
        }
        //audioElement.src = `song/${songIndex+1}.mp3`;
        audioElement.src=songs[songIndex].filePath;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
    })

    document.getElementById('previous').addEventListener('click', ()=>{
        if(songIndex<=0){
            songIndex = 0   
        }
        else{
            songIndex -= 1;
        }
       // audioElement.src = `song/${songIndex+1}.mp3`;
        audioElement.src=songs[songIndex].filePath;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;   
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
    })
  