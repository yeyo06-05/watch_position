let map = L.map('map').setView([0, 0], 15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap'
}).addTo(map);

let marker;
let accuracyCircle;

if ("geolocation" in navigator) {
  navigator.geolocation.watchPosition(
    position => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      const acc = position.coords.accuracy;

      document.getElementById("lat").textContent = lat.toFixed(6);
      document.getElementById("lng").textContent = lng.toFixed(6);
      document.getElementById("acc").textContent = acc.toFixed(1);

      const ubicacion = [lat, lng];

      if (!marker) {
        marker = L.marker(ubicacion).addTo(map);
        accuracyCircle = L.circle(ubicacion, { radius: acc }).addTo(map);
      } else {
        marker.setLatLng(ubicacion);
        accuracyCircle.setLatLng(ubicacion);
        accuracyCircle.setRadius(acc);
      }

      map.setView(ubicacion, 16);
    },
    error => {
      alert("No se pudo obtener la ubicación");
    },
    {
      enableHighAccuracy: true,
      maximumAge: 0
    }
  );
} else {
  alert("Geolocalización no soportada en este navegador");
}
