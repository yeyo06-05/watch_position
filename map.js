
const TULCINGO = [18.0459, -98.4417];

const map = L.map("map").setView(TULCINGO, 15);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap"
}).addTo(map);

L.marker(TULCINGO)
  .addTo(map)
  .bindPopup("📍 Tulcingo del Valle")
  .openPopup();

buscarLugares(TULCINGO[0], TULCINGO[1]);

function buscarLugares(lat, lon) {
  const query = `
    [out:json];
    (
      node["amenity"="restaurant"](around:1500, ${lat}, ${lon});
      node["amenity"="cafe"](around:1500, ${lat}, ${lon});
      node["shop"](around:1500, ${lat}, ${lon});
    );
    out;
  `;

  fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    body: query
  })
  .then(r => r.json())
  .then(data => {
    data.elements.forEach(p => {
      L.marker([p.lat, p.lon])
        .addTo(map)
        .bindPopup(p.tags.name || "Lugar de interés");
    });
  });
}
