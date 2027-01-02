// OWL PIC - BUILD THE LOOK
// Beginner voting demo using browser storage.

// Each category has three choices.
// Replace the emoji with product images later.

const categories = [
    {
        id: "shirts",
        name: "Shirts",
        icon: "👕",
        items: [
            { id: "shirt1", name: "Black Graphic Tee", emoji: "👕", image: "" },
            { id: "shirt2", name: "White Graphic Tee", emoji: "👕", image: "" },
            { id: "shirt3", name: "Red Graphic Tee", emoji: "👕", image: "" }
        ]
    },
    {
        id: "hats",
        name: "Hats",
        icon: "🧢",
        items: [
            { id: "hat1", name: "Black Cap", emoji: "🧢", image: "" },
            { id: "hat2", name: "Blue Cap", emoji: "🧢", image: "" },
            { id: "hat3", name: "Purple Cap", emoji: "🧢", image: "" }
        ]
    },
    {
        id: "jackets",
        name: "Jackets",
        icon: "🧥",
        items: [
            { id: "jacket1", name: "Black Jacket", emoji: "🧥", image: "" },
            { id: "jacket2", name: "Red Jacket", emoji: "🧥", image: "" },
            { id: "jacket3", name: "Sport Jacket", emoji: "🧥", image: "" }
        ]
    },
    {
        id: "pants",
        name: "Pants",
        icon: "👖",
        items: [
            { id: "pants1", name: "Black Cargo Pants", emoji: "👖", image: "" },
            { id: "pants2", name: "Gray Sweatpants", emoji: "👖", image: "" },
            { id: "pants3", name: "Black Joggers", emoji: "👖", image: "" }
        ]
    },
    {
        id: "gloves",
        name: "Football Gloves",
        icon: "🏈",
        items: [
            { id: "gloves1", name: "Black Gloves", emoji: "🧤", image: "" },
            { id: "gloves2", name: "White Gloves", emoji: "🧤", image: "" },
            { id: "gloves3", name: "Red Gloves", emoji: "🧤", image: "" }
        ]
    },
    {
        id: "cleats",
        name: "Football Cleats",
        icon: "🏈",
        items: [
            { id: "cleats1", name: "Black Cleats", emoji: "👟", image: "" },
            { id: "cleats2", name: "White Cleats", emoji: "👟", image: "" },
            { id: "cleats3", name: "Red Cleats", emoji: "👟", image: "" }
        ]
    },
    {
        id: "socks",
        name: "Socks",
        icon: "🧦",
        items: [
            { id: "socks1", name: "White Socks", emoji: "🧦", image: "" },
            { id: "socks2", name: "Black Socks", emoji: "🧦", image: "" },
            { id: "socks3", name: "Sport Socks", emoji: "🧦", image: "" }
        ]
    },
    
    {
        id: "shoes",
        name: "Shoes",
        icon: "👟",
        items: [
            { id: "shoes1", name: "White Sneakers", emoji: "👟", image: "" },
            { id: "shoes2", name: "Black Sneakers", emoji: "👟", image: "" },
            { id: "shoes3", name: "Red Sneakers", emoji: "👟", image: "" }
        ]
    },
    {
        id: "purses",
        name: "Purses & Bags",
        icon: "👜",
        items: [
            { id: "purses1", name: "Black Designer Handbag", emoji: "👜", image: "" },
            { id: "purses2", name: "Crossbody Bag", emoji: "👝", image: "" },
            { id: "purses3", name: "Travel Backpack", emoji: "🎒", image: "" }
        ]
    }
];

// Music is voted on separately from the outfit.
const songs = [
    { id: "song1", title: "Song Choice One", artist: "Artist Name" },
    { id: "song2", title: "Song Choice Two", artist: "Artist Name" },
    { id: "song3", title: "Song Choice Three", artist: "Artist Name" }
];

const STORAGE_KEY = "owlPicVotingDemo";

// Load votes saved in this browser.
let savedData;

try {
    savedData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
} catch (error) {
    savedData = {};
}

const votes = savedData.votes || {};
const selectedVotes = savedData.selectedVotes || {};
const musicVotes = savedData.musicVotes || {};
let selectedSong = savedData.selectedSong || null;

// Save the voting information.
function saveVotes() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
        votes,
        selectedVotes,
        musicVotes,
        selectedSong
    }));
}

// Find a product using its ID.
// Only render external destinations that use secure HTTPS URLs.
function getSafeExternalUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
        const url = new URL(value, window.location.origin);
        if (url.protocol !== "https:" || !url.hostname) return null;
        return url.href;
    } catch {
        return null;
    }
}

function findProduct(productId) {
    for (const category of categories) {
        const product = category.items.find(item => item.id === productId);

        if (product) {
            return product;
        }
    }

    return null;
}

// Display an image if supplied, otherwise show an emoji.
function imageHTML(item) {
    if (item.image) {
        return `
            <img
                src="${item.image}"
                alt="${item.name}"
                onerror="this.style.display='none'; this.parentElement.textContent='${item.emoji}'"
            >
        `;
    }

    return item.emoji;
}

// Create the category voting cards.
function displayCategories() {
    const container = document.getElementById("categories");

if (!container) return;

container.innerHTML = "";

    categories.forEach(category => {
        const card = document.createElement("div");
        card.className = "category-card";

        card.innerHTML = `
            <div class="category-title">
                <span class="category-icon">${category.icon}</span>
                <div>
                    <h3>${category.name}</h3>
                    <p>Vote for your favorite</p>
                </div>
            </div>

            <div class="product-options">
                ${category.items.map(item => {
                    const count = votes[item.id] || 0;
                    const alreadyVoted = selectedVotes[category.id] === item.id;

                    return `
                        <div class="product ${alreadyVoted ? "selected" : ""}">
                            <div class="product-image">
                                ${imageHTML(item)}
                            </div>

                            <h4>${item.name}</h4>

                            <div class="vote-count">
                                ❤️ ${count}
                            </div>

                            <button
                                class="vote-button"
                                onclick="voteForProduct('${category.id}', '${item.id}')"
                            >
                                ${alreadyVoted ? "✓ Voted" : "❤️ Vote"}
                            </button>
                        </div>
                    `;
                }).join("")}
            </div>
        `;

        container.appendChild(card);
    });
}

// Vote for a product.
// A visitor gets one active vote per category.
// They can change their vote later.
// REQUIRE LOGIN BEFORE PRODUCT VOTING

// REQUIRE LOGIN BEFORE PRODUCT VOTING


async function voteForProduct(categoryId, productId) {
    try {
        // Require the user to sign in before voting.
        const loggedIn = await checkUserLogin();
        if (!loggedIn) return;

        // Get the signed-in user's account.
        const { data: { user }, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) throw userError;
        if (!user) return;

        // Find the product's actual database ID.
        const { data: product, error: productError } =
            await supabaseClient
                .from("product_catalog")
                .select("id")
                .eq("product_key", productId)
                .eq("category", categoryId)
                .single();

        if (productError) throw productError;

        // Remember the user's previous selection.
        const previousVote = selectedVotes[categoryId];

        if (previousVote === productId) return;

        // Save or change the user's vote in Supabase.
        const { error: voteError } = await supabaseClient
            .from("product_votes")
            .upsert(
                {
                    product_id: product.id,
                    user_id: user.id,
                    category: categoryId
                },
                {
                    onConflict: "user_id,category"
                }
            );

        if (voteError) throw voteError;

        // Update the displayed counts after the database succeeds.
        if (previousVote) {
            votes[previousVote] = Math.max(
                0,
                (votes[previousVote] || 0) - 1
            );
        }

        votes[productId] = (votes[productId] || 0) + 1;
        selectedVotes[categoryId] = productId;

        displayCategories();
        displayWinningLook();
        displayOutfitPreview();
displayTrendingProducts(currentTrendingCategory);
    displayPersonalizedRecommendations();
    } catch (error) {
        console.error("Product voting error:", error);
        alert("Your vote could not be saved. Please try again.");
    }
}

  
// Find the most-liked item in a category.
// If there is a tie, the first item in the list wins.
function getWinner(category) {
    let winner = category.items[0];

    category.items.forEach(item => {
        if ((votes[item.id] || 0) > (votes[winner.id] || 0)) {
            winner = item;
        }
    });

    return winner;
}

// Display the winning item from every category.
function displayWinningLook() {
   const container = document.getElementById("winning-look");

if (!container) return;

container.innerHTML = "";

    categories.forEach(category => {
        const winner = getWinner(category);

        const winnerCard = document.createElement("div");
        winnerCard.className = "winning-item";

        winnerCard.innerHTML = `
            <div class="product-image">
                ${imageHTML(winner)}
            </div>

            <div>
                <h4>${category.name}</h4>
                <p>${winner.name} • ❤️ ${votes[winner.id] || 0} votes</p>
            </div>
        `;

        container.appendChild(winnerCard);
    });

    const total = Object.values(votes).reduce(
        (sum, count) => sum + count,
        0
    );

    document.getElementById("total-votes").textContent =
        `Total votes: ${total}`;
}


function displayOutfitPreview() {
    const container = document.getElementById("outfit-preview-items");

    if (!container) return;

    container.innerHTML = "";

    // Get the community winner from every category.
    const winningProducts = categories.map(category => ({
        category: category,
        product: getWinner(category)
    }));

    // Compare the winning shoes and cleats.
    const shoesWinner = winningProducts.find(
        item => item.category.id === "shoes"
    );

    const cleatsWinner = winningProducts.find(
        item => item.category.id === "cleats"
    );

    const shoesVotes = shoesWinner
        ? (votes[shoesWinner.product.id] || 0)
        : -1;

    const cleatsVotes = cleatsWinner
        ? (votes[cleatsWinner.product.id] || 0)
        : -1;

    // Display only the footwear category with more votes.
    const footwearCategory = shoesVotes >= cleatsVotes
        ? "shoes"
        : "cleats";

    // Build the community Winning Look.
    winningProducts.forEach(({ category, product }) => {

        // Never show shoes and cleats together.
        if (
            (category.id === "shoes" || category.id === "cleats") &&
            category.id !== footwearCategory
        ) {
            return;
        }

        const item = document.createElement("div");

        item.className = `outfit-item outfit-${category.id}`;

        item.innerHTML = `
            <div class="outfit-product-image">
                ${imageHTML(product)}
            </div>
            <p>${product.name}</p>
            <small>${votes[product.id] || 0} votes</small>
        `;

        container.appendChild(item);
    });
}

// Display music voting cards.

// OWL PIC MUSIC - LOAD APPROVED SONGS FROM SUPABASE

let approvedMusicSongs = [];
let musicVoteCounts = {};
let selectedMusicVotes = {};

async function loadMusicFromSupabase() {
    const container = document.getElementById("music-list");

    if (!container) return;

    container.textContent = "Loading approved music...";

    try {
        const { data: songs, error: songsError } = await supabaseClient
            .from("music_submissions")
            .select("id,title,artist,genre,external_url,provider,artwork_url,created_at")
            .eq("status", "approved")
            .order("created_at", { ascending: false });

        if (songsError) throw songsError;

        const { data: votes, error: votesError } = await supabaseClient
            .from("music_votes")
            .select("submission_id,user_id,genre");

        if (votesError) throw votesError;

        const { data: userData, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) throw userError;

        const currentUserId = userData.user?.id;

        approvedMusicSongs = songs || [];
        musicVoteCounts = {};
        selectedMusicVotes = {};

        (votes || []).forEach(vote => {
            musicVoteCounts[vote.submission_id] =
                (musicVoteCounts[vote.submission_id] || 0) + 1;

            if (currentUserId && vote.user_id === currentUserId) {
                selectedMusicVotes[vote.genre] = vote.submission_id;
            }
        });

        displayMusic();
        displayGoGoMusic(currentGoGoCategory);

    } catch (error) {
        console.error("Music loading error:", error);
        container.textContent = "Unable to load music right now. Please refresh.";
    }
}


