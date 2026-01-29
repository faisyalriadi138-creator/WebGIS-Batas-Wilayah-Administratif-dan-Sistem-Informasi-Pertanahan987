var map = L.map('map').setView([-6.9, 107.55], 10);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19
}).addTo(map);

// Memanggil data GeoJSON (Pastikan nama file sesuai di folder data kamu)
// 1. Memanggil SHP 2 (Kota Cimahi) - Warna Merah
fetch('data/SHP BDG.geojson')
    .then(response => response.json())
    .then(data => {
        L.geoJSON(data, {
            style: {
                color: "red",
                weight: 2,
                fillOpacity: 0.5,
                fillColor: "red"
            },
            onEachFeature: function (feature, layer) {
                layer.bindPopup("<b>Kota Cimahi</b><br>Informasi lahan wilayah Cimahi.");
            }
        }).addTo(map);
    })
    .catch(err => console.error("Gagal memuat SHP 2:", err));

// 2. Memanggil SHP 1 (Kab. Bandung) - Warna Biru
fetch('data/SHP 1.json')
    .then(response => response.json())
    .then(data => {
        L.geoJSON(data, {
            style: {
                color: "blue",
                weight: 2,
                fillOpacity: 0.5,
                fillColor: "blue"
            },
            onEachFeature: function (feature, layer) {
                layer.bindPopup("<b>Kabupaten Bandung</b><br>Informasi lahan wilayah Kab. Bandung.");
            }
        }).addTo(map);
    })
    .catch(err => console.error("Gagal memuat SHP 1:", err));

L.control({position: 'bottomright'})

var legend = L.control({position: 'bottomleft'});

legend.onAdd = function (map) {
    var div = L.DomUtil.create('div', 'legend');
    // Judul Legenda
    div.innerHTML += '<h4 style="margin: 0 0 10px; border-bottom: 1px solid #ccc; padding-bottom: 5px;">Legenda Peta</h4>';
    
    // Bagian Wilayah (Poin 2e)
    div.innerHTML += '<div style="display: flex; align-items: center; margin-bottom: 8px;">' +
                     '<i style="background: red; width: 15px; height: 15px; margin-right: 10px; border: 1px solid #000; display: inline-block;"></i>' +
                     '<span>Kota Cimahi</span></div>';
                     
    div.innerHTML += '<div style="display: flex; align-items: center; margin-bottom: 15px;">' +
                     '<i style="background: blue; width: 15px; height: 15px; margin-right: 10px; border: 1px solid #000; display: inline-block;"></i>' +
                     '<span>Kab. Bandung</span></div>';

    // Tambahan Legenda OSM
    div.innerHTML += '<h4 style="margin: 10px 0 5px; font-size: 12px; color: #666;">Basemap Source:</h4>';
    div.innerHTML += '<div style="display: flex; align-items: center;">' +
                     '<img src="https://unpkg.com/leaflet@1.9.4/dist/images/layers.png" style="width: 15px; margin-right: 10px;">' +
                     '<span style="font-size: 11px;">OpenStreetMap (OSM)</span></div>';
    
    return div;
};

legend.addTo(map);  