// ==========================
// ARIEL v1 — main.js
// ==========================

// ===== GLOBAL STATE =====
let currentCity = null;
const DEFAULT_DISTANCE = 3.2;
const FOCUS_DISTANCE = 2.2;

// ===== CITY DATA (ONLY NAME + COORDS) =====
const cities = [

{
  name: "Delhi, India",
  lat: 28.6139,
  lon: 77.2090,
  places: [
    { title: "Red Fort", link: "https://en.wikipedia.org/wiki/Red_Fort" },
    { title: "India Gate", link: "https://en.wikipedia.org/wiki/India_Gate" },
    { title: "Qutb Minar", link: "https://en.wikipedia.org/wiki/Qutb_Minar" },
    { title: "Humayun's Tomb", link: "https://en.wikipedia.org/wiki/Humayun%27s_Tomb" },
    { title: "Lotus Temple", link: "https://en.wikipedia.org/wiki/Lotus_Temple" }
  ]
},

{
  name: "Mumbai, India",
  lat: 19.0760,
  lon: 72.8777,
  places: [
    { title: "Gateway of India", link: "https://en.wikipedia.org/wiki/Gateway_of_India" },
    { title: "Marine Drive", link: "https://en.wikipedia.org/wiki/Marine_Drive,_Mumbai" },
    { title: "Chhatrapati Shivaji Terminus", link: "https://en.wikipedia.org/wiki/Chhatrapati_Shivaji_Maharaj_Terminus" },
    { title: "Elephanta Caves", link: "https://en.wikipedia.org/wiki/Elephanta_Caves" },
    { title: "Juhu Beach", link: "https://en.wikipedia.org/wiki/Juhu_Beach" }
  ]
},

{
  name: "Bengaluru, India",
  lat: 12.9716,
  lon: 77.5946,
  places: [
    { title: "Lal Bagh", link: "https://en.wikipedia.org/wiki/Lal_Bagh" },
    { title: "Cubbon Park", link: "https://en.wikipedia.org/wiki/Cubbon_Park" },
    { title: "Bangalore Palace", link: "https://en.wikipedia.org/wiki/Bangalore_Palace" },
    { title: "ISKCON Temple", link: "https://en.wikipedia.org/wiki/ISKCON_Temple,_Bangalore" },
    { title: "Vidhana Soudha", link: "https://en.wikipedia.org/wiki/Vidhana_Soudha" }
  ]
},

{
  name: "Shanghai, China",
  lat: 31.2304,
  lon: 121.4737,
  places: [
    { title: "The Bund", link: "https://en.wikipedia.org/wiki/The_Bund" },
    { title: "Oriental Pearl Tower", link: "https://en.wikipedia.org/wiki/Oriental_Pearl_Tower" },
    { title: "Yu Garden", link: "https://en.wikipedia.org/wiki/Yu_Garden" },
    { title: "Shanghai Tower", link: "https://en.wikipedia.org/wiki/Shanghai_Tower" }
  ]
},

{
  name: "Beijing, China",
  lat: 39.9042,
  lon: 116.4074,
  places: [
    { title: "Forbidden City", link: "https://en.wikipedia.org/wiki/Forbidden_City" },
    { title: "Great Wall of China", link: "https://en.wikipedia.org/wiki/Great_Wall_of_China" },
    { title: "Temple of Heaven", link: "https://en.wikipedia.org/wiki/Temple_of_Heaven" },
    { title: "Tiananmen Square", link: "https://en.wikipedia.org/wiki/Tiananmen_Square" }
  ]
},

{
  name: "Shenzhen, China",
  lat: 22.5431,
  lon: 114.0579,
  places: [
    { title: "Window of the World", link: "https://en.wikipedia.org/wiki/Window_of_the_World" },
    { title: "Splendid China Folk Village", link: "https://en.wikipedia.org/wiki/Splendid_China_Folk_Village" },
    { title: "Dameisha Beach", link: "https://en.wikipedia.org/wiki/Dameisha_Beach" },
    { title: "Ping An Finance Centre", link: "https://en.wikipedia.org/wiki/Ping_An_Finance_Centre" }
  ]
},

{
  name: "Osaka, Japan",
  lat: 34.6937,
  lon: 135.5023,
  places: [
    { title: "Osaka Castle", link: "https://en.wikipedia.org/wiki/Osaka_Castle" },
    { title: "Dotonbori", link: "https://en.wikipedia.org/wiki/D%C5%8Dtonbori" },
    { title: "Universal Studios Japan", link: "https://en.wikipedia.org/wiki/Universal_Studios_Japan" },
    { title: "Shitenno-ji", link: "https://en.wikipedia.org/wiki/Shitenn%C5%8D-ji" }
  ]
},

{
  name: "Sapporo, Japan",
  lat: 43.0618,
  lon: 141.3545,
  places: [
    { title: "Odori Park", link: "https://en.wikipedia.org/wiki/%C5%8Cd%C5%8Dri_Park" },
    { title: "Sapporo Clock Tower", link: "https://en.wikipedia.org/wiki/Sapporo_Clock_Tower" },
    { title: "Mount Moiwa", link: "https://en.wikipedia.org/wiki/Mount_Moiwa" },
    { title: "Hokkaido Shrine", link: "https://en.wikipedia.org/wiki/Hokkaido_Shrine" }
  ]
},

{
  name: "Seoul, South Korea",
  lat: 37.5665,
  lon: 126.9780,
  places: [
    { title: "Gyeongbokgung", link: "https://en.wikipedia.org/wiki/Gyeongbokgung" },
    { title: "N Seoul Tower", link: "https://en.wikipedia.org/wiki/N_Seoul_Tower" },
    { title: "Bukchon Hanok Village", link: "https://en.wikipedia.org/wiki/Bukchon_Hanok_Village" },
    { title: "Myeongdong", link: "https://en.wikipedia.org/wiki/Myeongdong" }
  ]
},

{
  name: "Baku, Azerbaijan",
  lat: 40.4093,
  lon: 49.8671,
  places: [
    { title: "Maiden Tower", link: "https://en.wikipedia.org/wiki/Maiden_Tower_(Baku)" },
    { title: "Palace of the Shirvanshahs", link: "https://en.wikipedia.org/wiki/Palace_of_the_Shirvanshahs" },
    { title: "Flame Towers", link: "https://en.wikipedia.org/wiki/Flame_Towers" },
    { title: "Heydar Aliyev Center", link: "https://en.wikipedia.org/wiki/Heydar_Aliyev_Center" }
  ]
},

{
  name: "Jerusalem",
  lat: 31.7683,
  lon: 35.2137,
  places: [
    { title: "Western Wall", link: "https://en.wikipedia.org/wiki/Western_Wall" },
    { title: "Church of the Holy Sepulchre", link: "https://en.wikipedia.org/wiki/Church_of_the_Holy_Sepulchre" },
    { title: "Dome of the Rock", link: "https://en.wikipedia.org/wiki/Dome_of_the_Rock" },
    { title: "Yad Vashem", link: "https://en.wikipedia.org/wiki/Yad_Vashem" }
  ]
},

{
  name: "Dubai, UAE",
  lat: 25.2048,
  lon: 55.2708,
  places: [
    { title: "Burj Khalifa", link: "https://en.wikipedia.org/wiki/Burj_Khalifa" },
    { title: "Palm Jumeirah", link: "https://en.wikipedia.org/wiki/Palm_Jumeirah" },
    { title: "Dubai Mall", link: "https://en.wikipedia.org/wiki/Dubai_Mall" },
    { title: "Dubai Marina", link: "https://en.wikipedia.org/wiki/Dubai_Marina" }
  ]
},

{
  name: "Istanbul, Turkey",
  lat: 41.0082,
  lon: 28.9784,
  places: [
    { title: "Hagia Sophia", link: "https://en.wikipedia.org/wiki/Hagia_Sophia" },
    { title: "Blue Mosque", link: "https://en.wikipedia.org/wiki/Blue_Mosque,_Istanbul" },
    { title: "Topkapi Palace", link: "https://en.wikipedia.org/wiki/Topkap%C4%B1_Palace" },
    { title: "Grand Bazaar", link: "https://en.wikipedia.org/wiki/Grand_Bazaar,_Istanbul" }
  ]
},

{
  name: "Milan, Italy",
  lat: 45.4642,
  lon: 9.1900,
  places: [
    { title: "Milan Cathedral", link: "https://en.wikipedia.org/wiki/Milan_Cathedral" },
    { title: "Sforza Castle", link: "https://en.wikipedia.org/wiki/Sforza_Castle" },
    { title: "Galleria Vittorio Emanuele II", link: "https://en.wikipedia.org/wiki/Galleria_Vittorio_Emanuele_II" },
    { title: "Santa Maria delle Grazie", link: "https://en.wikipedia.org/wiki/Santa_Maria_delle_Grazie" }
  ]
},

{
  name: "Berlin, Germany",
  lat: 52.5200,
  lon: 13.4050,
  places: [
    { title: "Brandenburg Gate", link: "https://en.wikipedia.org/wiki/Brandenburg_Gate" },
    { title: "Reichstag Building", link: "https://en.wikipedia.org/wiki/Reichstag_building" },
    { title: "Berlin Wall", link: "https://en.wikipedia.org/wiki/Berlin_Wall" },
    { title: "Museum Island", link: "https://en.wikipedia.org/wiki/Museum_Island" }
  ]
},

{
  name: "Madrid, Spain",
  lat: 40.4168,
  lon: -3.7038,
  places: [
    { title: "Prado Museum", link: "https://en.wikipedia.org/wiki/Prado_Museum" },
    { title: "Royal Palace of Madrid", link: "https://en.wikipedia.org/wiki/Royal_Palace_of_Madrid" },
    { title: "Plaza Mayor", link: "https://en.wikipedia.org/wiki/Plaza_Mayor,_Madrid" },
    { title: "Retiro Park", link: "https://en.wikipedia.org/wiki/Retiro_Park" }
  ]
},

{
  name: "London, United Kingdom",
  lat: 51.5074,
  lon: -0.1278,
  places: [
    { title: "Buckingham Palace", link: "https://en.wikipedia.org/wiki/Buckingham_Palace" },
    { title: "Tower of London", link: "https://en.wikipedia.org/wiki/Tower_of_London" },
    { title: "London Eye", link: "https://en.wikipedia.org/wiki/London_Eye" },
    { title: "Big Ben", link: "https://en.wikipedia.org/wiki/Big_Ben" }
  ]
},

{
  name: "Moscow, Russia",
  lat: 55.7558,
  lon: 37.6173,
  places: [
    { title: "Red Square", link: "https://en.wikipedia.org/wiki/Red_Square" },
    { title: "Saint Basil's Cathedral", link: "https://en.wikipedia.org/wiki/Saint_Basil%27s_Cathedral" },
    { title: "Kremlin", link: "https://en.wikipedia.org/wiki/Kremlin" },
    { title: "Bolshoi Theatre", link: "https://en.wikipedia.org/wiki/Bolshoi_Theatre" }
  ]
},

{
  name: "Boston, USA",
  lat: 42.3601,
  lon: -71.0589,
  places: [
    { title: "Freedom Trail", link: "https://en.wikipedia.org/wiki/Freedom_Trail" },
    { title: "Fenway Park", link: "https://en.wikipedia.org/wiki/Fenway_Park" },
    { title: "Harvard University", link: "https://en.wikipedia.org/wiki/Harvard_University" },
    { title: "Boston Common", link: "https://en.wikipedia.org/wiki/Boston_Common" }
  ]
},

{
  name: "Miami, USA",
  lat: 25.7617,
  lon: -80.1918,
  places: [
    { title: "South Beach", link: "https://en.wikipedia.org/wiki/South_Beach" },
    { title: "Vizcaya Museum and Gardens", link: "https://en.wikipedia.org/wiki/Vizcaya_Museum_and_Gardens" },
    { title: "Wynwood Walls", link: "https://en.wikipedia.org/wiki/Wynwood_Walls" },
    { title: "Everglades National Park", link: "https://en.wikipedia.org/wiki/Everglades_National_Park" }
  ]
},

{
  name: "San Francisco, USA",
  lat: 37.7749,
  lon: -122.4194,
  places: [
    { title: "Golden Gate Bridge", link: "https://en.wikipedia.org/wiki/Golden_Gate_Bridge" },
    { title: "Alcatraz Island", link: "https://en.wikipedia.org/wiki/Alcatraz_Island" },
    { title: "Fisherman's Wharf", link: "https://en.wikipedia.org/wiki/Fisherman%27s_Wharf,_San_Francisco" },
    { title: "Lombard Street", link: "https://en.wikipedia.org/wiki/Lombard_Street" }
  ]
},

{
  name: "Vancouver, Canada",
  lat: 49.2827,
  lon: -123.1207,
  places: [
    { title: "Stanley Park", link: "https://en.wikipedia.org/wiki/Stanley_Park" },
    { title: "Granville Island", link: "https://en.wikipedia.org/wiki/Granville_Island" },
    { title: "Capilano Suspension Bridge", link: "https://en.wikipedia.org/wiki/Capilano_Suspension_Bridge" },
    { title: "Grouse Mountain", link: "https://en.wikipedia.org/wiki/Grouse_Mountain" }
  ]
},

{
  name: "Mexico City, Mexico",
  lat: 19.4326,
  lon: -99.1332,
  places: [
    { title: "Zócalo", link: "https://en.wikipedia.org/wiki/Z%C3%B3calo" },
    { title: "Chapultepec", link: "https://en.wikipedia.org/wiki/Chapultepec" },
    { title: "Palacio de Bellas Artes", link: "https://en.wikipedia.org/wiki/Palacio_de_Bellas_Artes" },
    { title: "Teotihuacan", link: "https://en.wikipedia.org/wiki/Teotihuacan" }
  ]
},

{
  name: "São Paulo, Brazil",
  lat: -23.5505,
  lon: -46.6333,
  places: [
    { title: "Avenida Paulista", link: "https://en.wikipedia.org/wiki/Avenida_Paulista" },
    { title: "Ibirapuera Park", link: "https://en.wikipedia.org/wiki/Ibirapuera_Park" },
    { title: "São Paulo Cathedral", link: "https://en.wikipedia.org/wiki/S%C3%A3o_Paulo_Cathedral" },
    { title: "Museum of Art of São Paulo", link: "https://en.wikipedia.org/wiki/Museum_of_Art_of_S%C3%A3o_Paulo" }
  ]
},

{
  name: "Córdoba, Argentina",
  lat: -31.4201,
  lon: -64.1888,
  places: [
    { title: "Córdoba Cathedral", link: "https://en.wikipedia.org/wiki/C%C3%B3rdoba_Cathedral" },
    { title: "Manzana Jesuítica", link: "https://en.wikipedia.org/wiki/Manzana_Jesu%C3%ADtica" },
    { title: "Sarmiento Park", link: "https://en.wikipedia.org/wiki/Sarmiento_Park" }
  ]
},

{
  name: "Santiago, Chile",
  lat: -33.4489,
  lon: -70.6693,
  places: [
    { title: "Cerro San Cristóbal", link: "https://en.wikipedia.org/wiki/Cerro_San_Crist%C3%B3bal" },
    { title: "La Moneda Palace", link: "https://en.wikipedia.org/wiki/La_Moneda_Palace" },
    { title: "Plaza de Armas", link: "https://en.wikipedia.org/wiki/Plaza_de_Armas,_Santiago" },
    { title: "Santa Lucía Hill", link: "https://en.wikipedia.org/wiki/Santa_Luc%C3%ADa_Hill" }
  ]
},

{
  name: "Cape Town, South Africa",
  lat: -33.9249,
  lon: 18.4241,
  places: [
    { title: "Table Mountain", link: "https://en.wikipedia.org/wiki/Table_Mountain" },
    { title: "Robben Island", link: "https://en.wikipedia.org/wiki/Robben_Island" },
    { title: "Cape of Good Hope", link: "https://en.wikipedia.org/wiki/Cape_of_Good_Hope" },
    { title: "V&A Waterfront", link: "https://en.wikipedia.org/wiki/V%26A_Waterfront" }
  ]
},

{
  name: "Alexandria, Egypt",
  lat: 31.2001,
  lon: 29.9187,
  places: [
    { title: "Bibliotheca Alexandrina", link: "https://en.wikipedia.org/wiki/Bibliotheca_Alexandrina" },
    { title: "Citadel of Qaitbay", link: "https://en.wikipedia.org/wiki/Citadel_of_Qaitbay" },
    { title: "Montaza Palace", link: "https://en.wikipedia.org/wiki/Montaza_Palace" }
  ]
},

{
  name: "Casablanca, Morocco",
  lat: 33.5731,
  lon: -7.5898,
  places: [
    { title: "Hassan II Mosque", link: "https://en.wikipedia.org/wiki/Hassan_II_Mosque" },
    { title: "Corniche", link: "https://en.wikipedia.org/wiki/Corniche,_Casablanca" },
    { title: "Place Mohammed V", link: "https://en.wikipedia.org/wiki/Place_Mohammed_V" }
  ]
},

{
  name: "Sydney, Australia",
  lat: -33.8688,
  lon: 151.2093,
  places: [
    { title: "Sydney Opera House", link: "https://en.wikipedia.org/wiki/Sydney_Opera_House" },
    { title: "Sydney Harbour Bridge", link: "https://en.wikipedia.org/wiki/Sydney_Harbour_Bridge" },
    { title: "Bondi Beach", link: "https://en.wikipedia.org/wiki/Bondi_Beach" },
    { title: "Darling Harbour", link: "https://en.wikipedia.org/wiki/Darling_Harbour" }
  ]
},

{
  name: "Melbourne, Australia",
  lat: -37.8136,
  lon: 144.9631,
  places: [
    { title: "Federation Square", link: "https://en.wikipedia.org/wiki/Federation_Square" },
    { title: "Royal Botanic Gardens", link: "https://en.wikipedia.org/wiki/Royal_Botanic_Gardens,_Melbourne" },
    { title: "Queen Victoria Market", link: "https://en.wikipedia.org/wiki/Queen_Victoria_Market" },
    { title: "Great Ocean Road", link: "https://en.wikipedia.org/wiki/Great_Ocean_Road" }
  ]
},
{
  name: "New York City, USA",
  lat: 40.7128,
  lon: -74.0060,
  places: [
    { title: "Statue of Liberty", link: "https://en.wikipedia.org/wiki/Statue_of_Liberty" },
    { title: "Central Park", link: "https://en.wikipedia.org/wiki/Central_Park" },
    { title: "Times Square", link: "https://en.wikipedia.org/wiki/Times_Square" },
    { title: "Empire State Building", link: "https://en.wikipedia.org/wiki/Empire_State_Building" }
  ]
},

{
  name: "Paris, France",
  lat: 48.8566,
  lon: 2.3522,
  places: [
    { title: "Eiffel Tower", link: "https://en.wikipedia.org/wiki/Eiffel_Tower" },
    { title: "Louvre Museum", link: "https://en.wikipedia.org/wiki/Louvre" },
    { title: "Notre-Dame Cathedral", link: "https://en.wikipedia.org/wiki/Notre-Dame_de_Paris" },
    { title: "Arc de Triomphe", link: "https://en.wikipedia.org/wiki/Arc_de_Triomphe" }
  ]
},

{
  name: "Tokyo, Japan",
  lat: 35.6762,
  lon: 139.6503,
  places: [
    { title: "Tokyo Tower", link: "https://en.wikipedia.org/wiki/Tokyo_Tower" },
    { title: "Senso-ji", link: "https://en.wikipedia.org/wiki/Sens%C5%8D-ji" },
    { title: "Shibuya Crossing", link: "https://en.wikipedia.org/wiki/Shibuya_Crossing" },
    { title: "Imperial Palace", link: "https://en.wikipedia.org/wiki/Tokyo_Imperial_Palace" }
  ]
},
{

  name: "Jakarta, Indonesia",
  lat: -6.2088,
  lon: 106.8456,
  places: [
    { title: "National Monument", link: "https://en.wikipedia.org/wiki/National_Monument_(Indonesia)" },
    { title: "Istiqlal Mosque", link: "https://en.wikipedia.org/wiki/Istiqlal_Mosque,_Jakarta" },
    { title: "Jakarta Cathedral", link: "https://en.wikipedia.org/wiki/Jakarta_Cathedral" },
    { title: "Ancol Dreamland", link: "https://en.wikipedia.org/wiki/Ancol_Dreamland" }
  ]
},

{
  name: "Singapore",
  lat: 1.3521,
  lon: 103.8198,
  places: [
    { title: "Marina Bay Sands", link: "https://en.wikipedia.org/wiki/Marina_Bay_Sands" },
    { title: "Gardens by the Bay", link: "https://en.wikipedia.org/wiki/Gardens_by_the_Bay" },
    { title: "Sentosa", link: "https://en.wikipedia.org/wiki/Sentosa" },
    { title: "Merlion", link: "https://en.wikipedia.org/wiki/Merlion" }
  ]
}

];