// DISPLAY APPROVED MUSIC

function displayMusic() {
    const container = document.getElementById("music-list");

    if (!container) return;

    container.innerHTML = "";

    if (approvedMusicSongs.length === 0) {
        container.textContent = "No approved songs available yet.";
        return;
    }

    approvedMusicSongs.forEach(song => {
        const genre = song.genre || "Other";
        const count = musicVoteCounts[song.id] || 0;
        const alreadyVoted = selectedMusicVotes[genre] === song.id;

        const card = document.createElement("div");
        card.className = "music-card";

        const note = document.createElement("div");
        note.className = "music-note";
        note.textContent = "🎵";

        if (song.artwork_url) {
            const artwork = document.createElement("img");
            artwork.src = song.artwork_url;
            artwork.alt = song.title + " artwork";
            artwork.style.width = "100%";
            artwork.style.maxWidth = "160px";
            artwork.style.borderRadius = "10px";
            card.appendChild(artwork);
        } else {
            card.appendChild(note);
        }

        const title = document.createElement("h3");
        title.textContent = song.title;

        const artist = document.createElement("p");
        artist.textContent = song.artist;

        const genreLabel = document.createElement("p");
        genreLabel.textContent = genre;

        const voteCount = document.createElement("div");
        voteCount.className = "vote-count";
        voteCount.textContent = "❤️ " + count + " votes";

        const button = document.createElement("button");
        button.className = "vote-button";
        button.textContent = alreadyVoted ? "✓ Liked" : "❤️ Vote";

        button.addEventListener("click", () => {
            voteForSong(song.id);
        });

        card.appendChild(title);
        card.appendChild(artist);
        card.appendChild(genreLabel);

        const goGoCategories = [
            "New Go-Go Bands",
            "Old School Go-Go Bands",
            "Independent DMV Artists"
        ];
        const isGoGoSong = goGoCategories.some(category =>
            category.toLowerCase() === genre.trim().toLowerCase()
        );

        if (isGoGoSong) {
            const goGoTag = document.createElement("span");
            goGoTag.className = "gogo-discovery-tag";
            goGoTag.textContent = "🥁 GO-GO";
            card.appendChild(goGoTag);

            const goGoLink = document.createElement("a");
            goGoLink.className = "gogo-discovery-link";
            goGoLink.href = "#gogo";
            goGoLink.textContent = "Explore this Go-Go category";
            goGoLink.addEventListener("click", () => {
                const matchingTab = document.querySelector(
                    '.gogo-category-btn[data-gogo-category="' + genre + '"]'
                );
                if (matchingTab) {
                    document.querySelectorAll(".gogo-category-btn").forEach(tab => {
                        tab.classList.toggle("active", tab === matchingTab);
                    });
                    displayGoGoMusic(genre);
                }
            });
            card.appendChild(goGoLink);
        }

        card.appendChild(voteCount);
        card.appendChild(button);

        const safeSongUrl = getSafeExternalUrl(song.external_url);
        if (safeSongUrl) {
            const link = document.createElement("a");
            link.href = safeSongUrl;
            link.textContent = "Listen on " + (song.provider || "music service");
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            card.appendChild(link);
        }

        container.appendChild(card);
    });
}


// =====================================
// OWL PIC - DEDICATED GO-GO MUSIC
// =====================================

let currentGoGoCategory = "New Go-Go Bands";

function displayGoGoMusic(category = currentGoGoCategory) {
    const container = document.getElementById("gogo-music-list");
    if (!container) return;

    currentGoGoCategory = category;
    container.innerHTML = "";

    const songs = approvedMusicSongs.filter(song =>
        (song.genre || "").trim().toLowerCase() === category.toLowerCase()
    );

    if (songs.length === 0) {
        container.textContent =
            "No approved music in this category yet. Artists can submit music through OWL PIC Music Zone.";
        return;
    }

    songs.forEach(song => {
        const genre = song.genre || "Go-Go";
        const count = musicVoteCounts[song.id] || 0;
        const alreadyVoted = selectedMusicVotes[genre] === song.id;

        const card = document.createElement("div");
        card.className = "music-card";

        if (song.artwork_url) {
            const artwork = document.createElement("img");
            artwork.src = song.artwork_url;
            artwork.alt = song.title + " artwork";
            artwork.loading = "lazy";
            artwork.style.width = "100%";
            artwork.style.maxWidth = "160px";
            artwork.style.borderRadius = "10px";
            card.appendChild(artwork);
        } else {
            const note = document.createElement("div");
            note.className = "music-note";
            note.textContent = "🥁";
            card.appendChild(note);
        }

        const title = document.createElement("h3");
        title.textContent = song.title;
        const artist = document.createElement("p");
        artist.textContent = song.artist;
        const voteCount = document.createElement("div");
        voteCount.className = "vote-count";
        voteCount.textContent = "❤️ " + count + " votes";

        const button = document.createElement("button");
        button.className = "vote-button";
        button.textContent = alreadyVoted ? "✓ Liked" : "❤️ Vote";
        button.addEventListener("click", () => voteForSong(song.id));

        card.appendChild(title);
        card.appendChild(artist);
        card.appendChild(voteCount);
        card.appendChild(button);

        const safeSongUrl = getSafeExternalUrl(song.external_url);
        if (safeSongUrl) {
            const link = document.createElement("a");
            link.href = safeSongUrl;
            link.textContent = "Listen on " + (song.provider || "music service");
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            card.appendChild(link);
        }

        container.appendChild(card);
    });
}

function initializeGoGoMusicTabs() {
    document.querySelectorAll(".gogo-category-btn").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".gogo-category-btn").forEach(tab => {
                tab.classList.toggle("active", tab === button);
            });
            displayGoGoMusic(button.dataset.gogoCategory);
        });
    });
}

// MUSIC VOTING - ONE ACTIVE VOTE PER GENRE

async function voteForSong(songId) {
    const loggedIn = await checkUserLogin();

    if (!loggedIn) return;

    try {
        const { data, error } = await supabaseClient.rpc(
            "cast_music_vote",
            {
                p_submission_id: songId
            }
        );

        if (error) throw error;

        console.log("Music vote recorded:", data);

        await loadMusicFromSupabase();

    } catch (error) {
        console.error("Music voting error:", error);
        alert("Your music vote could not be saved. Please try again.");
    }
}

// Start the website.
// Start the website.
displayCategories();
displayWinningLook();
displayOutfitPreview();

// OWL PIC - SUPABASE CONNECTION

const SUPABASE_URL = "https://djustjxfcfexlysqgdyq.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_uo5uRAaC1mCk1txpLXPCOQ_47T7qk2A";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log("OWL PIC connected to Supabase!");


// =====================================
// OWL PIC - PIC A PLAY
// LOAD SPORTS AND SPORT POSITIONS
// =====================================

let selectedPicASportKey = null;
let selectedPicAPosition = null;
let selectedPicAPositionId = null;
let selectedPicAPositionKey = null;

async function loadPicAPlaySports() {
    const container = document.querySelector(".pic-a-play-sport-buttons");
    const message = document.getElementById("pic-a-play-message");

    if (!container) return;

    try {
        const { data: sports, error } = await supabaseClient
            .from("sports_catalog")
            .select("sport_key, sport_name, sport_emoji")
            .eq("is_active", true);

        if (error) throw error;

        if (!sports || sports.length === 0) {
            if (message) message.textContent = "No sports available yet.";
            return;
        }

        const sportOrder = [
            "basketball", "football", "baseball",
            "soccer", "tennis", "hockey",
            "rugby", "boxing", "mma"
        ];

        sports.sort((a, b) => {
            const aIndex = sportOrder.indexOf(a.sport_key);
            const bIndex = sportOrder.indexOf(b.sport_key);

            return (aIndex === -1 ? 999 : aIndex) -
                   (bIndex === -1 ? 999 : bIndex);
        });

        container.innerHTML = "";

        let positionContainer = document.getElementById(
            "pic-a-play-position-buttons"
        );

        if (!positionContainer) {
            positionContainer = document.createElement("div");
            positionContainer.id = "pic-a-play-position-buttons";
            positionContainer.className = "pic-a-play-position-buttons";
            container.insertAdjacentElement("afterend", positionContainer);
        }

        sports.forEach((sport, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "pic-sport-btn";
            button.dataset.sport = sport.sport_key;

            button.textContent =
                `${sport.sport_emoji || "🏆"} ${sport.sport_name.toUpperCase()}`;

            button.addEventListener("click", async function () {
                container.querySelectorAll(".pic-sport-btn")
                    .forEach(btn => btn.classList.remove("active"));

                button.classList.add("active");

                selectedPicASportKey = sport.sport_key;
                selectedPicAPosition = null;
                selectedPicAPositionId = null;
                selectedPicAPositionKey = null;

                await loadPicAPlayPositions(sport.sport_key);
            });

            // Add each sport button to the page.
            container.appendChild(button);

            // Select the first sport when the page loads.
            if (index === 0) {
                button.classList.add("active");
                selectedPicASportKey = sport.sport_key;
            }
        });

        if (sports.length > 0) {
            await loadPicAPlayPositions(sports[0].sport_key);
        }

        console.log("PIC A PLAY sports loaded:", sports);

    } catch (error) {
        console.error("PIC A PLAY sports error:", error);

        if (message) {
            message.textContent =
                "Unable to load sports. Please refresh.";
        }
    }
}


// =====================================
// LOAD POSITIONS FOR SELECTED SPORT
// =====================================

async function loadPicAPlayPositions(sportKey) {
    const positionContainer = document.getElementById(
        "pic-a-play-position-buttons"
    );

    const message = document.getElementById("pic-a-play-message");

    if (!positionContainer) return;

    positionContainer.innerHTML = "";

    if (message) {
        message.textContent = "Loading available positions...";
    }

    try {
        const { data: positions, error } = await supabaseClient
            .from("sports_positions")
            .select("id, sport_key, position_key, position_name, sort_order, is_active")
            .eq("sport_key", sportKey)
            .eq("is_active", true)
            .order("sort_order", { ascending: true });

        if (error) throw error;

        if (!positions || positions.length === 0) {
            if (message) {
                message.textContent =
                    "No active positions are available for this sport yet.";
            }
            return;
        }

        if (message) {
            message.textContent = "Choose a position to explore the plays.";
        }

        const heading = document.createElement("h3");
        heading.className = "pic-a-play-position-heading";
        heading.textContent = "SELECT A POSITION";

        positionContainer.appendChild(heading);

        positions.forEach(position => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "pic-position-btn";
            button.textContent = position.position_name;

            button.addEventListener("click", async function () {
                positionContainer
                    .querySelectorAll(".pic-position-btn")
                    .forEach(btn => btn.classList.remove("active"));

                button.classList.add("active");

                selectedPicAPosition = position.position_name;
                selectedPicAPositionId = position.id;
                selectedPicAPositionKey = position.position_key;
await loadPicAPlayPlays(
    selectedPicASportKey,
    selectedPicAPositionId
);

                // After the plays load, bring the play choices into view.
                const playList = document.getElementById("pic-a-play-list");
                if (playList) {
                    playList.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }

                console.log("PIC A PLAY selection:", {
                    sport: selectedPicASportKey,
                    position: selectedPicAPosition,
                    positionId: selectedPicAPositionId,
                    positionKey: selectedPicAPositionKey
                });
            });

            positionContainer.appendChild(button);
        });

    } catch (error) {
        console.error("PIC A PLAY positions error:", error);

        if (message) {
            message.textContent =
                "Unable to load positions. Please try again.";
        }
    }
}
// =====================================
// OWL PIC - LOAD APPROVED PLAYS
// =====================================


