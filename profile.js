const animalDetails = {
    dog: {
        name: "The Dog",
        description: "Loyal, welcoming and full of warmth. You value connection and bring people together."
    },
    cat: {
        name: "The Cat",
        description: "Independent, observant and quietly intriguing. You appreciate your own space and perspective."
    },
    lion: {
        name: "The Lion",
        description: "Confident, courageous and purposeful. You aren't afraid to take initiative."
    },
    tiger: {
        name: "The Tiger",
        description: "Bold, adventurous and determined. You enjoy freedom and aren't easily discouraged."
    },
    hamster: {
        name: "The Hamster",
        description: "Curious, playful and enthusiastic. You find joy in little interests and discoveries."
    },
    fox: {
        name: "The Fox",
        description: "Clever, imaginative and unconventional. You enjoy thinking differently."
    },
    wolf: {
        name: "The Wolf",
        description: "Loyal, thoughtful and quietly determined. Trust and meaningful relationships matter to you."
    },
    rabbit: {
        name: "The Rabbit",
        description: "Gentle, peaceful and considerate. You appreciate comfort and a calm environment."
    }
};

// Find the saved profile section
const savedProfile = document.querySelector("#saved-profile");
const supabaseClient = window.persobySupabase;
// Load the profile
async function loadProfile() {
    const { data: { session } } =
        await supabaseClient.auth.getSession();

    let profile = null;

    if (session) {
        const { data, error } = await supabaseClient
            .from("profiles")
            .select("*")
            .eq("id", session.user.id)
            .maybeSingle();

        if (error) {
    console.error("Profile loading error:", error);
    return;
} else if (data) {
    profile = data;
}
    }

    // Use local storage only when nobody is logged in
if (!session) {
    profile = JSON.parse(
        localStorage.getItem("persobyProfile")
    );
}
    

    if (!profile) {
    if (session) {
        window.location.href = "index.html#profile";
    } else {
        window.location.href = "auth.html";
    }
    return;
}

    document.querySelector("#saved-name").textContent = profile.name || "";
    document.querySelector("#saved-bio").textContent =
        profile.bio || "A little mystery remains...";

    document.querySelector("#saved-mbti").textContent =
        profile.mbti || "Not specified";

    document.querySelector("#saved-mbti-badge").textContent =
        profile.mbti || "Not specified";

    document.querySelector("#saved-talents").textContent =
        profile.talents?.join(" · ") || "Not added yet";

    document.querySelector("#saved-interests").textContent =
        profile.interests?.join(" · ") || "Not added yet";

    // Display animal identity
    const animal = animalDetails[profile.animal];

    if (animal) {
        document.querySelector("#saved-animal-name").textContent =
            animal.name;

        document.querySelector("#saved-animal-description").textContent =
            animal.description;
    }

    // Show the profile
    savedProfile.style.display = "block";
}

    loadProfile();

// Restore saved avatar
const savedAvatar = localStorage.getItem("persobyAvatar");

if (savedAvatar) {
    const avatarImage = document.querySelector("#saved-avatar-image");
    const avatarPlaceholder = document.querySelector("#avatar-placeholder");

    avatarImage.src = savedAvatar;
    avatarImage.style.display = "block";
    avatarPlaceholder.style.display = "none";
}

// Upload a new avatar
const avatarUpload = document.querySelector("#avatar-upload");

avatarUpload.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
        alert("Please choose an image smaller than 2 MB.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {
        localStorage.setItem("persobyAvatar", reader.result);

        const avatarImage = document.querySelector("#saved-avatar-image");
        const avatarPlaceholder = document.querySelector("#avatar-placeholder");

        avatarImage.src = reader.result;
        avatarImage.style.display = "block";
        avatarPlaceholder.style.display = "none";
    };

    reader.readAsDataURL(file);
});

// Edit profile
const editProfile = document.querySelector("#edit-profile");

editProfile.addEventListener("click", function () {
    window.location.href = "index.html?edit=1#profile";
});