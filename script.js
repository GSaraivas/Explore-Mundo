document.querySelector("button").onclick = () => {
document.querySelector(".destinos")
.scrollIntoView({behavior:"smooth"})
}

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        const lat = card.dataset.lat;
        const lng = card.dataset.lng;

        map.flyTo([lat, lng], 10, {
            duration: 2
        });

        L.marker([lat, lng])
        .addTo(map)
        .bindPopup(card.querySelector("h3").innerText)
        .openPopup();

    });

});

// Criar mapa centralizado no mundo
const map = L.map('map').setView([20, 0], 2);

// Camada do mapa (OpenStreetMap)
L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
}).addTo(map);


// =========================
// DESTINOS
// =========================

const destinos = [

    {
        nome: "Paris",
        coords: [48.8566, 2.3522],
        descricao: "Cidade da luz e da Torre Eiffel"
    },

    {
        nome: "Rio de Janeiro",
        coords: [-22.9068, -43.1729],
        descricao: "Cristo Redentor e praias incríveis"
    },

    {
        nome: "Tokyo",
        coords: [35.6762, 139.6503],
        descricao: "Tecnologia e tradição japonesa"
    },

    {
        nome: "Nova York",
        coords: [40.7128, -74.0060],
        descricao: "A cidade que nunca dorme"
    },

    {
        nome: "Maldivas",
        coords: [3.2028, 73.2207],
        descricao: "Paraíso tropical com águas cristalinas e resorts sobre o mar"
    }
];


// =========================
// CRIAR PINS
// =========================

destinos.forEach(destino => {

    L.marker(destino.coords)
        .addTo(map)
        .bindPopup(`
<h3>${destino.nome}</h3>
<p>${destino.descricao}</p>
`);

});

