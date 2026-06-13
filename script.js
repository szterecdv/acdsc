document.addEventListener("DOMContentLoaded", function () {
    
    // === 1. GÖRGETÉSI BEÚSZÓ ANIMÁCIÓ ===
    const animaciosElemek = document.querySelectorAll('.anim-elem');

    if (animaciosElemek.length > 0) {
        const figyelatGorgetest = new IntersectionObserver((beolvasottElemek) => {
            beolvasottElemek.forEach(elem => {
                if (elem.isIntersecting) {
                    elem.target.classList.add('anim-lathato');
                    figyelatGorgetest.unobserve(elem.target);
                }
            });
        }, { threshold: 0.1 });

        animaciosElemek.forEach(elem => {
            figyelatGorgetest.observe(elem);
        });
    }


    // === 2. INTERAKTÍV 3D KÁRTYA LEBEGÉS ===
    const kartyak = document.querySelectorAll('#kartya-iroda, #kartya-maganhaz, #kartya-ablak, #kartya-reluxa');
    
    if (kartyak.length > 0) {
        kartyak.forEach(kartya => {
            kartya.addEventListener('mousemove', (e) => {
                const kártyaAdatok = kartya.getBoundingClientRect();
                const x = e.clientX - kártyaAdatok.left;
                const y = e.clientY - kártyaAdatok.top;
                const xKozep = x - kártyaAdatok.width / 2;
                const yKozep = y - kártyaAdatok.height / 2;
                const dolesX = (yKozep / (kártyaAdatok.height / 2)) * -12;
                const dolesY = (xKozep / (kártyaAdatok.width / 2)) * 12;
                
                kartya.style.transform = `rotateX(${dolesX}deg) rotateY(${dolesY}deg) translateY(-5px)`;
            });

            kartya.addEventListener('mouseleave', () => {
                kartya.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0)';
                kartya.style.transition = 'transform 0.5s ease';
            });
            
            kartya.addEventListener('mouseenter', () => {
                kartya.style.transition = 'none';
            });
        });
    }


    // === 3. FELUGRÓ MODAL ABLAKOK KEZELÉSE ===
    const modalGombok = document.querySelectorAll('.szolg-gomb');
    const bezarGombok = document.querySelectorAll('.modal-bezar');
    const modalHatterek = document.querySelectorAll('.modal-hatter');

    if (modalGombok.length > 0) {
        modalGombok.forEach(gomb => {
            gomb.addEventListener('click', () => {
                const modalId = gomb.getAttribute('data-modal');
                const celModal = document.getElementById(modalId);
                if (celModal) {
                    celModal.classList.add('aktiv');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        bezarGombok.forEach(gomb => {
            gomb.addEventListener('click', () => {
                gomb.closest('.modal-hatter').classList.remove('aktiv');
                document.body.style.overflow = 'auto';
            });
        });

        modalHatterek.forEach(hatter => {
            hatter.addEventListener('click', (e) => {
                if (e.target === hatter) {
                    hatter.classList.remove('aktiv');
                    document.body.style.overflow = 'auto';
                }
            });
        });
    }


    // === 4. AUTOMATIKUS SABLON KITÖLTŐ A KAPCSOLAT OLDALON ===
    const uzenetMezo = document.getElementById('uzenet-mezo');
    
    if (uzenetMezo) {
        // Leolvassuk az URL-ből a ?szolg= értéket
        const urlParameterek = new URLSearchParams(window.location.search);
        const kivalasztottSzolgaltatas = urlParameterek.get('szolg');

        // Sablon szövegek meghatározása témák szerint
        if (kivalasztottSzolgaltatas === 'iroda') {
            uzenetMezo.value = "Tisztelt Családi Tisztaság!\n\nSzeretnék ajánlatot kérni irodatakarításra.\n\nAz iroda hozzávetőleges mérete (nm): \nMilyen gyakorisággal lenne szükség a takarításra? (pl. napi, heti 2 alkalom): \nEgyéb megjegyzés: ";
        } 
        else if (kivalasztottSzolgaltatas === 'maganhaz') {
            uzenetMezo.value = "Tisztelt Családi Tisztaság!\n\nSzeretnék ajánlatot kérni magánház / lakás takarítására.\n\nAz ingatlan alapterülete (nm): \nSzobák száma: \nKért szolgáltatás típusa (pl. heti rendszeres, alkalmi nagytakarítás): ";
        } 
        else if (kivalasztottSzolgaltatas === 'ablak') {
            uzenetMezo.value = "Tisztelt Családi Tisztaság!\n\nSzeretnék ajánlatot kérni ablaktisztításra.\n\nKb. hány darab vagy mekkora felületű ablakról lenne szó?: \nSzükséges-e a keretek és redőnyök lemosása is?: Igen / Nem\nMegközelíthetőség (pl. családi ház, emeleti lakás): ";
        } 
        else if (kivalasztottSzolgaltatas === 'reluxa') {
            uzenetMezo.value = "Tisztelt Családi Tisztaság!\n\nSzeretnék ajánlatot kérni reluxa / árnyékoló tisztítására.\n\nKörülbelül hány darab árnyékolóról van szó?: \nTípusa (pl. belső reluxa, külső zsaluzia, szalagfüggöny): ";
        }
    }
});