async function loadPicAPlayPlays(sportKey, positionId) {
    const container = document.getElementById("pic-a-play-list");
    const message = document.getElementById("pic-a-play-message");

    if (!container) return;
    container.innerHTML = "";

    if (message) message.textContent = "Loading plays...";

    try {
        const { data: positionLinks, error: positionError } =
            await supabaseClient
                .from("sports_play_positions")
                .select("play_id")
                .eq("position_id", positionId)
                .eq("sport_key", sportKey);

        if (positionError) throw positionError;

        if (!positionLinks || positionLinks.length === 0) {
            if (message) message.textContent =
                "No approved plays available for this position yet. Be the first to submit one!";
            return;
        }

        const playIds = [...new Set(positionLinks.map(item => item.play_id))];

        const { data: plays, error: playsError } =
            await supabaseClient
                .from("sports_plays")
                .select("id, sport_key, category_key, play_name, description, video_url, source")
                .in("id", playIds)
                .eq("sport_key", sportKey)
                .eq("status", "approved");

        if (playsError) throw playsError;

        if (!plays || plays.length === 0) {
            if (message) message.textContent =
                "No approved plays available for this position yet. Be the first to submit one!";
            return;
        }

        // Load active photos/videos for all plays in one request.
        const { data: mediaRows, error: mediaError } =
            await supabaseClient
                .from("sports_play_media")
                .select("id, play_id, media_type, media_url, thumbnail_url, alt_text, display_order")
                .in("play_id", plays.map(play => play.id))
                .eq("is_active", true)
                .order("display_order", { ascending: true });

        if (mediaError) throw mediaError;

        const mediaByPlay = new Map();
        (mediaRows || []).forEach(item => {
            if (!mediaByPlay.has(item.play_id)) mediaByPlay.set(item.play_id, []);
            mediaByPlay.get(item.play_id).push(item);
        });

        if (message) message.textContent = `${plays.length} plays available.`;

        plays.forEach(play => {
            const card = document.createElement("div");
            card.className = "pic-play-card pic-a-play-card";

            const title = document.createElement("h3");
            title.textContent = play.play_name || "Sports Play";
            card.appendChild(title);

            // Give Logo Shot its OWL PIC center-court identity.
            if (play.play_name === "Logo Shot") {
                const logoStage = document.createElement("div");
                logoStage.className = "pic-logo-shot-stage";

                const courtLabel = document.createElement("span");
                courtLabel.className = "pic-logo-shot-court-label";
                courtLabel.textContent = "CENTER COURT";

                const logo = document.createElement("img");
                logo.className = "pic-logo-shot-logo";
                logo.src = "images/Regal%20Purple%20Owl%20Graffiti%20Logo.png";
                logo.alt = "OWL PIC logo at center court";
                logo.loading = "lazy";

                const brandLabel = document.createElement("strong");
                brandLabel.className = "pic-logo-shot-brand-label";
                brandLabel.textContent = "OWL PIC";

                logoStage.appendChild(courtLabel);
                logoStage.appendChild(logo);
                logoStage.appendChild(brandLabel);
                card.appendChild(logoStage);
            }

            if (play.description) {
                const description = document.createElement("p");
                description.textContent = play.description;
                card.appendChild(description);
            }

            const playMedia = mediaByPlay.get(play.id) || [];
            playMedia.forEach(item => {
                let mediaUrl = item.media_url || "";
                if (mediaUrl && !/^https:\/\//i.test(mediaUrl)) {
                    const { data: publicData } = supabaseClient.storage
                        .from("sports-play-media")
                        .getPublicUrl(mediaUrl);
                    mediaUrl = publicData && publicData.publicUrl ? publicData.publicUrl : "";
                }

                const safeMediaUrl = getSafeExternalUrl(mediaUrl);
                if (!safeMediaUrl) return;

                const mediaBox = document.createElement("div");
                mediaBox.className = "pic-play-media";

                if (item.media_type === "image") {
                    const image = document.createElement("img");
                    image.src = safeMediaUrl;
                    image.alt = item.alt_text || play.play_name || "OWL PIC sports play";
                    image.loading = "lazy";
                    mediaBox.appendChild(image);
                } else if (item.media_type === "video" && /\.(mp4|webm|ogg)(\?|$)/i.test(safeMediaUrl)) {
                    const video = document.createElement("video");
                    video.src = safeMediaUrl;
                    video.controls = true;
                    video.preload = "metadata";
                    video.playsInline = true;
                    if (item.thumbnail_url) {
                        let thumbnailUrl = item.thumbnail_url;
                        if (!/^https:\/\//i.test(thumbnailUrl)) {
                            const { data: thumbData } = supabaseClient.storage
                                .from("sports-play-media")
                                .getPublicUrl(thumbnailUrl);
                            thumbnailUrl = thumbData && thumbData.publicUrl ? thumbData.publicUrl : "";
                        }
                        const safeThumbnail = getSafeExternalUrl(thumbnailUrl);
                        if (safeThumbnail) video.poster = safeThumbnail;
                    }
                    mediaBox.appendChild(video);
                } else {
                    const link = document.createElement("a");
                    link.href = safeMediaUrl;
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                    link.textContent = "Watch Play Video";
                    mediaBox.appendChild(link);
                }

                card.appendChild(mediaBox);
            });

            // Keep the existing play video link as a fallback for older records.
            if (playMedia.length === 0) {
                const safePlayUrl = getSafeExternalUrl(play.video_url);
                if (safePlayUrl) {
                    const link = document.createElement("a");
                    link.href = safePlayUrl;
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                    link.textContent = "Watch Play";
                    card.appendChild(link);
                }
            }

            container.appendChild(card);
        });

    } catch (error) {
        console.error("PIC A PLAY loading error:", error);
        if (message) message.textContent =
            "Unable to load plays. Please try again.";
    }
}

