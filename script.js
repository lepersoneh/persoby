
// =================================
// WELCOME BUTTON
// =================================

const welcomeButton = document.querySelector("#welcome-button");
const welcomeResponse = document.querySelector("#response");

welcomeButton.addEventListener("click", function() {

    welcomeResponse.textContent =
        "Well... let's see who you find.";

    welcomeResponse.classList.add("show");

});


// =================================
// MAIN DISCOVERY ELEMENTS
// =================================

const cards = document.querySelectorAll(".discovery-item");

const discoveryResponse =
    document.querySelector("#discovery-response");

const talentExperience =
    document.querySelector("#talent-experience");

const personalityExperience =
    document.querySelector("#personality-experience");

const interestsExperience =
    document.querySelector("#interests-experience");


// =================================
// TALENT ELEMENTS
// =================================

const talentOptions =
    document.querySelectorAll(".talent-option");

const talentDetail =
    document.querySelector("#talent-detail");

const talentTags =
    document.querySelector("#talent-tags");


// =================================
// PERSONALITY ELEMENTS
// =================================

const personalityOptions =
    document.querySelectorAll(".personality-option");

const personalityDetail =
    document.querySelector("#personality-detail");

const personalityTags =
    document.querySelector("#personality-tags");


// =================================
// INTERESTS ELEMENTS
// =================================

const interestsOptions =
    document.querySelectorAll(".interests-option");

const interestsDetail =
    document.querySelector("#interests-detail");

const interestsTags =
    document.querySelector("#interests-tags");


// =================================
// DISCOVERY SCREEN VISIBILITY
// =================================

function showExperience(title) {

    talentExperience.style.display =
        title === "Talent." ? "block" : "none";

    personalityExperience.style.display =
        title === "Personality." ? "block" : "none";

    interestsExperience.style.display =
        title === "Interests." ? "block" : "none";

}


// =================================
// MAIN DISCOVERY CARD CLICKS
// =================================

cards.forEach(function(card) {

    card.addEventListener("click", function() {

        cards.forEach(function(otherCard) {

            otherCard.classList.remove("selected");
            otherCard.classList.remove("dimmed");

        });

        card.classList.add("selected");

        cards.forEach(function(otherCard) {

            if (otherCard !== card) {
                otherCard.classList.add("dimmed");
            }

        });


        const title = card.querySelector("h3").textContent;
        const description = card.dataset.description;

        localStorage.setItem("persobyCategory", title);


        // SHOW THE CORRECT EXPERIENCE

        showExperience(title);


        // UPDATE DISCOVERY RESPONSE

        discoveryResponse.classList.add("updating");

        setTimeout(function() {

            discoveryResponse.querySelector("span").textContent =
                "YOU SELECTED";

            discoveryResponse.querySelector("h3").textContent =
                title;

            discoveryResponse.querySelector("p").textContent =
                description;

            discoveryResponse.classList.remove("updating");

        }, 250);

    });

});


// =================================
// TALENT CATEGORY INFORMATION
// =================================

const talentInformation = {

    art: {
        title: "Art & Design",
        description: "Explore visual creativity, from traditional art to digital design and fashion.",
        tags: ["Drawing", "Painting", "Fashion", "Illustration", "Graphic Design"]
    },

    music: {
        title: "Music",
        description: "Discover musical abilities, performance and the creation of sound.",
        tags: ["Singing", "Guitar", "Piano", "Production", "Songwriting"]
    },

    technology: {
        title: "Technology",
        description: "Explore how people build, experiment with and understand technology.",
        tags: ["Coding", "Robotics", "Engineering", "Game Development"]
    },

    writing: {
        title: "Writing",
        description: "Explore the ability to communicate through stories, language and ideas.",
        tags: ["Storytelling", "Poetry", "Screenwriting", "Creative Writing"]
    }

};


talentOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        talentOptions.forEach(function(otherOption) {
            otherOption.classList.remove("selected");
        });

        option.classList.add("selected");

        const category = option.dataset.talent;
        const information = talentInformation[category];


        talentDetail.querySelector("span").textContent =
            "EXPLORE / " + information.title.toUpperCase();

        talentDetail.querySelector("h3").textContent =
            information.title;

        talentDetail.querySelector("p").textContent =
            information.description;


        talentTags.innerHTML = "";

        information.tags.forEach(function(tag) {

            const tagElement = document.createElement("span");

            tagElement.textContent = tag;

            talentTags.appendChild(tagElement);

        });

    });

});


// =================================
// PERSONALITY CATEGORY INFORMATION
// =================================

const personalityInformation = {

    mbti: {
        title: "MBTI",
        description: "Explore personality types and the different preferences people use to understand themselves.",
        tags: ["INTJ", "ENFP", "ISTP", "INFJ", "ENTP"]
    },

    communication: {
        title: "Communication",
        description: "Explore how people share ideas, listen and express themselves.",
        tags: ["Direct", "Reflective", "Expressive", "Thoughtful"]
    },

    thinking: {
        title: "Thinking Styles",
        description: "Discover different approaches to reasoning, creativity and problem-solving.",
        tags: ["Analytical", "Creative", "Practical", "Intuitive"]
    },

    social: {
        title: "Social Preferences",
        description: "Explore how people prefer to interact and connect with others.",
        tags: ["Small Groups", "One-on-One", "Group Activities", "Independent"]
    }

};


personalityOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        personalityOptions.forEach(function(otherOption) {
            otherOption.classList.remove("selected");
        });

        option.classList.add("selected");

        const category = option.dataset.personality;
        const information = personalityInformation[category];


        personalityDetail.querySelector("span").textContent =
            "EXPLORE / " + information.title.toUpperCase();

        personalityDetail.querySelector("h3").textContent =
            information.title;

        personalityDetail.querySelector("p").textContent =
            information.description;


        personalityTags.innerHTML = "";

        information.tags.forEach(function(tag) {

            const tagElement = document.createElement("span");

            tagElement.textContent = tag;

            personalityTags.appendChild(tagElement);

        });

    });

});


// =================================
// INTEREST CATEGORY INFORMATION
// =================================

const interestsInformation = {

    entertainment: {
        title: "Entertainment",
        description: "Explore the music, films, games and stories that people enjoy.",
        tags: ["K-pop", "Gaming", "Cinema", "Animation", "Podcasts"]
    },

    knowledge: {
        title: "Knowledge",
        description: "Discover the subjects people love learning about and discussing.",
        tags: ["Psychology", "Science", "History", "Astronomy", "Philosophy"]
    },

    lifestyle: {
        title: "Lifestyle",
        description: "Explore everyday interests, experiences and personal hobbies.",
        tags: ["Fashion", "Food", "Travel", "Photography", "Nature"]
    },

    creative: {
        title: "Creative Worlds",
        description: "Discover the imaginative worlds people create and explore.",
        tags: ["Art", "Design", "Writing", "Animation", "Worldbuilding"]
    }

};


interestsOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        interestsOptions.forEach(function(otherOption) {
            otherOption.classList.remove("selected");
        });

        option.classList.add("selected");

        const category = option.dataset.interest;
        const information = interestsInformation[category];


        interestsDetail.querySelector("span").textContent =
            "EXPLORE / " + information.title.toUpperCase();

        interestsDetail.querySelector("h3").textContent =
            information.title;

        interestsDetail.querySelector("p").textContent =
            information.description;


        interestsTags.innerHTML = "";

        information.tags.forEach(function(tag) {

            const tagElement = document.createElement("span");

            tagElement.textContent = tag;

            interestsTags.appendChild(tagElement);

        });

    });

});


// =================================
// RESTORE LAST SELECTED CATEGORY
// =================================

const savedCategory = localStorage.getItem("persobyCategory");

