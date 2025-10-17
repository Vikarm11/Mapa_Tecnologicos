
    const map = L.map('map', {
      minZoom: 5,//Zoom
      maxZoom: 15,
      maxBounds: L.latLngBounds(
        L.latLng(14.388, -118.535), // Suroeste
        L.latLng(32.718, -86.493) // Noreste
      )
    }).setView([23.6345, -102.5528], 5);

    // Evita que se salga de México al arrastrar
    map.on('drag', () => map.panInsideBounds(map.options.maxBounds, {
      animate: true
    }));

    // Capa base OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    const mexicoBounds = L.latLngBounds(
      L.latLng(14.388, -118.535), // Suroeste
      L.latLng(32.718, -86.493) // Noreste
    );
    map.setMaxBounds(mexicoBounds);
    map.on('drag', () => map.panInsideBounds(mexicoBounds, {
      animate: true
    }));

    // Grupo de marcadores
    const markers = L.markerClusterGroup({
      maxClusterRadius: 40,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true
    });

    // Cargar GeoJSON de los estados
    let geojsonLayer;
    fetch("https://raw.githubusercontent.com/angelnmara/geojson/master/mexicoHigh.json")
      .then(res => res.json())
      .then(data => {
        geojsonLayer = L.geoJSON(data, {
          style: feature =>
            feature.properties.NOM_ENT === 'Guanajuato' ? {
              color: "#c64600",
              weight: 2,
              fillColor: "#ff9d54",
              fillOpacity: 0.7
            } : {
              color: "#1a5fb4",
              weight: 1.5,
              fillColor: "#4fa3ff",
              fillOpacity: 0.5
            },
          onEachFeature: (feature, layer) => {
            layer.on({
              mouseover: e => e.target.setStyle({
                fillColor: "#1a5fb4",
                fillOpacity: 0.7
              }),
              mouseout: e => {
                if (feature.properties.NOM_ENT === 'Guanajuato') {
                  e.target.setStyle({
                    color: "#c64600",
                    weight: 2,
                    fillColor: "#ff9d54",
                    fillOpacity: 0.6
                  });
                } else {
                  geojsonLayer.resetStyle(e.target);
                }
              },
              click: () => layer.bindPopup("<b>" + feature.properties.NOM_ENT + "</b>").openPopup()
            });
          }
        }).addTo(map);
      });

    // Añadir marcadores
    tecnologicos.forEach(tec => {
    const marker = L.marker([tec.lat, tec.lng])
        .bindPopup(`
            <div class="popup-title">
                <a href="${tec.url ? tec.url : '#'}" target="_blank">${tec.lengua}</a>
            </div>
            <div><i class="fas fa-map-marker-alt"></i> ${tec.ciudad + ", " + tec.state}</div>
        `);
    markers.addLayer(marker);
});

    map.addLayer(markers);

    // Toggle sidebar
    function toggleSidebar() {
      document.getElementById('sidebar').classList.toggle('active');
    }

    // Zoom y sublista
    function zoomToState(stateName) {
  geojsonLayer.eachLayer(layer => {
    if (layer.feature.properties.NOM_ENT === stateName) {
      map.fitBounds(layer.getBounds(), { padding: [50, 50] });
    }
  });

  const stateItems = document.querySelectorAll(".state-item");
  stateItems.forEach(div => {
    if (div.querySelector(".state-name").textContent === stateName) {
      let sublist = div.querySelector(".sublist");
      if (sublist) {
        sublist.remove(); // Si existe, la quita (oculta)
      } else {
        const tecsDelEstado = tecnologicos.filter(tec => tec.state === stateName);
        if (tecsDelEstado.length > 0) {
          const ul = document.createElement("ul");
          ul.classList.add("sublist");
          tecsDelEstado.forEach(tec => {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.textContent = tec.name;
            a.href = tec.url ? tec.url : "#";
            a.target = "_blank";
            li.appendChild(a);
            ul.appendChild(li);
          });
          div.appendChild(ul);
        }
      }
    } else {
      // Oculta sublistas de otros estados
      const sublist = div.querySelector(".sublist");
      if (sublist) sublist.remove();
    }
  });
}

    // Construir lista de estados
    function buildStateList() {
      const stateList = document.querySelector(".state-list");

      // Eliminar lo que ya tenga (excepto el título h2)
      stateList.querySelectorAll(".state-item").forEach(el => el.remove());

      // Agrupar tecnológicos por estado
      const estados = {};
      tecnologicos.forEach(tec => {
        if (!estados[tec.state]) {
          estados[tec.state] = [];
        }
        estados[tec.state].push(tec);
      });

      // Crear item por cada estado
      Object.keys(estados).forEach(stateName => {
        const div = document.createElement("div");
        div.classList.add("state-item");
        div.onclick = () => zoomToState(stateName);

        const spanName = document.createElement("span");
        spanName.classList.add("state-name");
        spanName.textContent = stateName;

        const spanCount = document.createElement("span");
        spanCount.classList.add("state-count");
        spanCount.textContent = estados[stateName].length;

        div.appendChild(spanName);
        div.appendChild(spanCount);
        stateList.appendChild(div);
      });
    }

    // Función para filtrar la lista de estados
    function filterStates() {
      const input = document.getElementById("stateSearch");
      const filter = input.value.toLowerCase();
      const items = document.querySelectorAll(".state-item");


      items.forEach(item => {
        const name = item.querySelector(".state-name").textContent.toLowerCase();
        if (name.includes(filter)) {
          item.style.display = ""; // Mostrar
        } else {
          item.style.display = "none"; // Ocultar
        }
      });

    }

    // Llamar después de cargar
    buildStateList();

    // Ajustar mapa al tamaño de la ventana
    window.addEventListener('resize', () => map.invalidateSize());
  