// Make the Pic A Play navigation link land on the position selector.
// The position selector is created dynamically after sports load, so resolve it on click.
const picAPlayNavLink = document.querySelector('nav a[href="#pic-a-play-position-buttons"]');
if (picAPlayNavLink) {
    picAPlayNavLink.addEventListener("click", function (event) {
        event.preventDefault();

        const positionSelector = document.getElementById("pic-a-play-position-buttons");
        const sportSelector = document.querySelector(".pic-a-play-sport-buttons");
        const destination = positionSelector || sportSelector;

        if (destination) {
            destination.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
}

// Load Pic a Play sports when the page starts.
loadPicAPlaySports();

// LOAD MUSIC FROM SUPABASE
// =====================================
// OWL PIC - GO-GO SPONSORED ADVERTISING
// Uses the existing universal advertising campaign system.
// =====================================

async function loadGoGoSponsoredAds() {
    const container = document.getElementById("gogo-sponsored-content");
    const sponsoredArea = document.querySelector(".gogo-sponsored-area");
    if (!container || !sponsoredArea) return;

    sponsoredArea.hidden = true;
    container.textContent = "";

    try {
        const { data: placements, error: placementError } =
            await supabaseClient
                .from("advertising_ad_placements")
                .select("ad_id")
                .eq("section_key", "gogo")
                .eq("is_active", true);

        if (placementError) throw placementError;

        const adIds = [...new Set((placements || []).map(item => item.ad_id).filter(Boolean))];

        if (adIds.length === 0) return;

        const { data: ads, error: adsError } =
            await supabaseClient
                .from("advertising_campaign_ads")
                .select("id, campaign_id, ad_name, creative_type, creative_url, destination_url, display_order")
                .in("id", adIds);

        if (adsError) throw adsError;

        const campaignIds = [...new Set((ads || []).map(ad => ad.campaign_id).filter(Boolean))];
        if (campaignIds.length === 0) return;

        const { data: campaigns, error: campaignsError } =
            await supabaseClient
                .from("advertising_campaigns")
                .select("id, status, start_at, end_at")
                .in("id", campaignIds)
                .eq("status", "approved");

        if (campaignsError) throw campaignsError;

        const now = Date.now();
        const activeCampaignIds = new Set((campaigns || [])
            .filter(campaign =>
                (!campaign.start_at || new Date(campaign.start_at).getTime() <= now) &&
                (!campaign.end_at || new Date(campaign.end_at).getTime() >= now)
            )
            .map(campaign => campaign.id));

        const activeAds = (ads || [])
            .filter(ad => activeCampaignIds.has(ad.campaign_id) && ad.creative_url)
            .sort((left, right) => (left.display_order || 0) - (right.display_order || 0));

        container.innerHTML = "";

        if (activeAds.length === 0) return;

        activeAds.forEach(ad => {
            let creativeUrl;
            try {
                creativeUrl = new URL(ad.creative_url);
                if (creativeUrl.protocol !== "https:") return;
            } catch {
                return;
            }

            const card = document.createElement("div");
            card.className = "gogo-sponsored-card";

            const title = document.createElement("p");
            title.className = "gogo-sponsored-title";
            title.textContent = ad.ad_name || "Sponsored promotion";
            card.appendChild(title);

            let creative;
            if (ad.creative_type === "video") {
                creative = document.createElement("video");
                creative.controls = true;
                creative.preload = "metadata";
                creative.src = creativeUrl.href;
            } else {
                creative = document.createElement("img");
                creative.src = creativeUrl.href;
                creative.alt = ad.ad_name || "Sponsored Go-Go promotion";
                creative.loading = "lazy";
            }
            creative.className = "gogo-sponsored-creative";

            if (ad.destination_url) {
                try {
                    const destination = new URL(ad.destination_url);
                    if (destination.protocol === "https:") {
                        const link = document.createElement("a");
                        link.href = destination.href;
                        link.target = "_blank";
                        link.rel = "noopener noreferrer";
                        link.appendChild(creative);
                        card.appendChild(link);
                    } else {
                        card.appendChild(creative);
                    }
                } catch {
                    card.appendChild(creative);
                }
            } else {
                card.appendChild(creative);
            }

            container.appendChild(card);
        });

        if (container.children.length > 0) {
            sponsoredArea.hidden = false;
        }
    } catch (error) {
        console.error("Go-Go advertising could not be loaded:", error);
        container.textContent = "";
        sponsoredArea.hidden = true;
    }
}

initializeGoGoMusicTabs();
loadMusicFromSupabase();
loadGoGoSponsoredAds();
 // OWL PIC - APPLE MUSIC CATALOG SEARCH
// Search clean music only. OWL PIC does not host or play songs.

let owlPicSelectedAppleTrack = null;
let owlPicAppleSearchResults = [];

function searchOwlPicAppleMusic(searchTerm) {
    return new Promise((resolve, reject) => {
        const callbackName =
            "owlPicAppleCallback_" + Date.now();

        const script = document.createElement("script");

        function cleanup() {
            delete window[callbackName];

            if (script.parentNode) {
                script.parentNode.removeChild(script);
            }
        }

        window[callbackName] = function (data) {
            cleanup();
            resolve(data);
        };

        script.onerror = function () {
            cleanup();
            reject(new Error("Apple Music search could not be completed."));
        };

        const parameters = new URLSearchParams({
            term: searchTerm,
            country: "us",
            media: "music",
            entity: "song",
            limit: "15",
            explicit: "No",
            callback: callbackName
        });

        script.src =
            "https://itunes.apple.com/search?" +
            parameters.toString();

        document.head.appendChild(script);
    });
}


// Apple Music search controls
const appleSearchButton =
    document.getElementById("apple-music-search-button");

const appleSearchInput =
    document.getElementById("apple-music-search-input");

const appleSearchResults =
    document.getElementById("apple-music-search-results");


if (appleSearchButton && appleSearchInput && appleSearchResults) {

    appleSearchButton.addEventListener("click", async function () {

        const searchTerm = appleSearchInput.value.trim();

        if (!searchTerm) {
            appleSearchResults.textContent =
                "Enter a song title or artist to search.";
            return;
        }

        appleSearchButton.disabled = true;
        appleSearchResults.textContent = "Searching Apple Music...";

        try {
            const data = await searchOwlPicAppleMusic(searchTerm);

            // Accept only verified clean or non-explicit tracks.
            owlPicAppleSearchResults = (data.results || []).filter(track =>
                track.kind === "song" &&
                track.trackId &&
                track.trackName &&
                track.artistName &&
                track.trackViewUrl &&
                ["notExplicit", "cleaned"].includes(
                    track.trackExplicitness
                )
            );

            appleSearchResults.innerHTML = "";

            if (owlPicAppleSearchResults.length === 0) {
                appleSearchResults.textContent =
                    "No verified clean songs were found. Try another search.";
                return;
            }

            owlPicAppleSearchResults.forEach((track, index) => {

                const card = document.createElement("div");
                card.className = "apple-music-result";

                const title = document.createElement("h4");
                title.textContent = track.trackName;

                const artist = document.createElement("p");
                artist.textContent = track.artistName;

                const cleanStatus = document.createElement("p");
                cleanStatus.textContent =
                    track.trackExplicitness === "cleaned"
                        ? "Clean edited version"
                        : "Non-explicit version";

                const appleLink = document.createElement("a");
                appleLink.href = track.trackViewUrl;
                appleLink.target = "_blank";
                appleLink.rel = "noopener noreferrer";
                appleLink.textContent = "View Apple Music listing";

                const selectButton = document.createElement("button");
                selectButton.type = "button";
                selectButton.textContent = "SELECT THIS SONG";

                selectButton.addEventListener("click", function () {
                    selectOwlPicAppleTrack(index);
                });

                card.appendChild(title);
                card.appendChild(artist);
                card.appendChild(cleanStatus);
                card.appendChild(appleLink);
                card.appendChild(selectButton);

                appleSearchResults.appendChild(card);
            });

        } catch (error) {
            console.error("Apple Music search error:", error);

            appleSearchResults.textContent =
                "Search failed. Please try again.";
        } finally {
            appleSearchButton.disabled = false;
        }
    });
}


// Fill in the submission form when a song is selected.

function selectOwlPicAppleTrack(index) {

    const track = owlPicAppleSearchResults[index];

    if (!track) return;

    owlPicSelectedAppleTrack = track;

    // Automatically fill in song information.
    document.getElementById("music-title").value =
        track.trackName;

    document.getElementById("music-artist").value =
        track.artistName;

    document.getElementById("music-link").value =
        track.trackViewUrl;

    // Match Apple's genre to an OWL PIC genre.
    const appleGenre = (track.primaryGenreName || "").toLowerCase();

    let selectedGenre = "Other / Independent";

    if (appleGenre.includes("hip-hop") || appleGenre.includes("rap")) {
        selectedGenre = "Hip-Hop / Rap";
    } else if (appleGenre.includes("r&b") || appleGenre.includes("soul")) {
        selectedGenre = "R&B / Soul";
    } else if (appleGenre.includes("gospel") || appleGenre.includes("christian")) {
        selectedGenre = "Gospel / Christian";
    } else if (appleGenre.includes("african") || appleGenre.includes("afrobeats")) {
        selectedGenre = "Afrobeats / African";
    } else if (appleGenre.includes("pop")) {
        selectedGenre = "Pop";
    } else if (appleGenre.includes("rock") || appleGenre.includes("alternative")) {
        selectedGenre = "Rock / Alternative";
    } else if (appleGenre.includes("country")) {
        selectedGenre = "Country";
    } else if (appleGenre.includes("jazz")) {
        selectedGenre = "Jazz";
    } else if (appleGenre.includes("blues")) {
        selectedGenre = "Blues";
    } else if (appleGenre.includes("reggae") || appleGenre.includes("dancehall")) {
        selectedGenre = "Reggae / Dancehall";
    } else if (appleGenre.includes("latin")) {
        selectedGenre = "Latin / Reggaeton";
    } else if (appleGenre.includes("electronic") || appleGenre.includes("edm")) {
        selectedGenre = "Electronic / EDM";
    } else if (appleGenre.includes("house") || appleGenre.includes("techno")) {
        selectedGenre = "House / Techno";
    } else if (appleGenre.includes("classical")) {
        selectedGenre = "Classical";
    } else if (appleGenre.includes("indie")) {
        selectedGenre = "Indie";
    } else if (appleGenre.includes("metal") || appleGenre.includes("punk")) {
        selectedGenre = "Metal / Punk";
    } else if (appleGenre.includes("folk")) {
        selectedGenre = "Folk";
    } else if (appleGenre.includes("k-pop") || appleGenre.includes("j-pop")) {
        selectedGenre = "K-Pop / J-Pop";
    } else if (appleGenre.includes("dance")) {
        selectedGenre = "Dance";
    } else if (appleGenre.includes("soundtrack")) {
        selectedGenre = "Soundtracks";
    }

    document.getElementById("music-genre").value =
        selectedGenre;

    document.getElementById("music-submission-message").textContent =
        "Song selected! Genre automatically filled in. Review your details and submit.";

    // Smoothly move down to the submission button.
    const submitButton =
        document.querySelector("#music-submission-form button[type='submit']");

    if (submitButton) {
        submitButton.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}


// =====================================
// OWL PIC - SAVE MUSIC TO SUPABASE
// MUSIC SECTION ONLY
// =====================================

const musicSubmissionForm =
    document.getElementById("music-submission-form");

if (musicSubmissionForm) {

    musicSubmissionForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const message =
            document.getElementById("music-submission-message");

        const submitButton =
            musicSubmissionForm.querySelector('button[type="submit"]');

        const genre =
            document.getElementById("music-genre").value.trim();

        const title =
            document.getElementById("music-title").value.trim();

        const artist =
            document.getElementById("music-artist").value.trim();

        const externalUrl =
            document.getElementById("music-link").value.trim();

        if (!genre || !title || !artist || !externalUrl) {
            message.textContent = "Please complete all music fields.";
            return;
        }

        // Require a supported music platform.
        let musicUrl;
        let provider;

        try {
            musicUrl = new URL(externalUrl);

            if (musicUrl.protocol !== "https:") {
                throw new Error("HTTPS links only.");
            }

            const host = musicUrl.hostname.toLowerCase();

            if (
                host === "music.apple.com" ||
                host === "itunes.apple.com"
            ) {
                provider = "apple_music";
            } else if (
                host === "open.spotify.com" ||
                host === "spotify.link"
            ) {
                provider = "spotify";
            } else if (
                host === "youtube.com" ||
                host.endsWith(".youtube.com") ||
                host === "youtu.be"
            ) {
                provider = "youtube";
            } else if (
                host === "soundcloud.com" ||
                host.endsWith(".soundcloud.com")
            ) {
                provider = "soundcloud";
            } else {
                message.textContent =
                    "Please use an Apple Music, Spotify, YouTube, or SoundCloud link.";
                return;
            }

        } catch (error) {
            message.textContent = "Please enter a valid music link.";
            return;
        }

        const loggedIn = await checkUserLogin();

        if (!loggedIn) return;

        submitButton.disabled = true;
        submitButton.textContent = "SUBMITTING...";

        try {

            const { data: { user }, error: userError } =
                await supabaseClient.auth.getUser();

            if (userError || !user) {
                throw new Error("Please sign in before submitting music.");
            }

            // Use Apple catalog details when an Apple song was selected.
            const appleTrack =
                provider === "apple_music" &&
                owlPicSelectedAppleTrack &&
                String(owlPicSelectedAppleTrack.trackId) &&
                owlPicSelectedAppleTrack.trackViewUrl === externalUrl
                    ? owlPicSelectedAppleTrack
                    : null;

            const submission = {
                user_id: user.id,
                title: title,
                artist: artist,
                genre: genre,
                external_url: externalUrl,
                provider: provider,
                artist_url: appleTrack?.artistViewUrl || null,
                track_id: appleTrack
                    ? String(appleTrack.trackId)
                    : null,
                category: genre,
                category_source: "user_selected",
                artwork_url: appleTrack?.artworkUrl100 || null,
                status: "pending"
            };

            const { error: insertError } =
                await supabaseClient
                    .from("music_submissions")
                    .insert(submission);

            if (insertError) throw insertError;

            message.textContent =
                "Your song was submitted! It is waiting for OWL PIC review.";

            musicSubmissionForm.reset();

            if (typeof owlPicSelectedAppleTrack !== "undefined") {
                owlPicSelectedAppleTrack = null;
            }

        } catch (error) {

            console.error("OWL PIC music submission error:", error);

            message.textContent =
                error.message || "Music submission failed. Please try again.";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "SUBMIT MUSIC";
        }
    });
}

// OWL PIC - CHECK USER LOGIN

async function checkUserLogin() {
    const { data: { user } } =
        await supabaseClient.auth.getUser();

    if (!user) {
        const returnTo =
            window.location.pathname +
            window.location.search +
            window.location.hash;

        window.location.href =
            "auth.html?returnTo=" +
            encodeURIComponent(returnTo);

        return false;
    }

    return true;
}
// OWL PIC - CREATE ACCOUNT

document.getElementById("signup-form")?.addEventListener("submit", async function(event) {
    event.preventDefault();

    const legalCheckbox = document.getElementById("legal-acceptance");
    if (!legalCheckbox || !legalCheckbox.checked) {
        alert("Please accept all five OWL PIC legal documents before creating your account.");
        return;
    }

    const username = document.getElementById("display-name").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;
    const legalVersion = "2026-12-30-v1";
    const legalDocuments = [
        "terms",
        "privacy",
        "community",
        "content",
        "copyright"
    ];

    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                username: username,
                legal_terms_version: legalVersion,
                legal_accepted_documents: legalDocuments,
                legal_accepted_at: new Date().toISOString(),
                signup_method: "email"
            }
        }
    });

    if (error) {
        alert(error.message);
    } else {
        alert("Welcome to OWL PIC! Check your email to confirm your account.");
        console.log(data);
    }
});
// OWL PIC - SIGN IN EXISTING USER

document.getElementById("signin-form")?.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        alert(error.message);
    } else {
        alert("Welcome back to OWL PIC!");

        console.log("User signed in:", data.user);

        const returnTo =
    new URLSearchParams(window.location.search)
    .get("returnTo");

let safeDestination = "index.html";

if (returnTo) {
    try {
        const parsedDestination = new URL(returnTo, window.location.origin);

        if (
            parsedDestination.origin === window.location.origin &&
            ["http:", "https:"].includes(parsedDestination.protocol)
        ) {
            safeDestination =
                parsedDestination.pathname +
                parsedDestination.search +
                parsedDestination.hash;
        }
    } catch {
        // Ignore invalid or unsafe return destinations.
    }
}

window.location.assign(safeDestination);
    }
});



// =====================================
// OWL PIC - MY CLOSET UPLOAD SYSTEM
// =====================================

