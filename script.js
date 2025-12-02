// State Management
const state = {
    currentView: 'home',
    user: {
        schedule: null,
        leadership: null,
        style: null
    },
    match: null
};

// Navigation
function navigateTo(viewId) {
    // Hide all views
    document.querySelectorAll('.view').forEach(el => el.classList.add('hidden'));
    
    // Show target view
    document.getElementById(viewId).classList.remove('hidden');
    
    // Update state
    state.currentView = viewId;
    
    // Update Nav Buttons
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`button[onclick="navigateTo('${viewId}')"]`);
    if (activeBtn) activeBtn.classList.add('active');
}

// Quiz Logic
function handleQuizSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    state.user.schedule = formData.get('schedule');
    state.user.leadership = formData.get('leadership');
    state.user.style = formData.get('style');
    
    // Simulate "Processing"
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    btn.innerText = "Calculating Compatibility...";
    btn.disabled = true;
    
    setTimeout(() => {
        generateMatch();
        document.getElementById('nav-dashboard').disabled = false;
        navigateTo('dashboard');
        btn.innerText = originalText;
        btn.disabled = false;
    }, 1500);
}

// Match Generation (The "Algorithm")
function generateMatch() {
    // Mock Data Pool
    const matches = [
        { name: "Pixel_Ninja", score: 88, tags: ["Morning Lark", "React", "Spaghetti"] },
        { name: "Binary_Wizard", score: 94, tags: ["Night Owl", "Python", "Clean Code"] },
        { name: "Null_Pointer", score: 76, tags: ["Chaos Mode", "C++", "Comments"] }
    ];
    
    // Simple logic: If Night Owl, match with Night Owl (High Score)
    let bestMatch = matches[1]; // Default
    
    if (state.user.schedule === 'morning_lark') {
        bestMatch = matches[0];
    } else if (state.user.schedule === 'chaos') {
        bestMatch = matches[2];
    }
    
    // Update UI
    document.getElementById('match-name').innerText = bestMatch.name;
    document.getElementById('match-score').innerText = bestMatch.score;
    
    // Update Tags
    const tagsContainer = document.querySelector('.tags');
    tagsContainer.innerHTML = bestMatch.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    
    state.match = bestMatch;
}

// Chat Logic
function startChat() {
    navigateTo('chat');
    addSystemMessage(`Connected with ${state.match.name}`);
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const input = document.getElementById('message-input');
    const text = input.value.trim();
    
    if (text) {
        // Add User Message
        addMessage(text, 'sent');
        input.value = '';
        
        // Simulate Reply
        setTimeout(() => {
            const replies = [
                "Interesting approach.",
                "Have you tried turning it off and on again?",
                "I prefer tabs over spaces.",
                "LGTM."
            ];
            const randomReply = replies[Math.floor(Math.random() * replies.length)];
            addMessage(randomReply, 'received');
        }, 1000 + Math.random() * 2000);
    }
}

function addMessage(text, type) {
    const chatWindow = document.getElementById('chat-window');
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${type}`;
    msgDiv.innerText = text;
    chatWindow.appendChild(msgDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function addSystemMessage(text) {
    const chatWindow = document.getElementById('chat-window');
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message system';
    msgDiv.innerText = text;
    chatWindow.appendChild(msgDiv);
}

// Roast Feature
function showRoast() {
    const roasts = [
        "Your code is so spaghetti, Mario tried to eat it.",
        "You use 'var' in 2025. Enough said.",
        "Your commit messages look like a ransom note.",
        "I've seen better indentation in a ransom note.",
        "Your CSS has more !important tags than a VIP club."
    ];
    const randomRoast = roasts[Math.floor(Math.random() * roasts.length)];
    document.getElementById('roast-text').innerText = randomRoast;
    document.getElementById('roast-modal').classList.remove('hidden');
}

function closeRoast() {
    document.getElementById('roast-modal').classList.add('hidden');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('roast-modal');
    if (event.target == modal) {
        modal.classList.add('hidden');
    }
}
