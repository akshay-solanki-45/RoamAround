  // The server injects the listing coordinates into the map container.
  const mapContainer = document.getElementById("map");
  const latitude = parseFloat(mapContainer?.dataset.latitude);
  const longitude = parseFloat(mapContainer?.dataset.longitude);

  // If a listing has no coordinates yet, the map falls back to a city center view.
  const initialCenter = Number.isFinite(latitude) && Number.isFinite(longitude)
    ? [longitude, latitude]
    : [77.2090, 28.6139];
  const initialZoom = Number.isFinite(latitude) && Number.isFinite(longitude) ? 13 : 9.5;

  const map = new maplibregl.Map({
    style: 'https://tiles.openfreemap.org/styles/liberty',
    center: initialCenter,
    zoom: initialZoom,
    container: 'map',
  });

  // Place a visible marker on the listing position when coordinates are available.
  if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
    new maplibregl.Marker({ color: "#fe424d" })
      .setLngLat([longitude, latitude])
      .setPopup(new maplibregl.Popup({ offset: 25 }).setHTML(`<h4>${mapContainer.dataset.title || "Listing"}</h4><p>Exact Location will be provided after booking</p>`))
      .addTo(map);
  }
