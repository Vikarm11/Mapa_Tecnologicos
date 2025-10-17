<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mapa de Tecnológicos de México</title>


    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="/css/welcome.css">



    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/leaflet.markercluster.js"></script>
    <link rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/MarkerCluster.css" />
    <link rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/MarkerCluster.Default.css" />
</head>

<body>
    <div id="container">
        <div id="sidebar">
            <div class="logo-container">
                <h1>Mapa de Tecnológicos de México</h1>
                <div class="info">
                    <p>Este mapa muestra la distribución de los Tecnológicos Nacionales de México a lo largo del país.
                    </p>
                </div>

                <div class="state-list">
                    <input type="text" id="stateSearch" placeholder="Buscar estado..." onkeyup="filterStates()">
                </div>

            </div>
        </div>

        <div id="map"></div>
        <button class="toggle-sidebar" onclick="toggleSidebar()">
            <i class="fas fa-bars"></i>
        </button>

        <div class="legend">
            <h3>Leyenda</h3>
            <div class="legend-item">
                <div class="legend-color" style="background-color: #1a5fb4;"></div>
                <span>Tecnológico</span>
            </div>
            <div class="legend-item">
                <div class="legend-color" style="background-color: #c64600;"></div>
                <span>Estado con más campus</span>
            </div>
        </div>
    </div>
    <script src="{{ asset('js/tecnologicos.js')}}"></script>
    <script src="{{asset('js/script.js')}}"></script>



</body>

</html>