if (savedCategory) {

    cards.forEach(function(card) {

        const title = card.querySelector("h3").textContent;

        if (title === savedCategory) {

            card.classList.add("selected");

            showExperience(title);

            discoveryResponse.querySelector("span").textContent =
                "LAST EXPLORED";

            discoveryResponse.querySelector("h3").textContent =
                title;

            discoveryResponse.querySelector("p").textContent =
                card.dataset.description;

        } else {

            card.classList.add("dimmed");

        }

    });

}


// =================================
// RESET DISCOVERY
// =================================

const resetButton =
    document.querySelector("#reset-discovery");


resetButton.addEventListener("click", function() {

    // Clear main cards

    cards.forEach(function(card) {

        card.classList.remove("selected");
        card.classList.remove("dimmed");

    });


    // Clear talent selections

    talentOptions.forEach(function(option) {
        option.classList.remove("selected");
    });

    talentDetail.querySelector("span").textContent =
        "YOUR SELECTED TALENT";

    talentDetail.querySelector("h3").textContent =
        "Choose your field.";

    talentDetail.querySelector("p").textContent =
        "Select a category above to explore it.";

    talentTags.innerHTML = "";


    // Clear personality selections

    personalityOptions.forEach(function(option) {
        option.classList.remove("selected");
    });

    personalityDetail.querySelector("span").textContent =
        "YOUR SELECTED SUBJECT";

    personalityDetail.querySelector("h3").textContent =
        "Choose an area.";

    personalityDetail.querySelector("p").textContent =
        "Select a subject above to explore it.";

    personalityTags.innerHTML = "";


    // Clear interests selections

    interestsOptions.forEach(function(option) {
        option.classList.remove("selected");
    });

    interestsDetail.querySelector("span").textContent =
        "YOUR SELECTED INTEREST";

    interestsDetail.querySelector("h3").textContent =
        "Choose a subject.";

    interestsDetail.querySelector("p").textContent =
        "Select an area above to explore it.";

    interestsTags.innerHTML = "";


    // Hide all experiences

    talentExperience.style.display = "none";
    personalityExperience.style.display = "none";
    interestsExperience.style.display = "none";


    // Reset discovery response

    discoveryResponse.querySelector("span").textContent =
        "YOUR DISCOVERY STARTS HERE";

    discoveryResponse.querySelector("h3").textContent =
        "Choose a category.";

    discoveryResponse.querySelector("p").textContent =
        "Select a category above to explore it.";


    // Remove saved category

    localStorage.removeItem("persobyCategory");

});

// =================================
// PROFILE — STEP NAVIGATION
// =================================

const profileForm = document.querySelector("#profile-form");

const profileContinue = document.querySelector("#profile-continue");

const profileBack = document.querySelector("#profile-back");

const profileStepTwo = document.querySelector("#profile-step-two");

const identityFields = document.querySelectorAll(".identity-field");

const profileName = document.querySelector("#display-name");

const profileBio = document.querySelector("#profile-bio");


