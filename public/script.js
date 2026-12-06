
const coffeeList = document.getElementById("coffee-list");

// Coffee pictures
const coffeeImages = {
    "Espresso": "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800",
    "Cappuccino": "https://images.unsplash.com/photo-1534778101976-62847782c213?w=800",
    "Latte": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800",
    "Americano": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
    "Mocha": "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=800",
    "Cold Coffee": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800"
};

// Load coffee items
async function loadCoffees() {
    try {
        const response = await fetch("/api/coffees");

        if (!response.ok) {
            throw new Error("Unable to fetch coffees");
        }

        const coffees = await response.json();

        coffeeList.innerHTML = "";

        coffees.forEach((coffee, index) => {

            const card = document.createElement("div");
            card.className = "coffee-card";

            const image = coffeeImages[coffee.name] ||
                "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800";

            card.innerHTML = `
                <img
                    src="${image}"
                    alt="${coffee.name}"
                    class="coffee-image"
                    loading="lazy"
                >

                <div class="card-content">

                    <span class="coffee-number">
                        SIGNATURE COFFEE 0${index + 1}
                    </span>

                    <h2>${coffee.name}</h2>

                    <p>Crafted with love, served with warmth.</p>

                    <div class="vote-info">

                        <span class="vote-count">
                            ♥ ${coffee.votes} Votes
                        </span>

                        <button class="vote-btn"
                            onclick="voteCoffee('${coffee._id}', this)">
                            Vote Now ☕
                        </button>

                    </div>
                </div>
            `;

            coffeeList.appendChild(card);
        });

    } catch (error) {
        coffeeList.innerHTML =
            "<p>Unable to load coffee menu. Please try again.</p>";

        console.error(error);
    }
}

// Vote for coffee
async function voteCoffee(id, button) {

    button.disabled = true;
    button.textContent = "Voting...";

    try {
        const response = await fetch(`/api/coffees/${id}/vote`, {
            method: "POST"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Voting failed");
        }

        await loadCoffees();

    } catch (error) {
        alert("Voting failed. Please try again.");
        console.error(error);

        button.disabled = false;
        button.textContent = "Vote Now ☕";
    }
}

// Initial load
loadCoffees();