// Find the user's closet or create one.
async function getOrCreateUserCloset(userId) {
    const { data: existingCloset, error } =
        await supabaseClient
            .from("closets")
            .select("id")
            .eq("owner_id", userId)
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle();

    if (error) throw error;

    if (existingCloset) {
        return existingCloset;
    }

    const { data: newCloset, error: createError } =
        await supabaseClient
            .from("closets")
            .insert({
                owner_id: userId,
                title: "My Closet",
                description: "My OWL PIC clothing collection",
                status: "open"
            })
            .select("id")
            .single();

    if (createError) throw createError;

    return newCloset;
}


// Upload clothing when the form is submitted.
document.getElementById("closet-upload-form")
    ?.addEventListener("submit", async function(event) {

        event.preventDefault();

        const form = event.currentTarget;

        const loggedIn = await checkUserLogin();

        if (!loggedIn) return;

        const { data: { user }, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError || !user) {
            alert("Please sign in before uploading clothing.");
            return;
        }

        const name =
            document.getElementById("clothing-name").value.trim();

        const category =
            document.getElementById("clothing-category").value;

        const file =
            document.getElementById("clothing-photo").files[0];

        if (!name || !category || !file) {
            alert("Please complete all fields and select a photo.");
            return;
        }

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            alert("Please select a JPG, PNG, or WEBP image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Please choose an image smaller than 5 MB.");
            return;
        }

        const button = form.querySelector('button[type="submit"]');

        button.disabled = true;
        button.textContent = "UPLOADING...";

        let uploadedPath = null;

        try {
            // Find or create this user's closet.
            const closet = await getOrCreateUserCloset(user.id);

            // Prepare a unique image filename.
            const extension =
                file.name.split(".").pop().toLowerCase()
                    .replace(/[^a-z0-9]/g, "") || "jpg";

            const fileName =
                Date.now() + "-" +
                Math.random().toString(36).slice(2) +
                "." + extension;

            // Save the image in the private Supabase bucket.
            uploadedPath =
                `${user.id}/${closet.id}/${fileName}`;

            const { error: uploadError } =
                await supabaseClient.storage
                    .from("closet-images")
                    .upload(uploadedPath, file, {
                        cacheControl: "3600",
                        upsert: false,
                        contentType: file.type
                    });

            if (uploadError) throw uploadError;

            // Save the clothing details in the database.
            const { error: itemError } =
                await supabaseClient
                    .from("closet_items")
                    .insert({
                        closet_id: closet.id,
                        owner_id: user.id,
                        category: category,
                        name: name,
                        image_url: uploadedPath
                    });

            if (itemError) throw itemError;

            alert("Your clothing was added to My Closet!");

            form.reset();

            await displayMyCloset();

// =====================================

        } catch (error) {
            console.error("Closet upload error:", error);

            // Remove the image if its database record failed.
            if (uploadedPath) {
                await supabaseClient.storage
                    .from("closet-images")
                    .remove([uploadedPath]);
            }

            alert("Upload failed: " + error.message);

        } finally {
            button.disabled = false;
            button.textContent = "UPLOAD TO MY CLOSET";
        }
    });


// Display clothing saved in the user's closet.
async function displayMyCloset() {
    const container =
        document.getElementById("my-closet-items");

    if (!container) return;

    const { data: { user }, error: userError } =
        await supabaseClient.auth.getUser();

    if (userError || !user) {
        container.textContent =
            "Sign in to view your clothing collection.";
        return;
    }

    try {
        const { data: closet, error: closetError } =
            await supabaseClient
                .from("closets")
                .select("id")
                .eq("owner_id", user.id)
                .order("created_at", { ascending: false })
                .limit(1)
                .maybeSingle();

        if (closetError) throw closetError;

        if (!closet) {
            container.textContent =
                "Your closet is ready. Upload your first item!";
            return;
        }

        const { data: items, error: itemsError } =
            await supabaseClient
                .from("closet_items")
                .select("id, name, category, image_url")
                .eq("closet_id", closet.id)
                .order("created_at", { ascending: false });

        if (itemsError) throw itemsError;

        container.innerHTML = "";

        if (!items || items.length === 0) {
            container.textContent =
                "Your closet is empty. Upload your first item!";
            return;
        }

        for (const item of items) {
            const { data: imageData, error: imageError } =
                await supabaseClient.storage
                    .from("closet-images")
                    .createSignedUrl(item.image_url, 3600);

            const card = document.createElement("div");
            card.className = "closet-item-card";

            if (!imageError && imageData?.signedUrl) {
                const image = document.createElement("img");
                image.src = imageData.signedUrl;
                image.alt = item.name;
                card.appendChild(image);
            }

            const itemName = document.createElement("h4");
            itemName.textContent = item.name;
            card.appendChild(itemName);

            const itemCategory = document.createElement("p");
            itemCategory.textContent = item.category;
            card.appendChild(itemCategory);

            container.appendChild(card);
        }

    } catch (error) {
        console.error("Could not load closet:", error);
        container.textContent =
            "We couldn't load your closet. Please try again.";
    }
}


// Load the closet when the page opens.
displayMyCloset();
// OWL PIC - SHOW OFF YOUR LOOK UPLOAD
// =====================================

// OWL PIC free photo filters and pre-submit preview.
const lookPhotoInput = document.getElementById("look-photo");
const lookPhotoPreviewArea = document.getElementById("look-photo-preview-area");
const lookPhotoPreview = document.getElementById("look-photo-preview");
const lookPhotoFilter = document.getElementById("look-photo-filter");
const removeLookPhotoButton = document.getElementById("remove-look-photo");
let lookPhotoPreviewUrl = null;

const lookPhotoFilterValues = {
    original: "none",
    vintage: "sepia(35%) contrast(105%) saturate(90%)",
    grayscale: "grayscale(100%) contrast(110%)",
    warm: "sepia(18%) saturate(125%) brightness(105%)",
    cool: "hue-rotate(12deg) saturate(110%)",
    bright: "brightness(115%) contrast(105%)"
};

function updateLookPhotoPreview() {
    if (!lookPhotoPreview || !lookPhotoFilter) return;
    const selectedFilter = lookPhotoFilterValues[lookPhotoFilter.value] || "none";
    lookPhotoPreview.style.filter = selectedFilter;
}

if (lookPhotoInput && lookPhotoPreviewArea && lookPhotoPreview) {
    lookPhotoInput.addEventListener("change", function() {
        const selectedFile = this.files && this.files[0];

        if (lookPhotoPreviewUrl) {
            URL.revokeObjectURL(lookPhotoPreviewUrl);
            lookPhotoPreviewUrl = null;
        }

        if (!selectedFile) {
            lookPhotoPreviewArea.hidden = true;
            lookPhotoPreview.removeAttribute("src");
            return;
        }

        if (!selectedFile.type.startsWith("image/")) {
            alert("Please select an image file.");
            this.value = "";
            lookPhotoPreviewArea.hidden = true;
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            alert("Your photo must be 5 MB or smaller.");
            this.value = "";
            lookPhotoPreviewArea.hidden = true;
            return;
        }

        lookPhotoPreviewUrl = URL.createObjectURL(selectedFile);
        lookPhotoPreview.src = lookPhotoPreviewUrl;
        lookPhotoPreviewArea.hidden = false;
        if (lookPhotoFilter) lookPhotoFilter.value = "original";
        updateLookPhotoPreview();
    });
}

if (lookPhotoFilter) {
    lookPhotoFilter.addEventListener("change", updateLookPhotoPreview);
}

if (removeLookPhotoButton && lookPhotoInput) {
    removeLookPhotoButton.addEventListener("click", function() {
        lookPhotoInput.value = "";
        if (lookPhotoPreviewUrl) {
            URL.revokeObjectURL(lookPhotoPreviewUrl);
            lookPhotoPreviewUrl = null;
        }
        if (lookPhotoPreview) lookPhotoPreview.removeAttribute("src");
        if (lookPhotoPreviewArea) lookPhotoPreviewArea.hidden = true;
        if (lookPhotoFilter) lookPhotoFilter.value = "original";
    });
}

async function createFilteredLookPhoto(file) {
    const filterValue = lookPhotoFilterValues[lookPhotoFilter?.value] || "none";
    if (filterValue === "none") return file;

    const imageUrl = URL.createObjectURL(file);

    try {
        const image = new Image();
        image.src = imageUrl;
        await image.decode();

        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;

        const context = canvas.getContext("2d");
        if (!context) throw new Error("Photo editing is not available in this browser.");

        context.filter = filterValue;
        context.drawImage(image, 0, 0);

        const outputType = ["image/jpeg", "image/png", "image/webp"].includes(file.type)
            ? file.type
            : "image/jpeg";

        const blob = await new Promise((resolve, reject) => {
            canvas.toBlob(result => {
                if (result) resolve(result);
                else reject(new Error("We couldn't apply that photo filter. Please try another picture."));
            }, outputType, 0.92);
        });

        const extension = outputType === "image/png" ? "png" :
            outputType === "image/webp" ? "webp" : "jpg";

        return new File(
            [blob],
            file.name.replace(/\.[^.]+$/, "") + "-owlpic-filter." + extension,
            { type: outputType, lastModified: Date.now() }
        );
    } finally {
        URL.revokeObjectURL(imageUrl);
    }
}

// Show the username field only when one-person sharing is selected.
const lookVisibilitySelect = document.getElementById("look-visibility");
const lookRecipientArea = document.getElementById("look-recipient-area");
const lookRecipientUsername = document.getElementById("look-recipient-username");

if (lookVisibilitySelect && lookRecipientArea) {
    lookVisibilitySelect.addEventListener("change", function() {
        const sendToOnePerson = this.value === "one_person";
        lookRecipientArea.hidden = !sendToOnePerson;

        if (lookRecipientUsername) {
            lookRecipientUsername.required = sendToOnePerson;
        }
    });
}

