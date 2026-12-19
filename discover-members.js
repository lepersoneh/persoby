// PERSOBY — MEMBER DISCOVERY

const discoverSupabase = window.persobySupabase;

const discoverArea = document.querySelector("#discover-members");
const discoverGrid = document.querySelector("#discover-members-grid");
const discoverStatus = document.querySelector("#discover-members-status");
const discoverDescription = document.querySelector(
    "#discover-members-description"
);

let activeDiscoverCategory = null;


// CATEGORY LABELS

const discoverCategoryNames = {
    talent: "Talent",
    personality: "Personality",
    interests: "Interests"
};


// LOAD PUBLIC MEMBER PROFILES

async function loadDiscoverMembers(category) {

    if (!discoverArea || !discoverGrid || !discoverStatus) return;

    if (!discoverSupabase) {
        discoverArea.hidden = false;
        discoverStatus.textContent =
            "Persoby could not connect to its database.";
        return;
    }

    activeDiscoverCategory = category;

    discoverArea.hidden = false;
    discoverGrid.replaceChildren();

    discoverDescription.textContent =
        `Discover members through ${discoverCategoryNames[category].toLowerCase()}.`;

    discoverStatus.textContent = "Searching the Persoby community...";

    const { data, error } = await discoverSupabase.rpc(
        "discover_public_profiles",
        { p_category: category }
    );

    if (activeDiscoverCategory !== category) return;

    if (error) {
        console.error("Discover error:", error);
        discoverStatus.textContent =
            "We couldn't load members right now. Please try again.";
        return;
    }

    if (!data || data.length === 0) {
        discoverStatus.textContent =
            "No matching members have joined this part of the community yet.";
        return;
    }

    discoverStatus.textContent =
        `${data.length} ${data.length === 1 ? "person" : "people"} discovered.`;

    data.forEach(profile => {
        discoverGrid.appendChild(createDiscoverMemberCard(profile, category));
    });
}


// CREATE A MEMBER CARD

function createDiscoverMemberCard(profile, category) {

    const card = document.createElement("article");
    card.className = "discover-member-card";

    // Avatar

    const avatar = document.createElement("div");
    avatar.className = "discover-member-avatar";

    if (profile.animal_url) {

        const image = document.createElement("img");
        image.src = profile.animal_url;
        image.alt = `${profile.name}'s profile image`;

        image.onerror = () => {
            avatar.replaceChildren();
            avatar.textContent = "✳";
        };

        avatar.appendChild(image);

    } else {

        avatar.textContent = profile.animal || "✳";
    }

    card.appendChild(avatar);


    // Name

    const name = document.createElement("h3");
    name.textContent = profile.name || "Unknown member";
    card.appendChild(name);


    // MBTI

    if (profile.mbti) {

        const personality = document.createElement("p");
        personality.className = "discover-member-meta";
        personality.textContent = profile.mbti;

        card.appendChild(personality);
    }


    // Bio

    if (profile.bio) {

        const bio = document.createElement("p");
        bio.textContent = profile.bio;

        card.appendChild(bio);
    }


    // Category tags

    let tags = [];

    if (category === "talent" && Array.isArray(profile.talents)) {
        tags = profile.talents;
    }

    if (category === "interests" && Array.isArray(profile.interests)) {
        tags = profile.interests;
    }

    if (category === "personality" && profile.mbti) {
        tags = [profile.mbti];
    }

    if (tags.length > 0) {

        const tagContainer = document.createElement("div");
        tagContainer.className = "discover-member-tags";

        tags.forEach(tag => {

            const tagElement = document.createElement("span");
            tagElement.className = "discover-member-tag";
            tagElement.textContent = tag;

            tagContainer.appendChild(tagElement);
        });

        card.appendChild(tagContainer);
    }


    // Connection request button

    const requestButton = document.createElement("button");
    requestButton.className = "discover-member-button";
    requestButton.textContent = "SEND CONNECTION REQUEST";

    requestButton.addEventListener("click", async () => {

        requestButton.disabled = true;
        requestButton.textContent = "CHECKING ACCOUNT...";

        const { data: sessionData, error: sessionError } =
            await discoverSupabase.auth.getSession();

        if (sessionError || !sessionData.session) {

            requestButton.disabled = false;
            requestButton.textContent = "SIGN IN TO CONNECT";

            const message = document.createElement("p");
            message.className = "discover-member-message";
            message.textContent = "You need an account to connect. ";

            const link = document.createElement("a");
            link.href = "auth.html";
            link.textContent = "Sign in or create an account";

            message.appendChild(link);

            const oldMessage = card.querySelector(".discover-member-message");
            if (oldMessage) oldMessage.remove();

            card.appendChild(message);
            return;
        }

        const currentUser = sessionData.session.user;

        if (currentUser.id === profile.id) {
            requestButton.textContent = "YOUR PROFILE";
            return;
        }

        const { error } = await discoverSupabase
            .from("connection_requests")
            .insert({
                sender_id: currentUser.id,
                receiver_id: profile.id,
                status: "pending"
            });

        if (error) {

            console.error("Connection request error:", error);

            requestButton.disabled = false;
            requestButton.textContent = "SEND CONNECTION REQUEST";

            const message = document.createElement("p");
            message.className = "discover-member-message";

            message.textContent =
                error.code === "23505"
                    ? "A request or connection already exists."
                    : "We couldn't send that request. Please try again.";

            const oldMessage = card.querySelector(".discover-member-message");
            if (oldMessage) oldMessage.remove();

            card.appendChild(message);
            return;
        }

        requestButton.textContent = "REQUEST SENT ✓";
        requestButton.disabled = true;
    });

    card.appendChild(requestButton);

    return card;
}


// LISTEN TO THE EXISTING DISCOVERY INTERFACE

document.addEventListener("click", event => {

    const discoveryCard = event.target.closest(".discovery-item");

    const talentOption = event.target.closest(".talent-option");
    const personalityOption = event.target.closest(".personality-option");
    const interestsOption = event.target.closest(".interests-option");

    if (
        !discoveryCard &&
        !talentOption &&
        !personalityOption &&
        !interestsOption
    ) {
        return;
    }

    const selectedCategory = localStorage.getItem("persobyCategory");
const category = selectedCategory?.replace(/\.$/, "").toLowerCase();

if (discoverCategoryNames[category]) {
    loadDiscoverMembers(category);
}
});


// RESET RESULTS WHEN DISCOVERY IS RESET

const discoverResetButton = document.querySelector("#reset-discovery");

if (discoverResetButton) {

    discoverResetButton.addEventListener("click", () => {

        activeDiscoverCategory = null;

        if (discoverArea) discoverArea.hidden = true;
        if (discoverGrid) discoverGrid.replaceChildren();
        if (discoverStatus) discoverStatus.textContent = "";
    });
}