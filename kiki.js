var header = document.createElement("h2");
var image = document.createElement("img");
var desc = document.createElement("p");
image.src = "Miyazaki-Hayao-2008.webp";
image.class = "kikinoimg";
image.class = "right";
image.id = "pix";
desc.textContent = "At the review aggregator website Rotten Tomatoes, 98% of 47 reviews are positive for Kiki's Delivery Service, and the average rating is 8.1/10. The critics consensus reads, kiki's Delivery Service is a heartwarming, gorgeously-rendered tale of a young witch discovering her place in the world. Metacritic, another aggregator, collected 15 reviews and calculated an average rating of 85 out of 100, signifying [universal acclaim]. Initial reviews and reception for Kiki's Delivery Service were positive. Mark Schilling of The Japan Times gave a positive review, praising the realism of Kiki's character, as well as citing various scenes that emphasized it,[7] and Japanese filmmaker Akira Kurosawa also showed admiration for the film.[citation needed] The film also received similar acclaim in America once it was released there. On September 12, 1998, it was the first video release to be reviewed as a normal film on Siskel and Ebert rather than on the [Video Pick of the Week] section. Gene Siskel of the Chicago Tribune and Roger Ebert of the Chicago Sun-Times gave it two thumbs up"
header.textContnet = "Reception"
if (prompt("Would you like to see the reception? Type true if yes, type anything else if no") == "true") {
    document.getElementById("Reception").appendChild(header);
    document.getElementById("Reception").appendChild(image);
    document.getElementById("Reception").appendChild(desc); 
}