// ===== THREE.JS SETUP =====
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 12;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// ===== TEXTURES =====
const loader = new THREE.TextureLoader();
const earthTexture = loader.load("assets/earth.jpg");
const starTexture = loader.load("assets/stars.jpg");

// ===== GLOBE =====
const globe = new THREE.Mesh(
  new THREE.SphereGeometry(1, 64, 64),
  new THREE.MeshStandardMaterial({
    map: earthTexture,
    roughness: 0.7,
    metalness: 0.1
  })
);
scene.add(globe);

// ===== STARS =====
const stars = new THREE.Mesh(
  new THREE.SphereGeometry(90, 64, 64),
  new THREE.MeshBasicMaterial({
    map: starTexture,
    side: THREE.BackSide
  })
);
scene.add(stars);


// ===== LIGHTING (FIXED) =====
scene.add(new THREE.AmbientLight(0xffffff, 0.6));

const sun = new THREE.DirectionalLight(0xffffff, 1.4);
sun.position.set(5, 3, 5);
scene.add(sun);

// ===== CONTROLS =====
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;
controls.target.set(0, 0, 0);
controls.update();

// ===== HELPERS =====
function latLonToVector3(lat, lon, r) {
  const phi = (90 - lat) * Math.PI / 180;
  const theta = (lon - 180) * Math.PI / 180;

  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
     r * Math.cos(phi),
     r * Math.sin(phi) * Math.sin(theta)
  );
}

