// JavaScript Document
// Databáze historických motocyklů
const motorcycles = [
    {
        id: "babetta-207",
        title: "Babetta Typ 207",
        category: "babetta",
        years: "1973 – 1983",
        count: "cca 350 000 ks",
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=600", // Ilustrační foto, můžeš nahradit vlastním
        history: "Babetta byla vyvinuta v Považských strojírnách na Slovensku jako nástupce mopedů Stadion. Typ 207 byl revoluční svým zjednodušením – dostal spolehlivé tranzistorové zapalování Tranzimo a upravený design s charakteristickými koly. Vyráběla se pro domácí trh i masivní export na západ (např. do USA nebo Německa).",
        description: "Jednorychlostní moped s automatickou odstředivou spojkou, který si získal obrovskou popularitu pro svou nenáročnost. Stačilo šlápnout do pedálů a jet. Legendární stroj pro cesty do práce, na ryby nebo na nákup."
    },
    {
        id: "jawa-05",
        title: "Jawa 50 Typ 05 (Pionýr)",
        category: "jawa",
        years: "1962 – 1966",
        count: "cca 112 000 ks",
        image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=600",
        history: "Typ 05 přímo navázal na slavného 'Pařeza' (Jawa 550/555). Vývoj probíhal pod taktovkou Považských strojíren. Hlavním cílem bylo vytvořit plnohodnotný dvoumístný malý motocykl, což si vyžádalo zesílení rámu a kompletní překopání motoru, který dostal vyšší výkon.",
        description: "První Pionýr, na kterém se dalo legálně jezdit ve dvou. Vyznačoval se hlubokými plechy, revizními dvířky a třístupňovou převodovkou ovládanou nožní řadicí pákou. Stal se symbolem mládí 60. let."
    },
    {
        id: "jawa-20",
        title: "Jawa 50 Typ 20",
        category: "jawa",
        years: "1967 – 1980",
        count: "přes 1 000 000 ks (včetně Typu 21)",
        image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600",
        history: "Jawa 20 byla modernizovaným nástupcem nuly-pětky. Došlo k úpravám karoserie, zjednodušení plechů a hlavně ke zvýšení výkonu motoru na 3,5 koně. Vyráběla se neuvěřitelných 13 let téměř bez designových změn a zaplavila československé silnice.",
        description: "Klasická 'revplechová' verze s širokými podlážkami a ochranným štítem na nohy. Ideální dopravní prostředek pro meziměstské cestování, chataře a každodenní použití."
    },
    {
        id: "jawa-21",
        title: "Jawa 50 Typ 21 Sport",
        category: "jawa",
        years: "1967 – 1977",
        count: "Součást celkové řady s Typem 20",
        image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=600",
        history: "Pionýr s označením 21 Sport vznikl jako odpověď na touhu mladých jezdců po sportovnějším vzhledu. Místo těžkých revizních plechů dostal lehké stupačky a klasická motocyklová řídítka s hrazdou. Motorově byl shodný s 'dvacítkou'.",
        description: "Díky nižší hmotnosti byl obratnější a o něco svižnější. Mezi kluky na vesnicích i ve městech to byl absolutní král a nejžádanější verze Pionýra."
    },
    {
        id: "cz-riksa",
        title: "ČZ 175 Typ 505 (Rikša)",
        category: "cz",
        years: "1962 – 1964",
        count: "cca 5 912 ks",
        image: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=600",
        history: "Užitková tříkolka vznikla modifikací populárního skútru Čezeta (Typ 502). Přední část zůstala zachována, zadní část byla nahrazena pevnou nápravou s korbou. Vyráběla se v České zbrojovce Strakonice a sloužila primárně pro drobný rozvoz zboží v podnicích, lázních nebo na poště.",
        description: "Legendární nákladní tříkolka s motorem o objemu 175 ccm. Byla vybavena ventilátorem pro nucené chlazení, aby se motor při plném naložení neuvařil. Dnes se jedná o velmi vzácný sběratelský kousek."
    }
];

// Výběr prvků z DOMu
const grid = document.getElementById('moto-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('detail-modal');
const closeBtn = document.querySelector('.close-btn');

// Funkce pro vykreslení karet na stránku
function renderCards(data) {
    grid.innerHTML = ''; // Vyčistit mřížku
    
    if(data.length === 0) {
        grid.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">Žádné modely nenalezeny.</p>';
        return;
    }

    data.forEach(moto => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.setAttribute('data-id', moto.id);
        
        card.innerHTML = `
            <div class="card-img-container">
                <img class="card-img" src="${moto.image}" alt="${moto.title}">
            </div>
            <div class="card-content">
                <h2>${moto.title}</h2>
                <p>${moto.description}</p>
            </div>
        `;
        
        // Přidání události pro otevření modálu po kliknutí na kartu
        card.addEventListener('click', () => openModal(moto));
        grid.appendChild(card);
    });
}

// Funkce pro otevření modálního okna s detaily
function openModal(moto) {
    document.getElementById('modal-title').textContent = moto.title;
    document.getElementById('modal-img').src = moto.image;
    document.getElementById('modal-img').alt = moto.title;
    document.getElementById('modal-years').textContent = moto.years;
    document.getElementById('modal-count').textContent = moto.count;
    document.getElementById('modal-history').textContent = moto.history;
    document.getElementById('modal-desc').textContent = moto.description;
    
    modal.style.display = 'flex';
}

// Zavření modálu
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Zavření modálu kliknutím mimo obsah okna
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Logika filtrování tlačítek
filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Aktivní třída na tlačítkách
        filterButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        const filterValue = e.target.getAttribute('data-filter');
        
        if (filterValue === 'all') {
            renderCards(motorcycles);
        } else {
            const filteredData = motorcycles.filter(moto => moto.category === filterValue);
            renderCards(filteredData);
        }
    });
});

// První vykreslení všech motorek při načtení stránky
renderCards(motorcycles);
