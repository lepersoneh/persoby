// =========================================
// PERSOBY — PERSONS
// =========================================

const supabaseClient = window.persobySupabase;

const personsLogin = document.getElementById("persons-login");
const personsContent = document.getElementById("persons-content");
const personsList = document.getElementById("persons-list");

const sectionTitle = document.getElementById("persons-section-title");
const sectionDescription = document.getElementById("persons-section-description");

const requestCount = document.getElementById("request-count");
const messageBox = document.getElementById("persons-message");
const accountStatus = document.getElementById("account-status");

let currentUser = null;
let currentTab = "accepted";

let requestData = {
    incoming: [],
    sent: [],
    accepted: []
};

let memberProfiles = {};


// =========================================
// MESSAGES
// =========================================

function showConnectionMessage(message, type = "info") {
    messageBox.textContent = message;
    messageBox.className = `persons-message visible ${type}`;
}

function hideConnectionMessage() {
    messageBox.textContent = "";
    messageBox.className = "persons-message";
}


// =========================================
// ACCOUNT INITIALISATION
// =========================================

async function initialisepersons() {
    if (!supabaseClient) {
        showConnectionMessage(
            "Persoby could not connect to Supabase. Check your setup.",
            "error"
        );
        return;
    }

    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        showConnectionMessage(
            "We couldn't verify your account. Please refresh.",
            "error"
        );
        return;
    }

    currentUser = data.session?.user || null;

    if (!currentUser) {
        personsLogin.hidden = false;
        personsContent.hidden = true;

        if (accountStatus) {
            accountStatus.textContent = "Guest";
        }

        return;
    }

    personsLogin.hidden = true;
    personsContent.hidden = false;

    if (accountStatus) {
        accountStatus.textContent = "Signed in";
    }

    await loadPersons();
}


// =========================================
// LOAD REQUESTS AND PERSONS
// =========================================

async function loadPersons() {
    personsList.innerHTML = `
        <div class="persons-loading">
            Loading your people...
        </div>
    `;

    const { data, error } = await supabaseClient
        .from("connection_requests")
        .select("id, sender_id, receiver_id, status, created_at")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Connection loading error:", error);

        personsList.innerHTML = `
            <div class="persons-empty">
                <span>✳</span>
                <h3>Something went wrong</h3>
                <p>We couldn't load your persons. Please refresh.</p>
            </div>
        `;

        return;
    }

    const allRequests = data || [];

    requestData.incoming = allRequests.filter(request =>
        request.receiver_id === currentUser.id &&
        request.status === "pending"
    );

    requestData.sent = allRequests.filter(request =>
        request.sender_id === currentUser.id &&
        request.status === "pending"
    );

    requestData.accepted = allRequests.filter(request =>
        request.status === "accepted"
    );

    updateRequestBadge();

    await loadMemberProfiles();

    renderCurrentTab();
}


// =========================================
// LOAD SAFE PROFILE CARD INFORMATION
// =========================================

async function loadMemberProfiles() {
    const memberIds = new Set();

    requestData.incoming.forEach(request => {
        memberIds.add(request.sender_id);
    });

    requestData.sent.forEach(request => {
        memberIds.add(request.receiver_id);
    });

    requestData.accepted.forEach(request => {
        memberIds.add(
            request.sender_id === currentUser.id
                ? request.receiver_id
                : request.sender_id
        );
    });

    if (memberIds.size === 0) {
        memberProfiles = {};
        return;
    }

    const { data, error } = await supabaseClient.rpc(
        "get_connection_member_cards",
        {
            p_user_ids: [...memberIds]
        }
    );

    if (error) {
        console.error("Member profile loading error:", error);
        memberProfiles = {};
        return;
    }

    memberProfiles = {};

    (data || []).forEach(profile => {
        memberProfiles[profile.id] = profile;
    });
}


// =========================================
// REQUEST BADGE
// =========================================

function updateRequestBadge() {
    const count = requestData.incoming.length;

    requestCount.textContent = count > 0 ? count : "";
    requestCount.setAttribute(
        "aria-label",
        count === 1 ? "1 incoming request" : `${count} incoming requests`
    );
}


// =========================================
// TAB NAVIGATION
// =========================================

document.querySelectorAll(".persons-tab").forEach(button => {
    button.addEventListener("click", () => {
        currentTab = button.dataset.tab;

        document.querySelectorAll(".persons-tab").forEach(tab => {
            tab.classList.toggle("active", tab === button);
        });

        hideConnectionMessage();
        renderCurrentTab();
    });
});


// =========================================
// RENDER CURRENT TAB
// =========================================