document.getElementById("look-upload-form")
    ?.addEventListener("submit", async function(event) {

        event.preventDefault();

        // Keep the form reference before awaiting authentication.
        const form = event.currentTarget;

        // Require the member to sign in.
        const loggedIn = await checkUserLogin();

        if (!loggedIn) return;

        const { data: { user }, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError || !user) {
            alert("Please sign in before sharing your look.");
            return;
        }

        let file = document.getElementById("look-photo").files[0];
        const caption = document.getElementById("look-caption").value.trim();
        const visibility = document.getElementById("look-visibility").value;

        // Resolve the recipient by their exact OWL PIC username.
        let recipientUserId = null;

        if (visibility === "one_person") {
            const recipientUsername = lookRecipientUsername?.value.trim();

            if (!recipientUsername) {
                alert("Please enter the recipient's OWL PIC username.");
                return;
            }

            const { data: recipientProfile, error: recipientError } =
                await supabaseClient
                    .from("profiles")
                    .select("id, username")
                    .eq("username", recipientUsername)
                    .maybeSingle();

            if (recipientError) {
                console.error("Recipient lookup error:", recipientError);
                alert("We couldn't verify that username. Please try again.");
                return;
            }

            if (!recipientProfile) {
                alert("We couldn't find that OWL PIC username. Check the spelling and try again.");
                return;
            }

            if (recipientProfile.id === user.id) {
                alert("Choose another OWL PIC member. You cannot send a private look to yourself.");
                return;
            }

            recipientUserId = recipientProfile.id;
        }

        if (!file) {
            alert("Please choose an outfit photo.");
            return;
        }

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            alert("Please select a JPG, PNG, or WEBP image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Your photo must be 5 MB or smaller.");
            return;
        }

        try {
            file = await createFilteredLookPhoto(file);
        } catch (filterError) {
            console.error("Photo filter error:", filterError);
            alert(filterError.message || "We couldn't prepare your filtered photo.");
            return;
        }

        const button = form.querySelector('button[type="submit"]');

        button.disabled = true;
        button.textContent = "UPLOADING...";

        let imagePath = null;

        try {
            // Create a unique post and image path.
            const postId = crypto.randomUUID();
            const extension =
                file.name.split(".").pop().toLowerCase()
                    .replace(/[^a-z0-9]/g, "") || "jpg";

            const fileName = Date.now() + "." + extension;

            imagePath = `${user.id}/${postId}/${fileName}`;

            // Upload photo to the private look-posts bucket.
            const { error: uploadError } =
                await supabaseClient.storage
                    .from("look-posts")
                    .upload(imagePath, file, {
                        upsert: false,
                        contentType: file.type
                    });

            if (uploadError) throw uploadError;

            // Save the look in the database.
            const { error: postError } =
                await supabaseClient
                    .from("look_posts")
                    .insert({
                        id: postId,
                        user_id: user.id,
                        closet_id: null,
                        caption: caption,
                        image_path: imagePath,
                        visibility: visibility,
                        recipient_user_id: recipientUserId
                    });

            if (postError) throw postError;

            alert("Your look has been shared!");

            form.reset();

            if (lookPhotoPreviewUrl) {
                URL.revokeObjectURL(lookPhotoPreviewUrl);
                lookPhotoPreviewUrl = null;
            }
            if (lookPhotoPreview) lookPhotoPreview.removeAttribute("src");
            if (lookPhotoPreviewArea) lookPhotoPreviewArea.hidden = true;
            if (lookPhotoFilter) lookPhotoFilter.value = "original";

            if (lookRecipientArea) lookRecipientArea.hidden = true;
            if (lookRecipientUsername) lookRecipientUsername.required = false;

            await displayLookGallery();

        } catch (error) {
            console.error("Look upload error:", error);

            if (imagePath) {
                await supabaseClient.storage
                    .from("look-posts")
                    .remove([imagePath]);
            }

            alert("Upload failed: " + error.message);

        } finally {
            button.disabled = false;
            button.textContent = "SHARE MY LOOK";
        }
    });

// =====================================
// END SHOW OFF YOUR LOOK UPLOAD
// =====================================

// =====================================
// OWL PIC - COMMUNITY LOOKS GALLERY
// =====================================

async function displayLookGallery() {

    const container = document.getElementById("look-gallery");

    if (!container) return;

    container.innerHTML = "Loading community looks...";

    try {
        // Supabase row-level security controls which looks this viewer can see.
        const { data: posts, error } = await supabaseClient
            .from("look_posts")
            .select("id, user_id, caption, image_path, visibility, created_at")
            .order("created_at", { ascending: false });

        if (error) throw error;

        container.innerHTML = "";

        if (!posts || posts.length === 0) {
            container.textContent =
                "No community looks yet. Be the first to share your style!";
            return;
        }

        for (const post of posts) {
            const { data: imageData, error: imageError } =
                await supabaseClient.storage
                    .from("look-posts")
                    .createSignedUrl(post.image_path, 3600);

            if (imageError || !imageData?.signedUrl) continue;

            const card = document.createElement("div");
            card.className = "look-card";

            const image = document.createElement("img");
            image.src = imageData.signedUrl;
            image.alt = "OWL PIC community outfit";
            image.loading = "lazy";
            card.appendChild(image);

            const caption = document.createElement("p");
            caption.textContent = post.caption || "Check out my look!";
            card.appendChild(caption);

            container.appendChild(card);
        }

        if (container.children.length === 0) {
            container.textContent =
                "No outfit photos are available right now.";
        }

    } catch (error) {
        console.error("Community gallery error:", error);
        container.textContent =
            "Unable to load community looks. Please try again.";
    }
}

// Load community looks when the page opens.
displayLookGallery();

// =====================================
// END COMMUNITY LOOKS GALLERY
// =====================================
// =====================================
// LOAD REAL PRODUCT VOTES FROM SUPABASE
// =====================================


async function loadProductVotingData() {
    try {
        // Preserve the selections saved in the browser.
        const legacySelections = { ...selectedVotes };

        // Get the signed-in user.
        const { data: { user }, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) throw userError;

        // Migrate previous browser selections into Supabase.
        if (user) {
            for (const [categoryId, productKey] of
                Object.entries(legacySelections)) {

                const { data: product, error: productError } =
                    await supabaseClient
                        .from("product_catalog")
                        .select("id")
                        .eq("product_key", productKey)
                        .eq("category", categoryId)
                        .maybeSingle();

                if (productError) throw productError;

                if (!product) continue;

                const { error: saveError } =
                    await supabaseClient
                        .from("product_votes")
                        .upsert(
                            {
                                product_id: product.id,
                                user_id: user.id,
                                category: categoryId
                            },
                            {
                                onConflict: "user_id,category"
                            }
                        );

                if (saveError) throw saveError;
            }
        }

        // Load the product catalog.
        const { data: products, error: productsError } =
            await supabaseClient
                .from("product_catalog")
                .select("id, product_key");

        if (productsError) throw productsError;

        // Load all public votes.
        const { data: productVotes, error: votesError } =
            await supabaseClient
                .from("product_votes")
                .select("product_id, user_id, category");

        if (votesError) throw votesError;

        const productKeys = {};

        products.forEach(product => {
            productKeys[product.id] = product.product_key;
        });

        const realVotes = {};
        const mySelections = {};

        productVotes.forEach(vote => {
            const productKey = productKeys[vote.product_id];

            if (!productKey) return;

            realVotes[productKey] =
                (realVotes[productKey] || 0) + 1;

            if (user && vote.user_id === user.id) {
                mySelections[vote.category] = productKey;
            }
        });

        // Update product vote totals from Supabase.
        Object.keys(votes).forEach(key => delete votes[key]);
        Object.assign(votes, realVotes);

        // Restore database selections.
        // If signed out, preserve existing browser selections.
        Object.keys(selectedVotes).forEach(
            key => delete selectedVotes[key]
        );

        Object.assign(
            selectedVotes,
            user ? mySelections : legacySelections
        );

        // Refresh all outfit displays.
displayCategories();
displayWinningLook();
displayOutfitPreview();
displayTrendingProducts(currentTrendingCategory);
displayPersonalizedRecommendations();

console.log("OWL PIC: Supabase voting data loaded!");

    } catch (error) {
        console.error(
            "Error loading Supabase voting data:",
            error
        );
    }
}

// =====================================
// OWL PIC - TRENDING NOW
// =====================================

let currentTrendingCategory = "shirts";

function displayTrendingProducts(categoryId = currentTrendingCategory) {

    const container = document.getElementById("trending-products");

    if (!container) return;

    const category = categories.find(cat => cat.id === categoryId);

    if (!category) return;

    currentTrendingCategory = categoryId;

    // Highlight the selected category button.
    document.querySelectorAll(".trending-category-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === categoryId
        );
    });

    // Sort products by vote totals, highest first.
    const trendingItems = [...category.items].sort((a, b) => {
        return (votes[b.id] || 0) - (votes[a.id] || 0);
    });

    container.innerHTML = `
        <h3 class="trending-category-title">
            TRENDING ${category.name.toUpperCase()}
        </h3>

        <div class="trending-product-row">
            ${trendingItems.map((item, index) => `
                <div class="trending-product-card">

                    <div class="trending-product-image">
                        ${item.emoji || category.icon}
                    </div>

                    <h4>${item.name}</h4>

                    <p>${votes[item.id] || 0} votes</p>

                    ${index === 0 ? '<span class="trending-rank">#1 TRENDING</span>' : ''}

                </div>
            `).join("")}
        </div>
    `;
}

// DISPLAY REAL MUSIC RANKINGS IN TRENDING NOW
function displayTrendingMusic() {
    const container = document.getElementById("trending-products");
    if (!container) return;

    const rankedSongs = [...approvedMusicSongs].sort((a, b) =>
        (musicVoteCounts[b.id] || 0) - (musicVoteCounts[a.id] || 0)
    );

    container.innerHTML = "";

    const heading = document.createElement("h3");
    heading.className = "trending-category-title";
    heading.textContent = "MOST-LIKED MUSIC";
    container.appendChild(heading);

    if (rankedSongs.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "No approved songs available yet.";
        container.appendChild(empty);
        return;
    }

    const list = document.createElement("div");
    list.className = "trending-product-row";

    rankedSongs.slice(0, 10).forEach((song, index) => {
        const card = document.createElement("div");
        card.className = "trending-product-card";

        if (song.artwork_url) {
            const artwork = document.createElement("img");
            artwork.src = song.artwork_url;
            artwork.alt = song.title + " artwork";
            artwork.className = "trending-product-image";
            card.appendChild(artwork);
        } else {
            const artwork = document.createElement("div");
            artwork.className = "trending-product-image";
            artwork.textContent = "🎵";
            card.appendChild(artwork);
        }

        const title = document.createElement("h4");
        title.textContent = song.title || "Untitled song";
        const artist = document.createElement("p");
        artist.textContent = song.artist || "Unknown artist";
        const genre = document.createElement("p");
        genre.textContent = song.genre || "Other";
        const count = document.createElement("p");
        count.textContent = "❤️ " + (musicVoteCounts[song.id] || 0) + " votes";

        card.appendChild(title);
        card.appendChild(artist);
        card.appendChild(genre);
        card.appendChild(count);

        if (index === 0) {
            const rank = document.createElement("span");
            rank.className = "trending-rank";
            rank.textContent = "#1 MOST LIKED";
            card.appendChild(rank);
        }

        const safeUrl = getSafeExternalUrl(song.external_url);
        if (safeUrl) {
            const link = document.createElement("a");
            link.href = safeUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Listen";
            card.appendChild(link);
        }

        list.appendChild(card);
    });

    container.appendChild(list);
}

// DISPLAY REAL PIC A PLAY RANKINGS IN TRENDING NOW
async function displayTrendingSports() {
    const container = document.getElementById("trending-products");
    if (!container) return;

    container.innerHTML = "<p>Loading most-liked plays...</p>";

    try {
        const { data: plays, error: playsError } = await supabaseClient
            .from("sports_plays")
            .select("id,sport_key,play_name,description,video_url")
            .eq("status", "approved");

        if (playsError) throw playsError;

        const { data: playVotes, error: votesError } = await supabaseClient
            .from("sports_play_votes")
            .select("play_id,sport_key");

        if (votesError) throw votesError;

        const voteCounts = {};
        (playVotes || []).forEach(vote => {
            if (!vote.play_id) return;
            voteCounts[vote.play_id] = (voteCounts[vote.play_id] || 0) + 1;
        });

        const rankedPlays = (plays || []).sort((a, b) =>
            (voteCounts[b.id] || 0) - (voteCounts[a.id] || 0)
        );

        container.innerHTML = "";

        const heading = document.createElement("h3");
        heading.className = "trending-category-title";
        heading.textContent = "MOST-LIKED SPORTS PLAYS";
        container.appendChild(heading);

        if (rankedPlays.length === 0) {
            const empty = document.createElement("p");
            empty.textContent = "No approved plays available yet.";
            container.appendChild(empty);
            return;
        }

        const list = document.createElement("div");
        list.className = "trending-product-row";

        rankedPlays.slice(0, 10).forEach((play, index) => {
            const card = document.createElement("div");
            card.className = "trending-product-card";

            const title = document.createElement("h4");
            title.textContent = play.play_name || "Untitled play";
            const sport = document.createElement("p");
            sport.textContent = (play.sport_key || "Sports").toUpperCase();
            const count = document.createElement("p");
            count.textContent = "❤️ " + (voteCounts[play.id] || 0) + " votes";

            card.appendChild(title);
            card.appendChild(sport);
            if (play.description) {
                const description = document.createElement("p");
                description.textContent = play.description;
                card.appendChild(description);
            }
            card.appendChild(count);

            if (index === 0) {
                const rank = document.createElement("span");
                rank.className = "trending-rank";
                rank.textContent = "#1 MOST LIKED";
                card.appendChild(rank);
            }

            const safeUrl = getSafeExternalUrl(play.video_url);
            if (safeUrl) {
                const link = document.createElement("a");
                link.href = safeUrl;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.textContent = "Watch Play";
                card.appendChild(link);
            }

            list.appendChild(card);
        });

        container.appendChild(list);
    } catch (error) {
        console.error("Trending sports rankings error:", error);
        container.innerHTML = "<h3 class='trending-category-title'>SPORTS TRENDING</h3><p>Unable to load sports rankings right now. Please try again later.</p>";
    }
}

