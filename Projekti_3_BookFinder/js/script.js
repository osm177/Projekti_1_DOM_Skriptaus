// odotetaan, että sivu latautuu
$(document).ready(function () {

    // Kuunnellaan hakupainikkeen klikkausta.
    $("#searchButton").on("click", function () {

        // Haetaan käyttäjän kirjoittama hakusana.
        const searchTerm = $("#searchInput").val();

        // Tarkistetaan, ettei hakukenttä ole tyhjä.
        if (searchTerm.trim() === "") {
            $("#message").text("Kirjoita ensin kirjan tai kirjailijan nimi.");
            return;
        }

        // Näytetään latausviesti.
        $("#message").text("Haetaan kirjoja...");

        // Tyhjennetään aikaisemmat hakutulokset.
        $("#bookResults").empty();

        // Lähetetään AJAX-pyyntö Open Library API:lle.
        $.ajax({
            url: "https://openlibrary.org/search.json",
            method: "GET",
            dataType: "json",

            // Lähetetään hakusana API:lle.
            data: {
                q: searchTerm
            },

            // Tämä suoritetaan, kun haku onnistuu.
            success: function (data) {

                // Haetaan API:n palauttamat kirjat.
                const books = data.docs;

                // Tarkistetaan, löytyikö kirjoja.
                if (books.length === 0) {
                    $("#message").text("Kirjoja ei löytynyt.");
                    return;
                }

                // Näytetään hakutulosten määrä.
                $("#message").text(
                    "Löytyi " + books.length + " kirjaa. Näytetään esimmäiset 12."
                );

                // Käydään läpi enintään 12 kirjaa.
                books.slice(0, 12).forEach(function (book) {

                    // Haetaan kirjan nimi.
                    const title = book.title || "Tuntematon nimi";

                    // Haetaan kirjailijan nimi.
                    const author = book.author_name
                        ? book.author_name[0]
                        : "Tuntematon kirjailija";

                    // Haetaan julkaisuvuosi.
                    const year = book.first_publish_year || "Ei tiedossa";
                    const coverId = book.cover_i;

                    // tässä muodostetaan kansikuvan osoite.
                    const coverUrl = coverId
                        ? "https://covers.openlibrary.org/b/id/" + coverId + "-M.jpg"
                        : null;

                    // Luodaan HTML-elementti kirjaa varten.
                    const bookCard = $("<div>").addClass("col-12 col-sm-6 col-lg-3 mb-4");

                    // Luodaan kortin sisältö.
                    const card = $("<div>").addClass("card h-100 p-3");
                    
                    //lisätään kirjan kansikuva
                    if (coverUrl) {
                        console.log("Kansikuvan osoite:", coverUrl)
                        const coverImage = $("<img>")
                            .attr("src", coverUrl)
                            .attr("alt", "Kirjan kansikuva: " + title)
                            .addClass("img-fluid mb-3");
                        card.append(coverImage);
                    }
                    // luodaan linkki kirjan open library - sivulle.
                    card.append($("<h5>").text(title));
                    card.append($("<p>").text("Kirjailija: " + author));
                    card.append($("<p>").text("Julkaisuvuosi: " + year));
                    if (book.key) {
                        const bookLink = $("<a>")
                            .attr("href", "https://openlibrary.org" + book.key)
                            .attr("target", "_blank")
                            .attr("rel", "noopener noreferrer")
                            .addClass("btn btn-outline-primary btn-sm mt-2")
                            .text("Näytä kirja");

                        card.append(bookLink)
                    }

                    // Lisätään kortti hakutuloksiin.
                    bookCard.append(card);
                    $("#bookResults").append(bookCard);

                });
            },

            // Tämä suoritetaan, jos haku epäonnistuu.
            error: function () {
                $("#message").text("Kirjojen hakeminen epäonnistui. Yritä uudelleen.");
            }
        });

    });
    // käynnistetään haku myös enter-näppäimillä.
    $("#searchInput").on("keydown", function (event) {

        console.log("Näppäintä painettiin:", event.key);

        if (event.key === "Enter") {
            $("#searchButton").click();
        }
    });
});