function renderCurrentTab() {
    const settings = {
        accepted: {
            title: "Your people",
            description: "The people you've mutually connected with.",
            emptyTitle: "Your circle is still taking shape.",
            emptyText: "Discover others and expand your human index.",
            emptyIcon: "✳"
        },

        incoming: {
            title: "Incoming requests",
            description: "People who would like to connect with you.",
            emptyTitle: "No incoming requests.",
            emptyText: "When someone sends you a request, it will appear here.",
            emptyIcon: "✧"
        },

        sent: {
            title: "Sent requests",
            description: "Requests you've sent to other members.",
            emptyTitle: "Nothing waiting here.",
            emptyText: "Requests you send will appear here.",
            emptyIcon: "↗"
        }
    };

    const selected = settings[currentTab];

    sectionTitle.textContent = selected.title;
    sectionDescription.textContent = selected.description;

    const requests = requestData[currentTab];

    if (!requests || requests.length === 0) {
        personsList.innerHTML = `
            <div class="persons-empty">
                <span>${selected.emptyIcon}</span>
                <h3>${selected.emptyTitle}</h3>
                <p>${selected.emptyText}</p>
            </div>
        `;

        return;
    }

    personsList.replaceChildren();

    requests.forEach(request => {
        personsList.appendChild(createConnectionCard(request));
    });
}


// =========================================
// CREATE MEMBER CARD
// =========================================

function createConnectionCard(request) {
    const isIncoming = currentTab === "incoming";
    const isSent = currentTab === "sent";

    const memberId = request.sender_id === currentUser.id
        ? request.receiver_id
        : request.sender_id;

    const profile = memberProfiles[memberId] || {};

    const card = document.createElement("article");
    card.className = "connection-card";

    const avatar = document.createElement("div");
    avatar.className = "connection-avatar";

    if (
        profile.animal_url &&
        profile.animal_url.startsWith("https://")
    ) {
        const image = document.createElement("img");
        image.src = profile.animal_url;
        image.alt = "";
        avatar.appendChild(image);
    } else {
        avatar.textContent = profile.name
            ? profile.name.charAt(0).toUpperCase()
            : "✳";
    }

    const info = document.createElement("div");
    info.className = "connection-info";

    const name = document.createElement("h3");
    name.textContent = profile.name || "Persoby member";

    const details = document.createElement("p");

    const description = [];

    if (profile.mbti) {
        description.push(profile.mbti);
    }

    if (profile.bio) {
        description.push(profile.bio);
    }

    details.textContent = description.join(" · ") ||
        "A little mystery remains...";

    info.append(name, details);

    const actions = document.createElement("div");
    actions.className = "connection-actions";

    if (isIncoming) {
        actions.append(
            createActionButton("Accept", "accept", () =>
                performConnectionAction(
                    "accept_connection_request",
                    request.id,
                    "Request accepted!"
                )
            ),

            createActionButton("Decline", "decline", () =>
                performConnectionAction(
                    "decline_connection_request",
                    request.id,
                    "Request declined."
                )
            )
        );
    }

    if (isSent) {
        actions.append(
            createActionButton("Withdraw", "remove", () =>
                performConnectionAction(
                    "withdraw_connection_request",
                    request.id,
                    "Request withdrawn."
                )
            )
        );
    }

    if (currentTab === "accepted") {
        actions.append(
            createActionButton("Remove", "remove", () =>
                performConnectionAction(
                    "remove_connection",
                    request.id,
                    "Connection removed."
                )
            )
        );
    }

    card.append(avatar, info, actions);

    return card;
}


// =========================================
// ACTION BUTTON
// =========================================

function createActionButton(label, type, callback) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = `connection-action ${type}`;
    button.textContent = label;

    button.addEventListener("click", async () => {
        button.disabled = true;
        await callback();
    });

    return button;
}


// =========================================
// ACCEPT / DECLINE / WITHDRAW / REMOVE
// =========================================

async function performConnectionAction(functionName, requestId, successText) {
    hideConnectionMessage();

    const { error } = await supabaseClient.rpc(functionName, {
        p_request_id: requestId
    });

    if (error) {
        console.error("Connection action error:", error);

        showConnectionMessage(
            "That action couldn't be completed. Please refresh and try again.",
            "error"
        );

        await loadPersons();
        return;
    }

    showConnectionMessage(successText, "success");

    await loadPersons();
}


// =========================================
// SEND A CONNECTION REQUEST
// Used by the Discover page later
// =========================================

window.sendPersobyConnectionRequest = async function(receiverId) {
    if (!currentUser) {
        showConnectionMessage(
            "Sign in to send connection requests.",
            "info"
        );

        return {
            success: false,
            reason: "not_signed_in"
        };
    }

    if (!receiverId || receiverId === currentUser.id) {
        return {
            success: false,
            reason: "invalid_member"
        };
    }

    const { error } = await supabaseClient
        .from("connection_requests")
        .insert({
            sender_id: currentUser.id,
            receiver_id: receiverId,
            status: "pending"
        });

    if (error) {
        console.error("Request sending error:", error);

        showConnectionMessage(
            "This request couldn't be sent. There may already be a pending or accepted connection.",
            "error"
        );

        return {
            success: false,
            reason: "request_failed"
        };
    }

    showConnectionMessage(
        "Your connection request has been sent!",
        "success"
    );

    await loadPersons();

    return {
        success: true
    };
};


// =========================================
// AUTHENTICATION CHANGES
// =========================================

supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_OUT") {
        currentUser = null;
        personsLogin.hidden = false;
        personsContent.hidden = true;

        if (accountStatus) {
            accountStatus.textContent = "Guest";
        }
    }

    if (event === "SIGNED_IN") {
        window.location.reload();
    }
});


// =========================================
// START
// =========================================

initialisepersons();