// Make the category buttons clickable.

function initializeTrendingCategories() {

    const mainButtons = document.querySelectorAll(".trending-main-btn");
    const clothingButtons = document.getElementById("trending-category-buttons");
    const trendingContainer = document.getElementById("trending-products");

    // EXISTING CLOTHING CATEGORY BUTTONS
    const clothingCategoryButtons = document.querySelectorAll(".trending-category-btn");

    clothingCategoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            displayTrendingProducts(button.dataset.category);

        });

    });

    // MAIN TRENDING CATEGORY BUTTONS
    mainButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.mainCategory;

            // Highlight selected main category
            mainButtons.forEach(mainButton => {
                mainButton.classList.toggle(
                    "active",
                    mainButton === button
                );
            });

            // FASHION
            if (selectedCategory === "fashion") {

                clothingButtons.style.display = "grid";

                displayTrendingProducts(currentTrendingCategory);

            }

            // MUSIC
            else if (selectedCategory === "music") {

                clothingButtons.style.display = "none";

                displayTrendingMusic();

            }

            // SPORTS
            else if (selectedCategory === "sports") {

                clothingButtons.style.display = "none";

                displayTrendingSports();

            }

        });

    });

    // START WITH FASHION SELECTED
    clothingButtons.style.display = "grid";

    displayTrendingProducts("shirts");
}

// =====================================
// END TRENDING NOW
// =====================================

 // =====================================
 // OWL PIC - PERSONALIZED RECOMMENDATIONS
 // =====================================

async function displayPersonalizedRecommendations() {

    const container = document.getElementById(
        "personalized-recommendations"
    );

    if (!container) return;

    container.innerHTML = "<p>Finding recommendations for you...</p>";

    try {

        // Check who is signed in.
        const { data: { user }, error } =
            await supabaseClient.auth.getUser();

        if (error) throw error;

        // Visitors must sign in for personalized recommendations.
        if (!user) {
            container.innerHTML =
                "<p>Sign in to discover your personalized recommendations.</p>";
            return;
        }

        // Identify categories the user has voted in.
        const preferredCategories = categories.filter(category =>
            selectedVotes[category.id]
        );

        if (preferredCategories.length === 0) {
            container.innerHTML =
                "<p>Start voting in Build the Look to unlock your personalized recommendations!</p>";
            return;
        }

        // Find other popular products in the user's preferred categories.
        const recommendationGroups = preferredCategories.map(category => {

            const selectedProduct = selectedVotes[category.id];

            const recommendedItems = category.items
                .filter(item => item.id !== selectedProduct)
                .sort((a, b) =>
                    (votes[b.id] || 0) - (votes[a.id] || 0)
                )
                .slice(0, 2);

            return {
                category,
                items: recommendedItems
            };

        }).filter(group => group.items.length > 0);

        if (recommendationGroups.length === 0) {
            container.innerHTML =
                "<p>More recommendations are coming soon!</p>";
            return;
        }

        // Display personalized recommendations.
        container.innerHTML = recommendationGroups.map(group => `

            <div class="personalized-category">

                <h3 class="trending-category-title">
                    BECAUSE YOU LIKE ${group.category.name.toUpperCase()}
                </h3>

                <div class="trending-product-row">

                    ${group.items.map(item => `

                        <div class="trending-product-card">

                            <div class="trending-product-image">
                                ${item.emoji || group.category.icon}
                            </div>

                            <h4>${item.name}</h4>

                            <p>${votes[item.id] || 0} community votes</p>

                            <span class="trending-rank">
                                PICKED FOR YOU
                            </span>

                        </div>

                    `).join("")}

                </div>

            </div>

        `).join("");

        console.log("OWL PIC: Personalized recommendations loaded!");

    } catch (error) {

        console.error(
            "OWL PIC recommendation error:",
            error
        );

        container.innerHTML =
            "<p>We couldn't load your recommendations. Please try again.</p>";
    }
}

// =====================================
// END PERSONALIZED RECOMMENDATIONS
// =====================================

initializeTrendingCategories();
loadProductVotingData();

// =====================================
// OWL PIC - SIGN OUT FUNCTION
// =====================================

async function signOutUser() {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        console.error("Sign out error:", error);
        alert("Unable to sign out. Please try again.");
        return;
    }

    // Return the user to the OWL PIC home page.
    window.location.href = "index.html";
}

// Connect the Log Out button to Supabase.
const logoutButton = document.getElementById("logout-button");

if (logoutButton) {
    logoutButton.addEventListener("click", signOutUser);
}

// Save profile details and submit any selected photo.


// =====================================
// OWL PIC CHALLENGE CHAIN - WEBSITE CONNECTION
// Independent from Pic A Play voting.
// =====================================

async function getChallengeCurrentUser() {
    const { data, error } = await supabaseClient.auth.getUser();
    if (error) throw error;
    return data.user || null;
}

function challengeElement(tag, className, value) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (value !== undefined && value !== null) element.textContent = value;
    return element;
}

async function loadChallengeChain() {
    const container = document.getElementById("challenge-chain-list");
    if (!container) return;

    container.textContent = "Loading challenges...";

    try {
        const { data: rounds, error } = await supabaseClient
            .from("owl_pic_challenge_rounds")
            .select("id,created_by,title,description,category,visibility,status,created_at")
            .order("created_at", { ascending: false })
            .limit(30);
        if (error) throw error;

        const user = await getChallengeCurrentUser();
        const roundIds = (rounds || []).map(round => round.id);
        let participants = [];
        let submissions = [];
        let challengeVotes = [];

        if (roundIds.length) {
            const [pResult, sResult, vResult] = await Promise.all([
                supabaseClient.from("owl_pic_challenge_participants")
                    .select("id,round_id,user_id,invited_by,slot_number,status")
                    .in("round_id", roundIds)
                    .order("slot_number"),
                supabaseClient.from("owl_pic_challenge_submissions")
                    .select("id,round_id,user_id,video_url,caption,status,created_at")
                    .in("round_id", roundIds),
                supabaseClient.from("owl_pic_challenge_votes")
                    .select("round_id,submission_id,user_id")
                    .in("round_id", roundIds)
            ]);
            if (pResult.error) throw pResult.error;
            if (sResult.error) throw sResult.error;
            if (vResult.error) throw vResult.error;
            participants = pResult.data || [];
            submissions = sResult.data || [];
            challengeVotes = vResult.data || [];
        }

        const profileIds = [...new Set([
            ...(rounds || []).map(round => round.created_by),
            ...participants.map(item => item.user_id),
            ...submissions.map(item => item.user_id)
        ])];
        let profiles = [];
        if (profileIds.length) {
            const { data, error: profileError } = await supabaseClient
                .from("profiles").select("id,username").in("id", profileIds);
            if (profileError) throw profileError;
            profiles = data || [];
        }
        const usernames = Object.fromEntries(profiles.map(p => [p.id, p.username || "OWL PIC member"]));

        // Challenge videos are stored in a private bucket. Create short-lived
        // signed URLs only for members allowed to read each challenge.
        await Promise.all((submissions || []).map(async submission => {
            if (!submission.video_url || /^https:\/\//i.test(submission.video_url)) {
                submission.display_video_url = submission.video_url;
                return;
            }
            const { data: signed, error: signedError } = await supabaseClient.storage
                .from("challenge-videos")
                .createSignedUrl(submission.video_url, 60 * 60);
            if (!signedError && signed) submission.display_video_url = signed.signedUrl;
        }));

        container.innerHTML = "";
        if (!rounds || rounds.length === 0) {
            container.appendChild(challengeElement("p", "", "No challenges have started yet. Be the first to create one!"));
            return;
        }

        rounds.forEach(round => {
            const card = challengeElement("article", "challenge-round-card");
            const heading = challengeElement("h3", "", round.title);
            const categoryLabel = challengeElement("span", "challenge-category-label",
                (round.category || "sports").toUpperCase() + " CHALLENGE");
            const visibilityLabel = challengeElement("span", "challenge-visibility-label",
                round.visibility === "private" ? "🔒 PRIVATE CHALLENGE" : "🌎 PUBLIC CHALLENGE");
            const status = challengeElement("span", "challenge-status", round.status.replaceAll("_", " ").toUpperCase());
            card.append(heading, categoryLabel, visibilityLabel, status);

            const members = participants.filter(p => p.round_id === round.id);
            const slots = challengeElement("div", "challenge-participant-slots");
            for (let slot = 1; slot <= 3; slot++) {
                const member = members.find(p => p.slot_number === slot);
                const slotCard = challengeElement("div", "challenge-participant-slot");
                slotCard.appendChild(challengeElement("strong", "", "PLAYER " + slot));
                if (member) {
                    slotCard.appendChild(challengeElement("p", "", "@" + (usernames[member.user_id] || "member")));
                    slotCard.appendChild(challengeElement("small", "", member.status.toUpperCase()));
                } else {
                    slotCard.appendChild(challengeElement("p", "challenge-empty-slot", slot === 3 ? "Sponsored placement / open slot" : "Awaiting player"));
                }
                slots.appendChild(slotCard);
            }
            card.appendChild(slots);

            const myInvite = members.find(p => user && p.user_id === user.id && p.status === "invited");
            if (myInvite) {
                const accept = challengeElement("button", "challenge-action-button", "ACCEPT CHALLENGE");
                accept.type = "button";
                accept.addEventListener("click", () => respondToChallenge(myInvite.id, round.id, "accepted"));
                const decline = challengeElement("button", "challenge-secondary-button", "DECLINE");
                decline.type = "button";
                decline.addEventListener("click", () => respondToChallenge(myInvite.id, round.id, "declined"));
                card.append(accept, decline);
            }

            if (user && round.created_by === user.id && round.status === "in_progress") {
                const startVoting = challengeElement("button", "challenge-action-button", "OPEN COMMUNITY VOTING");
                startVoting.type = "button";
                startVoting.addEventListener("click", () => updateChallengeRound(round.id, "voting"));
                card.appendChild(startVoting);
            }

            const roundSubmissions = submissions.filter(s => s.round_id === round.id && s.status === "approved");
            const voteCounts = {};
            challengeVotes.filter(v => v.round_id === round.id).forEach(v => {
                voteCounts[v.submission_id] = (voteCounts[v.submission_id] || 0) + 1;
            });

            if (roundSubmissions.length) {
                const submissionList = challengeElement("div", "challenge-submissions");
                submissionList.appendChild(challengeElement("h4", "", "COMMUNITY ENTRIES"));
                roundSubmissions.forEach(submission => {
                    const entry = challengeElement("div", "challenge-submission-card");
                    entry.appendChild(challengeElement("strong", "", "@" + (usernames[submission.user_id] || "member")));
                    if (submission.caption) entry.appendChild(challengeElement("p", "", submission.caption));
                    const videoUrl = submission.display_video_url || getSafeExternalUrl(submission.video_url);
                    if (videoUrl) {
                        const videoPlayer = document.createElement("video");
                        videoPlayer.className = "challenge-video-player";
                        videoPlayer.controls = true;
                        videoPlayer.playsInline = true;
                        videoPlayer.preload = "metadata";
                        videoPlayer.src = videoUrl;
                        entry.appendChild(videoPlayer);
                    } else {
                        entry.appendChild(challengeElement("p", "challenge-submission-status", "Video preview is unavailable. Please refresh or check your access."));
                    }
                    entry.appendChild(challengeElement("p", "", "❤️ " + (voteCounts[submission.id] || 0) + " votes"));
                    if (user && round.status === "voting" && submission.user_id !== user.id &&
                        !challengeVotes.some(v => v.round_id === round.id && v.user_id === user.id)) {
                        const voteButton = challengeElement("button", "challenge-action-button", "VOTE FOR THIS ENTRY");
                        voteButton.type = "button";
                        voteButton.addEventListener("click", () => voteForChallengeEntry(round.id, submission.id));
                        entry.appendChild(voteButton);
                    }
                    submissionList.appendChild(entry);
                });
                card.appendChild(submissionList);
            }

            const myAcceptedSlot = members.find(p => user && p.user_id === user.id && p.status === "accepted");
            const mySubmission = submissions.find(s => s.round_id === round.id && user && s.user_id === user.id);
            if (myAcceptedSlot && round.status === "in_progress" && !mySubmission) {
                const submitForm = document.createElement("form");
                submitForm.className = "challenge-video-form";
                const videoLabel = challengeElement("label", "", "Upload your performance video");
                const videoInput = document.createElement("input");
                videoInput.type = "file";
                videoInput.accept = "video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm";
                videoInput.required = true;
                videoInput.setAttribute("aria-label", "Choose a challenge video from your device");
                const uploadHelp = challengeElement("small", "challenge-upload-help", "MP4, MOV or WEBM • Maximum 100 MB");
                const preview = document.createElement("video");
                preview.className = "challenge-video-preview";
                preview.controls = true;
                preview.playsInline = true;
                preview.hidden = true;
                videoInput.addEventListener("change", () => {
                    const file = videoInput.files && videoInput.files[0];
                    if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
                    preview.hidden = !file;
                    if (file) {
                        preview.dataset.objectUrl = URL.createObjectURL(file);
                        preview.src = preview.dataset.objectUrl;
                    } else {
                        preview.removeAttribute("src");
                    }
                });
                const captionInput = document.createElement("input");
                captionInput.type = "text";
                captionInput.maxLength = 300;
                captionInput.placeholder = "Caption (optional)";
                const submitButton = challengeElement("button", "challenge-action-button", "UPLOAD & SUBMIT VIDEO");
                submitButton.type = "submit";
                submitForm.append(videoLabel, videoInput, uploadHelp, preview, captionInput, submitButton);
                submitForm.addEventListener("submit", async event => {
                    event.preventDefault();
                    const file = videoInput.files && videoInput.files[0];
                    if (!file) {
                        alert("Please choose a video first.");
                        return;
                    }
                    submitButton.disabled = true;
                    submitButton.textContent = "UPLOADING VIDEO...";
                    try {
                        await submitChallengeVideo(round.id, file, captionInput.value.trim());
                    } finally {
                        submitButton.disabled = false;
                        submitButton.textContent = "UPLOAD & SUBMIT VIDEO";
                    }
                });
                card.appendChild(submitForm);
            } else if (mySubmission) {
                card.appendChild(challengeElement("p", "challenge-submission-status", "Your video submission: " + mySubmission.status.toUpperCase()));
            }

            container.appendChild(card);
        });
    } catch (error) {
        console.error("Challenge Chain loading error:", error);
        container.textContent = "Challenge Chain could not load right now. Please refresh.";
    }
}

