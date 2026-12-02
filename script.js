function loop() 
{
    const loopiss = document.getElementById('loopiss');
    const loopabc = document.getElementById('loopabc');
    const looplondon = document.getElementById('looplondon');
    const loopmusik = document.getElementById('loopmusik');
    const loopparis = document.getElementById('loopparis');
    const loopprepress = document.getElementById('loopprepress');
    const loopvorprojekt = document.getElementById('loopvorprojekt');
    const ISSES = document.getElementById('ISSES');
    const ABC = document.getElementById('ABC');
    const London = document.getElementById('London');
    const Musik = document.getElementById('Musik');
    const Paris = document.getElementById('Paris');
    const Prepress = document.getElementById('Prepress');
    const Zeit = document.getElementById('Zeit');
    const boni = document.getElementById('boni');

    let speed = 1;
    let middleY = window.innerHeight / 2;
    let middleX = window.innerWidth / 2;

    
    let loopissx = loopiss.style.left ? parseInt(loopiss.style.left.replace('px','')): 676;
    if(loopissx > window.innerWidth+300) {
        loopissx -= document.documentElement.scrollWidth; 
    }

    if (middleX - loopissx < 100 && middleX - loopissx > -100) {
        loopiss.style.width = "400px";
        loopiss.style.top = `${middleY}px`;
        loopiss.style.left = `${middleX}px`;
        loopiss.style.height = "400px";
        ISSES.style.transform = "rotate(0deg)";
        speed = 1;
    }else{
        loopiss.style.width = "200px";
        loopiss.style.top = `200px`;
        loopiss.style.left = `${loopissx}px`;
        loopiss.style.height = "200px";
        ISSES.style.transform = "rotate(7.25deg)";
        speed = 2;
    
    }
        loopissx += speed;
        loopiss.style.left = `${loopissx}px`;

    let loopabcx = loopabc.style.left ? parseInt(loopabc.style.left.replace('px','')): 4480;
     if(loopabcx > window.innerWidth+300) {
        loopabcx -= document.documentElement.scrollWidth; 
    }
   
    
        loopabcx += speed;
        loopabc.style.left = `${loopabcx}px`;
    

    let looplondonx = looplondon.style.left ? parseInt(looplondon.style.left.replace('px','')): 1458;
     if(looplondonx > window.innerWidth+300) {
        looplondonx -= document.documentElement.scrollWidth; 
    }
        looplondonx += speed;
        looplondon.style.left = `${looplondonx}px`;

    let loopmusikx = loopmusik.style.left ? parseInt(loopmusik.style.left.replace('px','')): 920;
     if(loopmusikx > window.innerWidth+300) {
        loopmusikx -= document.documentElement.scrollWidth; 
    }
        loopmusikx += speed;
        loopmusik.style.left = `${loopmusikx}px`;

    let loopparisx = loopparis.style.left ? parseInt(loopparis.style.left.replace('px','')): 400;
     if(loopparisx > window.innerWidth+300) {
        loopparisx -= document.documentElement.scrollWidth; 
    }
    if (middleX - loopparisx < 100 && middleX - loopparisx > -100) {
        loopparis.style.width = "400px";
        loopparis.style.top = `${middleY}px`;
        loopparis.style.left = `${middleX}px`;
        loopparis.style.height = "400px";
        Paris.style.transform = "rotate(0deg)";
        speed = 1;
    }else{
        loopparis.style.width = "200px";
        loopparis.style.top = `600px`;
        loopparis.style.left = `${loopparisx}px`;
        loopparis.style.height = "200px";
        Paris.style.transform = "rotate(25.25deg)";
        speed = 2;
    
    }
        loopparisx += speed;
        loopparis.style.left = `${loopparisx}px`;

    let loopprepressx = loopprepress.style.left ? parseInt(loopprepress.style.left.replace('px','')): 3136;
     if(loopprepressx > window.innerWidth+300) {
        loopprepressx -= document.documentElement.scrollWidth; 
    }
    if (middleX - loopprepressx < 100 && middleX - loopprepressx > -100) {
        loopprepress.style.width = "400px";
        loopprepress.style.top = `${middleY}px`;
        loopprepress.style.left = `${middleX}px`;
        loopprepress.style.height = "400px";
        Prepress.style.transform = "rotate(0deg)";
        speed = 1;
    }else{
        loopprepress.style.width = "200px";
        loopprepress.style.top = `700px`;
        loopprepress.style.left = `${loopprepressx}px`;
        loopiss.style.height = "200px";
        Prepress.style.transform = "rotate(-47.84deg)";
        speed = 2;
    
    }
        loopprepressx += speed;
        loopprepress.style.left = `${loopprepressx}px`;

    let loopvorprojektx = loopvorprojekt.style.left ? parseInt(loopvorprojekt.style.left.replace('px','')): 3859;
     if(loopvorprojektx > window.innerWidth+300) {
        loopvorprojektx -= document.documentElement.scrollWidth; 
    }


        loopvorprojektx += speed;
        loopvorprojekt.style.left = `${loopvorprojektx}px`;
}

    setInterval(loop, 1);
