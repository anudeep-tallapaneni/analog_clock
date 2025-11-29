setInterval(() => {
    d=new Date();
    htime=d.getHours();
    mtime=d.getMinutes();
    stime=d.getSeconds();
    day=d.getDate();
    month=d.getMonth();
    year=d.getFullYear();
    hrotation=30*htime+(mtime/2);
    mrotation=6*mtime;
    srotation=6*stime;
    hour.style.transform=`rotate(${hrotation}deg)`;
    minute.style.transform=`rotate(${mrotation}deg)`;
    seconds.style.transform=`rotate(${srotation}deg)`;
    let time=document.getElementById('date');
    time.innerHTML=`<p>${day}:${month}:${year}</p>`;
}, 1000);
