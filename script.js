// script.js

document.addEventListener('DOMContentLoaded', function() {
    // 1. On sélectionne le bouton et l'élément de message par leur ID
    const bouton = document.getElementById('monBouton');
    const zoneMessage = document.getElementById('message');

    // 2. On attache un "écouteur d'événement" (event listener) au clic du bouton
    bouton.addEventListener('click', function() {
        // 3. Quand on clique, on modifie le contenu du message
        zoneMessage.textContent = "Action exécutée avec succès en JavaScript !";
        
        // Bonus : On change le style du bouton
        bouton.style.backgroundColor = '#ffc107'; // Jaune
        bouton.textContent = "Cliqué !";
    });
});
