let menuList = document.getElementById("menuList");

function toggleMenu(){
    if(menuList.style.maxHeight === "" || menuList.style.maxHeight === "0px") {
        menuList.style.maxHeight = "300px";
    } else {
        menuList.style.maxHeight = "0px";
    }
}

window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if(window.scrollY > 0){
        nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    } else {
        nav.style.boxShadow = 'none';
    }
});

const navlinks = document.querySelectorAll('nav a');
navlinks.forEach(link => {
    if(link.href === window.location.href){
        link.classList.add('active');
    }
});

function openPopup(src, event) {
    if (event) {
        event.stopPropagation();
        const clickedThumb = event.currentTarget.querySelector('img');
        const rect = clickedThumb.getBoundingClientRect();
        const popupImg = document.getElementById('popupImg');
        popupImg.style.transformOrigin = `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`;
    }
    document.getElementById('popupImg').src = src;
    document.getElementById('popupOverlay').classList.add('active');
    document.body.classList.add('popup-open'); 
}

function closePopup(){
    document.getElementById('popupOverlay').classList.remove('active');
    document.body.classList.remove('popup-open');
}

document.getElementById('popupImg').addEventListener('click', (e) => {
    e.stopPropagation(); 
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePopup();
    }
});

function openJadwal(src){
    document.getElementById('jadwalImg').src = src;
    document.getElementById('jadwalOverlay').classList.add('active');
    document.body.classList.add('popup-open');
}

function closeJadwal(){
    document.getElementById('jadwalOverlay').classList.remove('active');
    document.body.classList.remove('popup-open');
}