// CONTINUE TO TALENT SELECTION

 
profileContinue.addEventListener("click", function () {

    const name = profileName.value.trim();

    if (name === "") {
        profileName.focus();
        profileName.setCustomValidity("Please enter a display name.");
        profileName.reportValidity();
        profileName.setCustomValidity("");
        return;
    }

    profileName.value = name;

    identityFields.forEach(function(field) {
        field.style.display = "none";
    });

    profileContinue.style.display = "none";
    profileStepTwo.style.display = "block";

    profileStepTwo.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

    


// GO BACK TO IDENTITY

profileBack.addEventListener("click", function() {

    identityFields.forEach(function(field) {
        field.style.display = "flex";
    });

    profileContinue.style.display = "inline-block";

    profileStepTwo.style.display = "none";

});
// =================================
// PROFILE — PERSONALITY NAVIGATION
// =================================

const talentContinue = document.querySelector("#profile-talent-continue");

const personalityBack = document.querySelector("#profile-personality-back");

const profileStepThree = document.querySelector("#profile-step-three");


// MOVE FROM TALENTS TO PERSONALITY

talentContinue.addEventListener("click", function() {

    profileStepTwo.style.display = "none";

    profileStepThree.style.display = "block";

});


// MOVE BACK FROM PERSONALITY TO TALENTS

personalityBack.addEventListener("click", function() {

    profileStepThree.style.display = "none";

    profileStepTwo.style.display = "block";

});
// =================================
// PROFILE — INTERESTS NAVIGATION
// =================================

const interestContinue = document.querySelector("#profile-interest-continue");

const interestBack = document.querySelector("#profile-interest-back");

const profileStepFour = document.querySelector("#profile-step-four");


// MOVE FROM PERSONALITY TO INTERESTS

interestContinue.addEventListener("click", function() {

    profileStepThree.style.display = "none";

    profileStepFour.style.display = "block";

});


// MOVE BACK FROM INTERESTS TO PERSONALITY

interestBack.addEventListener("click", function() {

    profileStepFour.style.display = "none";

    profileStepThree.style.display = "block";

});


function calculateAnimal() {
    const scores = {
        dog: 0,
        cat: 0,
        lion: 0,
        tiger: 0,
        hamster: 0,
        fox: 0,
        wolf: 0,
        rabbit: 0
    };

    for (let question = 1; question <= 7; question++) {
        const answer = document.querySelector(
            `input[name="animal-q${question}"]:checked`
        );

        if (answer) {
            scores[answer.value]++;
        }
    }

    const highestScore = Math.max(...Object.values(scores));

    const winners = Object.keys(scores).filter(function (animal) {
        return scores[animal] === highestScore;
    });

    return winners[Math.floor(Math.random() * winners.length)];
}


// CREATE PROFILE BUTTON

// CREATE PROFILE BUTTON
 const finishProfile = document.querySelector("#profile-finish");
finishProfile.addEventListener("click", function() {

    // Check that all animal questions are answered
    for (let question = 1; question <= 7; question++) {
        const answer = document.querySelector(
            `input[name="animal-q${question}"]:checked`
        );

        if (!answer) {
            alert("Please answer all 7 animal identity questions!");
            return;
        }
    }

    // Create the profile
    const profile = {
        name: profileName.value.trim(),

        bio: profileBio.value.trim(),

        talents: Array.from(
            document.querySelectorAll(
                'input[name="profile-talent"]:checked'
            )
        ).map(item => item.value),

        mbti: document.querySelector(
            'input[name="profile-mbti"]:checked'
        )?.value || "",

        interests: Array.from(
            document.querySelectorAll(
                'input[name="profile-interest"]:checked'
            )
        ).map(item => item.value),

        animal: calculateAnimal()
    };

    localStorage.setItem(
        "persobyProfile",
        JSON.stringify(profile)
    );

    window.location.href = "profile.html";

});




// =================================
// ANIMAL QUIZ NAVIGATION
// =================================

const animalContinue = document.querySelector("#profile-animal-continue");
const animalBack = document.querySelector("#profile-animal-back");

const interestsStep = document.querySelector("#profile-step-four");
const animalStep = document.querySelector("#profile-step-five");


// MOVE FROM INTERESTS TO ANIMAL QUIZ

if (animalContinue && interestsStep && animalStep) {

    animalContinue.addEventListener("click", function(event) {

        event.preventDefault();

        interestsStep.style.display = "none";
        animalStep.style.display = "block";

        animalStep.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}


// RETURN FROM ANIMAL QUIZ TO INTERESTS

if (animalBack && interestsStep && animalStep) {

    animalBack.addEventListener("click", function(event) {

        event.preventDefault();

        animalStep.style.display = "none";
        interestsStep.style.display = "block";

        interestsStep.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}

// SHOW PROFILE CREATOR ONLY WHEN REQUESTED

const profileCreator = document.querySelector("#profile");
const pageParams = new URLSearchParams(window.location.search);

if (
    profileCreator &&
    (pageParams.has("create") || pageParams.has("edit"))
) {
    profileCreator.style.display = "block";
}

// REGISTER PERSOBY SERVICE WORKER
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(() => {
        console.log("Persoby service worker registered!");
      })
      .catch((error) => {
        console.error("Service worker registration failed:", error);
      });
  });
}
