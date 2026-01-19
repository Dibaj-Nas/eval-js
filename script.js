
const cities = [
  { name: "Paris", lat: 48.85, lon: 2.35 },
  { name: "Lyon", lat: 45.75, lon: 4.85 },
  { name: "Marseille", lat: 43.30, lon: 5.37 },
  { name: "Bordeaux", lat: 44.84, lon: -0.57 },
  { name: "Lille", lat: 50.63, lon: 3.06 }
];

const searchInput = document.getElementById("search");
const cityList = document.getElementById("cityList");
const weatherDiv = document.getElementById("weather");


// TODO : écouter la saisie utilisateur (event input)
// TODO : filtrer les villes selon la saisie
// TODO : afficher la liste des villes correspondantes
// TODO : gérer le clic sur une ville
// TODO : requête AJAX vers Open-Meteo
// TODO : affichage météo dans le DOM
// TODO : gestion de la classe CSS active
// TODO : ne oublier pas des commentaires dans le code

// Écoute de l'événement 'input' sur le champ de recherche
searchInput.addEventListener("input", function(){
  const query = this.value.toLowerCase();

  // Réinitialisation de la liste
  cityList.innerHTML = "";

  // si le champs est vide, ne rien afficher
  if(query === "") {
    return;
  }

  // Filtrage des villes en fonction de la saisie utilisateur
  const filteredCities = cities.filter(city => city.name.toLowerCase().includes(query));

  // Parcours des villes filtrées pour créer les éléments de liste
  for(let i = 0; i < filteredCities.length; i++) {
    const city = filteredCities[i];
    const li = document.createElement("li");
    li.textContent = city.name;

    // Ajout d'un écouteur d'événment au clic sur chaque ville
    li.addEventListener("click", function() {

      // Je supprime la class 'active' sur tout les villes
      const allItems = cityList.querySelectorAll("li");
      for(let j = 0; j < allItems.length; j++) {
        allItems[j].classList.remove("active");
      }

      // Ajoute de class active sur la ville séléctionée
      this.classList.add("active");

      getWeather(city);
    });

    // Ajoute élément li à la liste
    cityList.appendChild(li);
  }
});

// Fonction pou récupérer la météo via l'API
function getWeather(city){

  // Je affiche un message de chargement 
  weatherDiv.innerHTML = "<p>Chargement de la météo...</p>";
  
  // Je utilise Requête AJAX la méthode fetche
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`)
    .then(response => response.json())
    
    .then(data => {
      
      // Récupération des données météo
      const weather = data.current_weather;

      // Affichage des données météo dans le DOM
      weatherDiv.innerHTML = `
        <h2>Météo à ${city.name}</h2>
        <p>Température : ${weather.temperature} °C</p>
        <p>Vitesse du vent : ${weather.windspeed} km/h</p>
        <p>Direction du vent : ${weather.winddirection} °</p>
        `;
    })
    // En cas de error je affiche error
    .catch(console.error(error));
}