// ===== CITY MARKERS =====
const cityMeshes = [];
const markerGeo = new THREE.SphereGeometry(0.015, 16, 16);

cities.forEach(city => {
  const marker = new THREE.Mesh(
    markerGeo,
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );

  marker.position.copy(latLonToVector3(city.lat, city.lon, 1.01));
  marker.userData = city;

  globe.add(marker);
  cityMeshes.push(marker);
});

// ===== INTERACTION =====
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let hovered = null;

window.addEventListener("mousemove", e => {
  mouse.x = (e.clientX / innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const hit = raycaster.intersectObjects(cityMeshes);

  const label = document.getElementById("city-label");

  if (hit.length) {
    if (hovered && hovered !== hit[0].object)
      hovered.scale.set(1, 1, 1);

    hovered = hit[0].object;
    hovered.scale.set(1.6, 1.6, 1.6);

    label.style.display = "block";
    label.innerText = hovered.userData.name;
    label.style.left = e.clientX + 10 + "px";
    label.style.top = e.clientY + 10 + "px";
  } else {
    if (hovered) hovered.scale.set(1, 1, 1);
    hovered = null;
    label.style.display = "none";
  }
});

window.addEventListener("click", () => {

  raycaster.setFromCamera(mouse, camera);
  const hits = raycaster.intersectObjects(cityMeshes);

  if (!hits.length) return;

  const city = hits[0].object.userData;

  focusOnCity(city);
  setTimeout(() => openCityPanel(city), 1200);

});

// ===== UI + WIKIPEDIA =====

function focusOnCity(city) {

  const marker = cityMeshes.find(m => m.userData.name === city.name);
  if (!marker) return;

  const target = new THREE.Vector3();
  marker.getWorldPosition(target);

  const direction = target.clone().normalize();

  controls.enabled = false;

  // Rotate toward city
  gsap.to(camera.position, {
    x: direction.x * FOCUS_DISTANCE,
    y: direction.y * FOCUS_DISTANCE,
    z: direction.z * FOCUS_DISTANCE,
    duration: 2,
    ease: "power3.inOut"
  });

  gsap.to(controls.target, {
    x: 0,
    y: 0,
    z: 0,
    duration: 2,
    ease: "power3.inOut",
    onUpdate: () => controls.update(),
    onComplete: () => {
      controls.enabled = true;
    }
  });
}

function zoomOut() {

  const direction = camera.position.clone().normalize();

  controls.enabled = false;

  gsap.to(camera.position, {
    x: direction.x * DEFAULT_DISTANCE,
    y: direction.y * DEFAULT_DISTANCE,
    z: direction.z * DEFAULT_DISTANCE,
    duration: 1.5,
    ease: "power3.inOut",
    onComplete: () => {
      controls.enabled = true;
    }
  });
}


function openCityPanel(city) {
  currentCity = city;
  document.getElementById("panel-title").innerText = city.name;
  document.getElementById("panel-info").innerText = "Loading...";
  document.getElementById("city-panel").classList.add("active");
  fetchWiki(city.name);
  showPlaces(city);
}

async function fetchWiki(name) {
  try {
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name)}`
    );

    const data = await res.json();

    // Text
    document.getElementById("panel-info").innerText =
      data.extract || "No information found.";

    // Image
    const imageContainer = document.getElementById("panel-images");
    imageContainer.innerHTML = "";

    if (data.thumbnail && data.thumbnail.source) {
      const img = document.createElement("img");
      img.src = data.thumbnail.source;
      img.alt = name;
      imageContainer.appendChild(img);
    }

  } catch {
    document.getElementById("panel-info").innerText =
      "Failed to load Wikipedia data.";
  }
}

function showPlaces(city) {

  const list = document.getElementById("places-list");
  list.innerHTML = "";

  if (!city.places || city.places.length === 0) {
    list.innerHTML = "<li>No attractions available.</li>";
    return;
  }

  city.places.forEach(place => {
    const li = document.createElement("li");
    const a = document.createElement("a");

    a.href = place.link;
    a.target = "_blank";
    a.innerText = place.title;

    li.appendChild(a);
    list.appendChild(li);
  });
}


document.getElementById("close-panel").onclick = () => {
  document.getElementById("city-panel").classList.remove("active");
  zoomOut(); 
};  

document.getElementById("street-view-btn").onclick = () => {
  if (!currentCity) return;
  const { lat, lon } = currentCity;
  window.open(
    `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lon}`,
    "_blank"
  );
};

// ===== ANIMATION LOOP =====
let introZoom = true;

function cinematicZoom() {
  if (introZoom) {
    camera.position.z -= 0.5;

    if (camera.position.z <= 3) {
      introZoom = false;
    }
  }
}

function animate() {
  requestAnimationFrame(animate);

  cinematicZoom();

  globe.rotation.y += 0.0008;
  controls.update();
  renderer.render(scene, camera);
}
setTimeout(() => {
  animate();
}, 3000);  

infoPanel.style.opacity = "0";
setTimeout(() => {
  infoPanel.style.opacity = "1";
}, 150);

// ===== RESIZE =====
window.addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});