async function createChallengeRound(event) {
    event.preventDefault();
    const message = document.getElementById("challenge-create-message");
    const title = document.getElementById("challenge-title").value.trim();
    const category = document.getElementById("challenge-category").value;
    const visibility = document.getElementById("challenge-visibility").value;
    const playerTwoName = document.getElementById("challenge-player-two").value.trim().replace(/^@/, "");
    const playerThreeName = document.getElementById("challenge-player-three").value.trim().replace(/^@/, "");
    message.textContent = "Creating your challenge...";

    try {
        const user = await getChallengeCurrentUser();
        if (!user) {
            message.textContent = "Please sign in before creating a challenge.";
            return;
        }
        if (playerTwoName && playerTwoName.toLowerCase() === (user.user_metadata?.username || "").toLowerCase()) {
            message.textContent = "Choose another member for Player 2.";
            return;
        }

        const names = [playerTwoName, playerThreeName].filter(Boolean);
        if (new Set(names.map(n => n.toLowerCase())).size !== names.length) {
            message.textContent = "Each participant must have a different username.";
            return;
        }
        let invitees = [];
        if (names.length) {
            const { data, error: lookupError } = await supabaseClient
                .from("profiles").select("id,username").in("username", names);
            if (lookupError) throw lookupError;
            invitees = data || [];
        }
        const byName = new Map(invitees.map(p => [(p.username || "").toLowerCase(), p]));
        if (names.some(name => !byName.has(name.toLowerCase()))) {
            message.textContent = "One or more usernames could not be found. Check the spelling and try again.";
            return;
        }
        if (invitees.some(p => p.id === user.id)) {
            message.textContent = "You cannot invite yourself.";
            return;
        }

        const { data: round, error: roundError } = await supabaseClient
            .from("owl_pic_challenge_rounds")
            .insert({
                created_by: user.id, title, category, visibility,
                status: names.length ? "open" : "in_progress"
            })
            .select("id").single();
        if (roundError) throw roundError;

        const participantRows = [
            { round_id: round.id, user_id: user.id, invited_by: user.id, slot_number: 1, status: "accepted" },
            ...names.map((name, index) => ({
                round_id: round.id,
                user_id: byName.get(name.toLowerCase()).id,
                invited_by: user.id,
                slot_number: index + 2,
                status: "invited"
            }))
        ];
        const { error: participantsError } = await supabaseClient
            .from("owl_pic_challenge_participants").insert(participantRows);
        if (participantsError) throw participantsError;

        message.textContent = "Challenge created and invitation sent!";
        document.getElementById("challenge-create-form").reset();
        await loadChallengeChain();
    } catch (error) {
        console.error("Challenge creation error:", error);
        message.textContent = error.message || "Unable to create this challenge.";
    }
}

async function respondToChallenge(participantId, roundId, response) {
    try {
        const { error } = await supabaseClient
            .from("owl_pic_challenge_participants")
            .update({ status: response }).eq("id", participantId);
        if (error) throw error;

        if (response === "accepted") {
            const { error: roundError } = await supabaseClient
                .from("owl_pic_challenge_rounds")
                .update({ status: "in_progress" })
                .eq("id", roundId).eq("status", "open");
            if (roundError) throw roundError;
        }
        await loadChallengeChain();
    } catch (error) {
        console.error("Challenge response error:", error);
        alert("Your challenge response could not be saved.");
    }
}

async function updateChallengeRound(roundId, status) {
    try {
        const { error } = await supabaseClient
            .from("owl_pic_challenge_rounds")
            .update({ status }).eq("id", roundId);
        if (error) throw error;
        await loadChallengeChain();
    } catch (error) {
        console.error("Challenge status update error:", error);
        alert("The challenge status could not be updated.");
    }
}

async function submitChallengeVideo(roundId, file, caption) {
    let uploadedPath = null;
    try {
        const user = await getChallengeCurrentUser();
        if (!user) return;
        if (!(file instanceof File) || !file.type.startsWith("video/")) {
            throw new Error("Please select a valid video file.");
        }
        if (file.size > 100 * 1024 * 1024) {
            throw new Error("Your video must be 100 MB or smaller.");
        }
        const allowedTypes = ["video/mp4", "video/quicktime", "video/webm"];
        if (!allowedTypes.includes(file.type)) {
            throw new Error("Please use an MP4, MOV, or WEBM video.");
        }
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        uploadedPath = roundId + "/" + user.id + "/" + Date.now() + "-" + safeName;
        const { error: uploadError } = await supabaseClient.storage
            .from("challenge-videos")
            .upload(uploadedPath, file, {
                cacheControl: "3600",
                contentType: file.type,
                upsert: false
            });
        if (uploadError) throw uploadError;
        const { error: insertError } = await supabaseClient
            .from("owl_pic_challenge_submissions")
            .insert({
                round_id: roundId,
                user_id: user.id,
                video_url: uploadedPath,
                caption: caption || null
            });
        if (insertError) throw insertError;
        await loadChallengeChain();
    } catch (error) {
        if (uploadedPath) {
            await supabaseClient.storage.from("challenge-videos").remove([uploadedPath]);
        }
        console.error("Challenge video upload error:", error);
        alert(error.message || "Your video could not be uploaded. Please try again.");
    }
}

async function voteForChallengeEntry(roundId, submissionId) {
    try {
        const user = await getChallengeCurrentUser();
        if (!user) {
            alert("Please sign in to vote.");
            return;
        }
        const { error } = await supabaseClient
            .from("owl_pic_challenge_votes")
            .insert({ round_id: roundId, submission_id: submissionId, user_id: user.id });
        if (error) throw error;
        await loadChallengeChain();
    } catch (error) {
        console.error("Challenge vote error:", error);
        alert("Your vote could not be saved. You may have already voted in this round.");
    }
}

const challengeCreateForm = document.getElementById("challenge-create-form");
if (challengeCreateForm) {
    challengeCreateForm.addEventListener("submit", createChallengeRound);
    loadChallengeChain();
}

// =====================================
// END OWL PIC CHALLENGE CHAIN
// =====================================


// =====================================
// HEY OWL - ASSISTANT INTERFACE FOUNDATION
// Secure AI service is not connected yet.
// Never place a private AI API key in this public file.
// =====================================
(function initializeHeyOwlInterface() {
    const form = document.getElementById("hey-owl-form");
    const question = document.getElementById("hey-owl-question");
    const status = document.getElementById("hey-owl-status");
    if (!form || !question || !status) return;

    const topicPrompts = {
        fashion: "Help me put together an outfit using items saved in my OWL PIC closet.",
        weather: "What's the weather like where I choose, and what should I wear from my saved closet?",
        music: "Help me discover music based on my mood and favorite genres.",
        sports: "Help me discover sports updates, teams, players, and great plays.",
        dance: "Recommend a dance style, a move to learn, and music that fits.",
        dining: "Help me find a good nearby dining or date-night option within my budget."
    };

    document.querySelectorAll("[data-hey-topic]").forEach(button => {
        button.addEventListener("click", () => {
            const prompt = topicPrompts[button.dataset.heyTopic];
            if (prompt) {
                question.value = prompt;
                question.focus();
                status.textContent = "Your question is ready. Secure AI service setup is still required before Hey Owl can answer.";
            }
        });
    });

    form.addEventListener("submit", event => {
        event.preventDefault();
        if (!question.value.trim()) {
            status.textContent = "Please enter a question first.";
            question.focus();
            return;
        }
        status.textContent = "Your question is prepared, but live AI replies are not enabled yet. The secure server-side AI connection must be configured before members can use this assistant.";
    });
})();
