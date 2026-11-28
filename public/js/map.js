mapboxgl.accessToken = mapToken ;
 
    const map = new mapboxgl.Map({
        container: 'map',
        style: 'mapbox://styles/mapbox/streets-v12',
        center: listing.geometry.coordinates,
        zoom: 9
    });

    map.addControl(new mapboxgl.NavigationControl());

    map.scrollZoom.disable();

const marker = document.createElement('div');

marker.className = 'home-marker';

marker.innerHTML = `
    <i class="fa-solid fa-house"></i>
`;

new mapboxgl.Marker({
     element: marker,
    anchor: 'bottom',
    offset: [0, -20]
})
.setLngLat(listing.geometry.coordinates)
.addTo(map)
  .setLngLat(listing.geometry.coordinates)
  .addTo(map);
 
