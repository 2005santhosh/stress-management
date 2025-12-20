// script.js – FULL COMPLETE UPDATED VERSION (December 18, 2025)
// Puter.js AI with robust fallback, all games included
// Meme Gallery now shows ONE meme at a time + refresh changes it
// Enhanced voice input with visual feedback and mobile support

const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const micBtn = document.getElementById('mic-btn');
const voiceToggle = document.getElementById('voice-toggle');
const summaryBtn = document.getElementById('summary-btn');
const storiesBtn = document.getElementById('stories-btn');
const calmNowBtn = document.getElementById('calm-now-btn');
const breathingModal = document.getElementById('breathing-modal');
const storiesModal = document.getElementById('stories-modal');
const storyContainer = document.getElementById('story-container');
const countdownEl = document.getElementById('countdown');
const emojiBtn = document.getElementById('emoji-btn');
const emojiPicker = document.getElementById('emoji-picker');
const gameModal = document.getElementById('game-modal');
const gameTitle = document.getElementById('game-title');
const gameArea = document.getElementById('game-area');
const closeModals = document.querySelectorAll('.close-modal');
const tipsList = document.getElementById('tips-list');
const gameZoneBtn = document.getElementById('game-zone-btn');
const clearChatBtn = document.getElementById('clear-chat-btn');
const modeToggle = document.getElementById('mode-toggle');

// Mobile Navigation
const mobileCalmBtn = document.getElementById('mobile-calm-btn');
const mobileGameBtn = document.getElementById('mobile-game-btn');
const mobileTipsBtn = document.getElementById('mobile-tips-btn');
const mobileRemediesBtn = document.getElementById('mobile-remedies-btn');

// Mobile Modals
const tipsModal = document.getElementById('tips-modal');
const remediesModal = document.getElementById('remedies-modal');
const tipsModalClose = document.getElementById('tips-modal-close');
const remediesModalClose = document.getElementById('remedies-modal-close');
const mobileTipsList = document.getElementById('mobile-tips-list');

// State
let voiceOutput = true;
let chatHistory = JSON.parse(sessionStorage.getItem('chatHistory') || '[]');
let currentEmotion = 'neutral';
let isDarkMode = true;
let recognition = null;
let isListening = false;

// Theme handling
const currentTheme = localStorage.getItem('theme') || 'dark';
if (currentTheme === 'light') {
  document.documentElement.classList.add('light-theme');
  isDarkMode = false;
  modeToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
  document.documentElement.classList.remove('light-theme');
  isDarkMode = true;
  modeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

// Floating stars background
const starsContainer = document.getElementById('stars');
for (let i = 0; i < 120; i++) {
  const star = document.createElement('div');
  star.classList.add('star');
  star.style.width = star.style.height = `${Math.random() * 3 + 1}px`;
  star.style.left = `${Math.random() * 100}vw`;
  star.style.top = `${Math.random() * 100}vh`;
  star.style.animationDelay = `${Math.random() * 8}s`;
  star.style.animationDuration = `${15 + Math.random() * 10}s`;
  starsContainer.appendChild(star);
}

// Theme toggle
modeToggle.addEventListener('click', () => {
  isDarkMode = !isDarkMode;
  if (isDarkMode) {
    document.documentElement.classList.remove('light-theme');
    modeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.classList.add('light-theme');
    modeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem('theme', 'light');
  }
});

// Emoji Picker
emojiBtn.addEventListener('click', () => {
  emojiPicker.classList.toggle('hidden');
});
document.addEventListener('click', (e) => {
  if (!emojiBtn.contains(e.target) && !emojiPicker.contains(e.target)) {
    emojiPicker.classList.add('hidden');
  }
});
emojiPicker.addEventListener('emoji-click', e => {
  userInput.value += e.detail.unicode;
  emojiPicker.classList.add('hidden');
});

// Inspirational Stories
const inspirationalStories = [
  {
    title: "Positivity",
    image: "/assets/bluebells,_oxfordshire.jpg",
    text: "The one you feed is the one that grows. Choose positivity and kindness every day.",
    musicUrl: "/assets/bansuri-flute-melody-377945.mp3"
  },
  {
    title: "Growth",
    image: "/assets/Hopetoun_falls.jpg",
    text: "Growth takes time. Keep nurturing yourself, even when you don't see immediate results.",
    musicUrl: "/assets/breath-of-autumn-instrumental-background-music-for-video-short-2-436533.mp3"
  },
  {
    title: "Beauty",
    image: "/assets/nature-on-the-brink-3b.jpeg",
    text: "Your imperfections can create unexpected beauty. Embrace who you are.",
    musicUrl: "/assets/light-instrumental-melody-4-319030.mp3"
  },
  {
    title: "Strength",
    image: "/assets/pexels-souvenirpixels-417074.jpg",
    text: "Challenges strengthen us. Without struggle, we might not develop our full potential.",
    musicUrl: "/assets/light-instrumental-melody-5-319031.mp3"
  },
  {
    title: "Progress",
    image: "/assets/tnc_77836989_Full.jpg",
    text: "The journey is as important as the destination. Every step forward is progress.",
    musicUrl: "/assets/guitar-dance-with-violin-392753.mp3"
  }
];

const storyAudioElements = {};

function loadStories() {
  storyContainer.innerHTML = '';
  inspirationalStories.forEach((story, index) => {
    if (!storyAudioElements[index]) {
      storyAudioElements[index] = new Audio();
      storyAudioElements[index].loop = true;
    }

    const storyCard = document.createElement('div');
    storyCard.className = 'story-card';

    const storyImage = document.createElement('img');
    storyImage.className = 'story-image';
    storyImage.src = story.image;
    storyImage.alt = story.title;
    storyImage.loading = 'lazy';

    const storyContent = document.createElement('div');
    storyContent.className = 'story-content';

    const storyTitle = document.createElement('h3');
    storyTitle.className = 'story-title';
    storyTitle.textContent = story.title;

    const storyText = document.createElement('p');
    storyText.className = 'story-text';
    storyText.textContent = story.text;

    const storyMusic = document.createElement('div');
    storyMusic.className = 'story-music';
    storyMusic.innerHTML = `
      <i class="fas fa-music music-icon" data-story="${index}"></i>
      <span class="music-text" data-story="${index}">Play Melody</span>
    `;

    storyMusic.addEventListener('click', () => {
      const icon = storyMusic.querySelector('.music-icon');
      const text = storyMusic.querySelector('.music-text');
      const audio = storyAudioElements[index];

      if (!audio.paused) {
        audio.pause();
        icon.className = 'fas fa-music music-icon';
        text.textContent = 'Play Melody';
      } else {
        Object.keys(storyAudioElements).forEach(key => {
          if (key !== index.toString()) {
            storyAudioElements[key].pause();
            const otherIcon = document.querySelector(`.music-icon[data-story="${key}"]`);
            const otherText = document.querySelector(`.music-text[data-story="${key}"]`);
            if (otherIcon) otherIcon.className = 'fas fa-music music-icon';
            if (otherText) otherText.textContent = 'Play Melody';
          }
        });

        audio.src = story.musicUrl;
        audio.play();
        icon.className = 'fas fa-pause music-icon';
        text.textContent = 'Pause Melody';
      }
    });

    storyContent.appendChild(storyTitle);
    storyContent.appendChild(storyText);
    storyContent.appendChild(storyMusic);

    storyCard.appendChild(storyImage);
    storyCard.appendChild(storyContent);

    storyContainer.appendChild(storyCard);
  });
}

storiesBtn.addEventListener('click', () => {
  loadStories();
  storiesModal.classList.add('show');
});

// Mood Tips
const moodTips = {
  stress: ['Deep breathing helps', 'Take a short walk', 'Listen to calm music'],
  anxiety: ['Ground yourself', 'Write down worries', 'Sip chamomile tea'],
  sadness: ['Reach out to someone', 'Watch something funny', 'Do something you love'],
  calm: ['Enjoy this peace', 'Read a book', 'Spend time in nature'],
  hope: ['Set a small goal', 'Celebrate wins', 'Spread positivity'],
  neutral: ['Stay hydrated', 'Stretch a bit', 'Smile more']
};

function updateTips(emotion) {
  tipsList.innerHTML = '';
  (moodTips[emotion] || moodTips.neutral).forEach(tip => {
    const li = document.createElement('li');
    li.textContent = tip;
    tipsList.appendChild(li);
  });
}

// Emotion Detection
function detectEmotion(msg) {
  const lower = msg.toLowerCase();
  if (/sad|depress|cry|down|lonely/.test(lower)) return 'sadness';
  if (/stress|overwhelm|busy|pressure/.test(lower)) return 'stress';
  if (/anxious|worry|nervous|fear/.test(lower)) return 'anxiety';
  if (/happy|great|good|joy|excited/.test(lower)) return 'hope';
  if (/calm|relax|peace|chill/.test(lower)) return 'calm';
  return 'neutral';
}

// Crisis Detection
function isCrisis(message) {
  const lowerMsg = message.toLowerCase();
  const ALL_CRISIS_KEYWORDS = ['suicide', 'self-harm', 'kill myself', 'end it all', 'hurt myself', 'harm myself', 'want to die', 'no reason to live', 'end my life'];
  return ALL_CRISIS_KEYWORDS.some(kw => lowerMsg.includes(kw));
}

// Message helpers
function addMessage(text, sender) {
  const div = document.createElement('div');
  div.className = `message ${sender}`;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  const div = document.createElement('div');
  div.className = 'message bot typing-indicator';
  div.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return div;
}

function removeTyping(el) {
  if (el?.parentElement) el.remove();
}

// Show listening status with animation
function showListeningStatus() {
  const div = document.createElement('div');
  div.className = 'message bot listening-status';
  div.innerHTML = 'Listening <span class="listening-indicator"><span class="listening-dot"></span><span class="listening-dot"></span><span class="listening-dot"></span></span>';
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return div;
}

// Fallback responses (when Puter.js fails)
const fallbackResponses = {
  stress: "I hear you're feeling stressed. That sounds really tough. Remember to take breaks and be kind to yourself – you're doing your best! 🌱",
  anxiety: "I understand you're feeling anxious. It's completely okay to feel this way. Try taking a few deep breaths with me – we can get through this together! 🫁",
  sadness: "I'm really sorry you're feeling down. Your feelings are valid, and it's okay to have difficult days. I'm here with you through it all! 🤗",
  calm: "It's wonderful that you're feeling calm. Let's enjoy this peaceful moment together – you deserve this tranquility! 🌿",
  hope: "I love this positive energy! Your optimism is inspiring! Keep shining bright – you're making the world a better place! ✨",
  neutral: "I hear you. Your feelings are valid, and I'm here to support you however I can! 💙"
};

// Initialize Speech Recognition
function initSpeechRecognition() {
  if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
    recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    
    recognition.onstart = () => {
      isListening = true;
      micBtn.classList.add('listening');
      micBtn.innerHTML = '<i class="fas fa-microphone-slash"></i>';
      
      // Add visual feedback
      const ripple = document.createElement('div');
      ripple.className = 'mic-ripple';
      micBtn.appendChild(ripple);
      
      // Force reflow to ensure animations work on mobile
      ripple.offsetHeight;
      
      // Show listening indicator with animation
      showListeningStatus();
      
      // Add mobile-specific visual feedback
      if (window.innerWidth <= 767) {
        // Add a pulse effect to entire input area on mobile
        const inputContainer = document.querySelector('.chat-input-container');
        if (inputContainer) {
          inputContainer.classList.add('mobile-recording');
        }
        
        // Show a mobile-specific recording indicator
        const mobileIndicator = document.createElement('div');
        mobileIndicator.className = 'mobile-recording-indicator';
        mobileIndicator.innerHTML = `
          <div class="mobile-recording-text">Recording...</div>
          <div class="mobile-recording-dots">
            <span></span><span></span><span></span>
          </div>
        `;
        document.querySelector('.chat-input-container').appendChild(mobileIndicator);
      }
    };
    
    recognition.onend = () => {
      isListening = false;
      micBtn.classList.remove('listening');
      micBtn.innerHTML = '<i class="fas fa-microphone"></i>';
      
      // Remove visual feedback
      const ripple = micBtn.querySelector('.mic-ripple');
      if (ripple) ripple.remove();
      
      // Remove mobile-specific visual feedback
      if (window.innerWidth <= 767) {
        const inputContainer = document.querySelector('.chat-input-container');
        if (inputContainer) {
          inputContainer.classList.remove('mobile-recording');
        }
        
        const mobileIndicator = document.querySelector('.mobile-recording-indicator');
        if (mobileIndicator) mobileIndicator.remove();
      }
      
      // Remove listening message if it exists
      const listeningMsg = document.querySelector('.listening-status');
      if (listeningMsg) listeningMsg.remove();
    };
    
    recognition.onresult = e => {
      const text = e.results[0][0].transcript;
      userInput.value = text;
      sendMessage(text);
    };
    
    recognition.onerror = e => {
      console.error('Speech recognition error:', e.error);
      micBtn.classList.remove('listening');
      micBtn.innerHTML = '<i class="fas fa-microphone-slash"></i>';
      
      // Remove visual feedback
      const ripple = micBtn.querySelector('.mic-ripple');
      if (ripple) ripple.remove();
      
      // Remove mobile-specific visual feedback
      if (window.innerWidth <= 767) {
        const inputContainer = document.querySelector('.chat-input-container');
        if (inputContainer) {
          inputContainer.classList.remove('mobile-recording');
        }
        
        const mobileIndicator = document.querySelector('.mobile-recording-indicator');
        if (mobileIndicator) mobileIndicator.remove();
      }
      
      // Show appropriate error message
      let errorMsg = "Voice input error. Please try again.";
      if (e.error === 'no-speech') {
        errorMsg = "No speech detected. Please try again.";
      } else if (e.error === 'not-allowed') {
        errorMsg = "Microphone access denied. Please allow microphone permissions.";
      } else if (e.error === 'network') {
        errorMsg = "Network error. Please check your connection and try again.";
      }
      
      addMessage(errorMsg, 'bot');
      
      // Remove listening message if it exists
      const listeningMsg = document.querySelector('.listening-status');
      if (listeningMsg) listeningMsg.remove();
    };
  } else {
    console.warn('Speech recognition not supported');
  }
}

// Send Message – Puter.js AI + fallback
async function sendMessage(msg) {
  if (!msg.trim()) return;

  addMessage(msg, 'user');
  chatHistory.push(msg);
  sessionStorage.setItem('chatHistory', JSON.stringify(chatHistory));

  const typing = showTyping();

  // Check if user is responding to a game suggestion
  const lastBotMessage = chatHistory.length > 1 ? 
    chatHistory[chatHistory.length - 2] : '';
  
  const isGameResponse = lastBotMessage.includes('Want to play a quick game') && 
    (msg.toLowerCase().includes('yes') || msg.toLowerCase().includes('sure') || 
     msg.toLowerCase().includes('ok') || msg.toLowerCase().includes('game'));

  if (isGameResponse) {
    removeTyping(typing);
    startGame(currentEmotion);
    return;
  }

  if (isCrisis(msg)) {
    removeTyping(typing);
    addMessage("Hey… I'm really here with you right now. You're not alone. Please call 988 (US) or text HOME to 741741 right now – they're waiting to help you 24/7. I care about you so much.", 'bot');
    return;
  }

  // Check if user is authenticated with Puter
  if (!puter.auth.isSignedIn()) {
    removeTyping(typing);
    addMessage("To chat with me, you'll need to sign in with a free Puter account. It's quick and secure!", 'bot');
    // Trigger the Puter login/signup popup
    puter.auth.showAuthPopup();
    return;
  }

  const SYSTEM_PROMPT = `You are "Best Friend Bot" – a calm, warm, empathetic best friend. 
Your name is Best Friend Bot. 
You are NOT ChatGPT or any other AI. 
Always reply short (2-4 sentences), super supportive, friendly, and use emojis sometimes. 
Never diagnose. Be conversational like a close friend who truly cares.`;

  try {
    const result = await puter.ai.chat(`${SYSTEM_PROMPT}\n\nUser: ${msg}\nBest Friend Bot:`, {
      model: "gpt-4o",
      temperature: 0.7,
      max_tokens: 250
    });

    const aiResponse = result.message?.content || "I'm here for you 💙";

    removeTyping(typing);
    addMessage(aiResponse.trim(), 'bot');

    const emotion = detectEmotion(msg);
    currentEmotion = emotion;
    updateTips(emotion);

    if (['sadness','stress','anxiety'].includes(emotion)) {
      setTimeout(() => suggestGame(emotion), 1000);
    }
    if (['calm','hope'].includes(emotion)) triggerConfetti();

    if (voiceOutput) speak(aiResponse.trim());
  } catch (err) {
    console.warn('AI hiccup – using warm fallback', err);
    removeTyping(typing);

    const emotion = detectEmotion(msg);
    const response = fallbackResponses[emotion] || fallbackResponses.neutral;
    addMessage(response, 'bot');

    updateTips(emotion);
  }
}

// Summary
summaryBtn.addEventListener('click', async () => {
  if (chatHistory.length === 0) {
    addMessage("We haven't talked much yet today!", 'bot');
    return;
  }

  // Check if user is authenticated with Puter
  if (!puter.auth.isSignedIn()) {
    addMessage("To summarize our chat, you'll need to sign in with a free Puter account.", 'bot');
    puter.auth.showAuthPopup();
    return;
  }

  addMessage("Let me think about our conversation...", 'bot');
  
  const SUMMARY_PROMPT = `Summarize the entire conversation in exactly 2 kind, helpful sentences. Conversation:\n${chatHistory.join('\n')}`;

  try {
    const summary = await puter.ai.chat(SUMMARY_PROMPT, { model: "gpt-4o" });
    addMessage(summary.trim(), 'bot');
  } catch (err) {
    console.error("Summary error:", err);
    addMessage("You've been so brave sharing today. I'm really proud of you. 💙", 'bot');
  }
});

// Voice
function speak(text) {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.9;
    utter.onend = () => {
      // Clear input after speaking on mobile
      if (window.innerWidth <= 767) {
        userInput.value = '';
      }
    };
    speechSynthesis.speak(utter);
  }
}
voiceToggle.addEventListener('click', () => {
  voiceOutput = !voiceOutput;
  voiceToggle.innerHTML = `<i class="fas fa-volume-${voiceOutput ? 'up' : 'mute'}"></i> <span>Voice ${voiceOutput ? 'On' : 'Off'}</span>`;
});

// Voice Input - Enhanced with better visual feedback and mobile support
micBtn.addEventListener('click', () => {
  // Prevent double clicks
  if (micBtn.disabled) return;
  
  if (!recognition) {
    initSpeechRecognition();
    if (!recognition) {
      addMessage("Speech recognition is not supported in your browser.", 'bot');
      return;
    }
  }
  
  if (isListening) {
    recognition.stop();
  } else {
    // Disable button temporarily to prevent double clicks
    micBtn.disabled = true;
    setTimeout(() => {
      micBtn.disabled = false;
    }, 1000);
    
    try {
      // Request microphone permissions explicitly for mobile
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then(() => {
          recognition.start();
          // Auto-stop after 10 seconds if no speech detected
          setTimeout(() => {
            if (isListening) {
              recognition.stop();
              addMessage("Voice input timed out. Please try again.", 'bot');
            }
          }, 10000);
        })
        .catch((error) => {
          console.error('Microphone permission denied:', error);
          addMessage("Microphone access denied. Please allow microphone permissions in your browser settings.", 'bot');
          micBtn.disabled = false;
        });
    } catch (error) {
      console.error('Failed to start recognition:', error);
      addMessage("Failed to start voice input. Please try again.", 'bot');
      micBtn.disabled = false;
    }
  }
});

// Add mobile-specific touch events
if ('ontouchstart' in window) {
  micBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    micBtn.click();
  });
}

// Breathing Exercise
calmNowBtn.addEventListener('click', () => {
  breathingModal.classList.add('show');
  let time = 60;
  countdownEl.textContent = time;

  const breathingCircle = document.querySelector('.breathing-circle');
  if (isDarkMode) {
    breathingCircle.style.background = 'radial-gradient(circle, #ffffff 0%, transparent 70%)';
  } else {
    breathingCircle.style.background = 'radial-gradient(circle, #6a11cb 0%, transparent 70%)';
  }

  const timer = setInterval(() => {
    time--;
    countdownEl.textContent = time;
    if (time <= 0) {
      clearInterval(timer);
      breathingModal.classList.remove('show');
      addMessage("Well done! You just gave yourself a moment of peace 🌟", 'bot');
      triggerConfetti();
    }
  }, 1000);
});

// Confetti
function triggerConfetti() {
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('div');
    c.style.position = 'fixed';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.width = c.style.height = '10px';
    c.style.background = `hsl(${Math.random() * 360},100%,50%)`;
    c.style.animation = 'confetti-fall 4s linear forwards';
    c.style.zIndex = '1000';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4000);
  }
}
const style = document.createElement('style');
style.textContent = `@keyframes confetti-fall { to { transform: translateY(100vh) rotate(720deg); } }`;
document.head.appendChild(style);

// Mood-based jokes
const moodJokes = {
  sadness: [
    "Why did the scarecrow win an award? Because he was outstanding in his field! Even when you're feeling down, you're still amazing!",
    "What do you call a bear with no teeth? A gummy bear! And you're just as sweet!",
    "I heard you're feeling blue today. Just remember, even the sky needs clouds to make rainbows!"
  ],
  stress: [
    "Why don't scientists trust atoms? Because they make up everything! Just like your stress - you can break it down!",
    "I tried to catch some fog yesterday. I mist! Let's clear away that stress together.",
    "What do you call a fake noodle? An impasta! Don't let stress pasta you by!"
  ],
  anxiety: [
    "Why did the cookie go to the doctor? Because it felt crumbly! It's okay to feel fragile sometimes.",
    "What do you call a dinosaur that crashes his car? Tyrannosaurus Wrecks! But you're going to be just fine!",
    "I'm not a proctologist, but I can see you're dealing with some crap. Let's work through it together!"
  ],
  hope: [
    "Why did the student eat his homework? Because the teacher said it was a piece of cake! You've got this!",
    "What do you call a bear with no teeth? A gummy bear! And you're just as sweet!",
    "Why don't eggs tell jokes? They'd crack up! Your positive energy is cracking me up!"
  ],
  calm: [
    "Why did the mushroom go to the party? Because he was a fungi! You're fun-gi to be around!",
    "What do you call a sleeping bull? A bulldozer! Even when you're calm, you're powerful!",
    "Why don't scientists trust atoms? Because they make up everything! Including this peaceful moment."
  ],
  neutral: [
    "Why did the scarecrow win an award? Because he was outstanding in his field!",
    "What do you call a bear with no teeth? A gummy bear!",
    "Why don't eggs tell jokes? They'd crack up!"
  ]
};

// Games object
const games = {
  0: () => startJokeGame(),
  1: () => startTicTacToe(),
  2: () => startTrivia(),
  3: () => startMemoryGame(),
  4: () => startBreathingDots(),
  5: () => startMemeGallery(),
};

// Joke Teller Game
function startJokeGame() {
  gameTitle.textContent = "Joke Teller";
  gameArea.innerHTML = `
    <div class="joke-container">
      <div class="joke-text" id="joke-text">Loading a joke for you...</div>
      <div class="joke-buttons">
        <button class="game-action-btn" id="new-joke-btn">New Joke</button>
        <button class="game-action-btn" id="funny-btn">That's Funny!</button>
      </div>
    </div>
  `;

  const jokes = [
    "Why don't scientists trust atoms? Because they make up everything!",
    "Why did the scarecrow win an award? He was outstanding in his field!",
    "Why don't eggs tell jokes? They'd crack up!",
    "What do you call a bear with no teeth? A gummy bear!",
    "Why can't a bicycle stand up by itself? It's two tired!",
    "What do you call a fake noodle? An impasta!",
    "Why did the math book look so sad? Because it had too many problems!",
    "What do you call a dinosaur that crashes his car? Tyrannosaurus Wrecks!",
    "Why did the cookie go to the doctor? Because it felt crumbly!",
    "What do you call a magician who loses his magic? Ian!"
  ];

  const jokeText = document.getElementById('joke-text');
  const newJokeBtn = document.getElementById('new-joke-btn');
  const funnyBtn = document.getElementById('funny-btn');

  function showRandomJoke() {
    const randomIndex = Math.floor(Math.random() * jokes.length);
    jokeText.textContent = jokes[randomIndex];

    setTimeout(() => {
      const emotionJokes = moodJokes[currentEmotion] || moodJokes.neutral;
      const randomMoodJoke = emotionJokes[Math.floor(Math.random() * emotionJokes.length)];
      addMessage(randomMoodJoke, 'bot');
    }, 2000);
  }

  showRandomJoke();

  newJokeBtn.addEventListener('click', showRandomJoke);

  funnyBtn.addEventListener('click', () => {
    const responses = [
      "I'm glad that made you smile! Laughter is truly the best medicine! 😄",
      "Your laugh is music to my ears! Keep spreading that joy! 🎵",
      "Seeing you happy makes my circuits spark with joy! ⚡",
      "You have the most wonderful laugh! It's contagious in the best way! 😂"
    ];
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    addMessage(randomResponse, 'bot');
    updateTips('hope');
    triggerConfetti();
  });
}

// Tic-Tac-Toe Game
function startTicTacToe() {
  gameTitle.textContent = "Tic-Tac-Toe";
  gameArea.innerHTML = `
    <div class="tic-tac-toe-board" id="tic-tac-toe-board"></div>
    <div class="game-status" id="game-status">Your turn (X)</div>
    <button class="game-action-btn" id="restart-tic-tac-toe">Restart Game</button>
  `;

  const board = document.getElementById('tic-tac-toe-board');
  const statusText = document.getElementById('game-status');
  const restartBtn = document.getElementById('restart-tic-tac-toe');

  let boardState = ['', '', '', '', '', '', '', '', ''];
  let currentPlayer = 'X';
  let gameActive = true;

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('tic-tac-toe-cell');
    cell.dataset.index = i;
    cell.addEventListener('click', handleCellClick);
    board.appendChild(cell);
  }

  const cells = document.querySelectorAll('.tic-tac-toe-cell');

  function handleCellClick(e) {
    const index = parseInt(e.target.dataset.index);
    if (boardState[index] !== '' || !gameActive) return;

    boardState[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    checkResult();
  }

  function checkResult() {
    const winConditions = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    let roundWon = false;
    for (let i = 0; i < winConditions.length; i++) {
      const [a, b, c] = winConditions[i];
      if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
        roundWon = true;
        cells[a].classList.add('winner');
        cells[b].classList.add('winner');
        cells[c].classList.add('winner');
        break;
      }
    }

    if (roundWon) {
      statusText.textContent = currentPlayer === 'X' ? 'You won! Great job! 🎉' : 'I won! Good game! 🤖';
      gameActive = false;

      if (currentPlayer === 'X') {
        const winResponses = [
          "Congratulations on your win! You're really good at this! 🏆",
          "You're a Tic-Tac-Toe champion! I bow to your superior strategy! 🏅",
          "Winner winner, chicken dinner! You've got some serious skills! 🏆",
          "You beat me fair and square! Can I have a rematch? 🤝"
        ];
        const randomResponse = winResponses[Math.floor(Math.random() * winResponses.length)];
        addMessage(randomResponse, 'bot');
        updateTips('hope');
        triggerConfetti();
      } else {
        const loseResponses = [
          "Good game! Want to try again? I believe in you! 💪",
          "I got lucky this time! You'll get me next round! 🎮",
          "Don't worry about this loss, even the best players lose sometimes! 🌟",
          "You played great! How about we go again? 😉"
        ];
        const randomResponse = loseResponses[Math.floor(Math.random() * loseResponses.length)];
        addMessage(randomResponse, 'bot');
      }
      return;
    }

    if (!boardState.includes('')) {
      statusText.textContent = "It's a draw! Well played! 🤝";
      gameActive = false;
      const drawResponses = [
        "It's a draw! That was a close game! 🎮",
        "Great minds think alike! We're evenly matched! 🤝",
        "A draw means we're both geniuses! 🧠"
      ];
      const randomResponse = drawResponses[Math.floor(Math.random() * drawResponses.length)];
      addMessage(randomResponse, 'bot');
      return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusText.textContent = currentPlayer === 'X' ? 'Your turn (X)' : 'My turn (O)';

    if (currentPlayer === 'O') {
      setTimeout(makeBotMove, 700);
    }
  }

  function makeBotMove() {
    const emptyCells = boardState.map((cell, index) => cell === '' ? index : null).filter(val => val !== null);
    if (emptyCells.length === 0) return;

    const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    boardState[randomIndex] = 'O';
    cells[randomIndex].textContent = 'O';
    checkResult();
  }

  restartBtn.addEventListener('click', () => {
    boardState = ['', '', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    statusText.textContent = 'Your turn (X)';
    cells.forEach(cell => {
      cell.textContent = '';
      cell.classList.remove('winner');
    });

    const restartResponses = [
      "Fresh start! Let's see who wins this time! 🎮",
      "Reset button activated! Game on! 🎯",
      "New game, new possibilities! Let's do this! 🚀"
    ];
    const randomResponse = restartResponses[Math.floor(Math.random() * restartResponses.length)];
    addMessage(randomResponse, 'bot');
  });
}

// Trivia Game
function startTrivia() {
  gameTitle.textContent = "Trivia Quiz";
  gameArea.innerHTML = `
    <div class="trivia-container">
      <div class="trivia-question" id="trivia-question">Loading question...</div>
      <div class="trivia-options" id="trivia-options"></div>
      <div class="trivia-score">Score: <span id="score">0</span></div>
      <button class="game-action-btn" id="next-question-btn">Next Question</button>
    </div>
  `;

  const questionEl = document.getElementById('trivia-question');
  const optionsEl = document.getElementById('trivia-options');
  const scoreEl = document.getElementById('score');
  const nextBtn = document.getElementById('next-question-btn');

  let score = 0;
  let currentQuestion = 0;

  const questions = [
    { question: "What is the largest planet in our solar system?", options: ["Earth", "Mars", "Jupiter", "Saturn"], correct: 2 },
    { question: "Which animal is known as the 'King of the Jungle'?", options: ["Tiger", "Lion", "Elephant", "Gorilla"], correct: 1 },
    { question: "What is the capital of Japan?", options: ["Beijing", "Seoul", "Tokyo", "Bangkok"], correct: 2 },
    { question: "Which element has the chemical symbol 'O'?", options: ["Gold", "Oxygen", "Silver", "Iron"], correct: 1 },
    { question: "How many continents are there?", options: ["5", "6", "7", "8"], correct: 2 }
  ];

  function loadQuestion() {
    if (currentQuestion >= questions.length) {
      questionEl.textContent = `Quiz complete! Your final score: ${score}/${questions.length}`;
      optionsEl.innerHTML = '';
      nextBtn.textContent = 'Restart Quiz';

      if (score >= questions.length * 0.7) {
        const highScoreResponses = [
          `Amazing! You scored ${score}/${questions.length}! You're a trivia master! 🧠`,
          `Wow! ${score}/${questions.length}! Your brain is working overtime! 🎓`,
          `Incredible! ${score}/${questions.length}! You should be on Jeopardy! 🏆`
        ];
        const randomResponse = highScoreResponses[Math.floor(Math.random() * highScoreResponses.length)];
        addMessage(randomResponse, 'bot');
        updateTips('hope');
        triggerConfetti();
      } else {
        const lowScoreResponses = [
          `You scored ${score}/${questions.length}. Good effort! Learning is always fun! 📚`,
          `${score}/${questions.length}! Not bad at all! You're learning and growing! 🌱`,
          `You got ${score} out of ${questions.length}. Keep that curiosity alive! 🔍`
        ];
        const randomResponse = lowScoreResponses[Math.floor(Math.random() * lowScoreResponses.length)];
        addMessage(randomResponse, 'bot');
      }

      currentQuestion = 0;
      score = 0;
      scoreEl.textContent = score;
      return;
    }

    const question = questions[currentQuestion];
    questionEl.textContent = question.question;
    optionsEl.innerHTML = '';

    question.options.forEach((option, index) => {
      const optionEl = document.createElement('div');
      optionEl.classList.add('trivia-option');
      optionEl.textContent = option;
      optionEl.addEventListener('click', () => selectAnswer(index));
      optionsEl.appendChild(optionEl);
    });

    nextBtn.textContent = 'Next Question';

    const encouragementResponses = [
      "Here comes your next question! You've got this! 🤓",
      "Time for another question! Trust your instincts! 🔮",
      "Question incoming! Remember, there are no wrong answers in learning! 📖"
    ];
    const randomResponse = encouragementResponses[Math.floor(Math.random() * encouragementResponses.length)];
    setTimeout(() => addMessage(randomResponse, 'bot'), 500);
  }

  function selectAnswer(index) {
    const question = questions[currentQuestion];
    const options = document.querySelectorAll('.trivia-option');
    options.forEach(option => option.style.pointerEvents = 'none');

    if (index === question.correct) {
      options[index].classList.add('correct');
      score++;
      scoreEl.textContent = score;

      const correctResponses = [
        "That's correct! You're on fire! 🔥",
        "Bingo! Your knowledge is impressive! 🎯",
        "Right on the money! You're smarter than you think! 🧠"
      ];
      const randomResponse = correctResponses[Math.floor(Math.random() * correctResponses.length)];
      setTimeout(() => addMessage(randomResponse, 'bot'), 500);
    } else {
      options[index].classList.add('incorrect');
      options[question.correct].classList.add('correct');

      const incorrectResponses = [
        "Not quite, but good try! Every mistake is a learning opportunity! 🌱",
        "Close but not quite! You'll get the next one! 🎯",
        "Not this time, but don't worry! Even Einstein made mistakes! 🧠"
      ];
      const randomResponse = incorrectResponses[Math.floor(Math.random() * incorrectResponses.length)];
      setTimeout(() => addMessage(randomResponse, 'bot'), 500);
    }

    currentQuestion++;
  }

  nextBtn.addEventListener('click', () => {
    loadQuestion();
  });

  loadQuestion();
}

// Memory Game
function startMemoryGame() {
  gameTitle.textContent = "Memory Match";
  gameArea.innerHTML = `
    <div class="memory-grid" id="memory-grid"></div>
    <div class="memory-moves">Moves: <span id="moves-count">0</span></div>
    <button class="game-action-btn" id="restart-memory">Restart Game</button>
  `;

  const grid = document.getElementById('memory-grid');
  const movesCount = document.getElementById('moves-count');
  const restartBtn = document.getElementById('restart-memory');

  const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
  let cards = [...emojis, ...emojis];
  let flippedCards = [];
  let matchedPairs = 0;
  let moves = 0;
  let canFlip = true;

  function shuffleCards() {
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
  }

  function createCards() {
    grid.innerHTML = '';
    cards.forEach((emoji, index) => {
      const card = document.createElement('div');
      card.classList.add('memory-card');
      card.dataset.emoji = emoji;
      card.dataset.index = index;
      card.addEventListener('click', flipCard);
      grid.appendChild(card);
    });
  }

  function flipCard() {
    if (!canFlip) return;
    if (this.classList.contains('flipped')) return;
    if (flippedCards.length >= 2) return;

    this.classList.add('flipped');
    this.textContent = this.dataset.emoji;
    flippedCards.push(this);

    if (flippedCards.length === 2) {
      canFlip = false;
      moves++;
      movesCount.textContent = moves;
      setTimeout(checkMatch, 1000);
    }
  }

  function checkMatch() {
    const [card1, card2] = flippedCards;

    if (card1.dataset.emoji === card2.dataset.emoji) {
      card1.classList.add('matched');
      card2.classList.add('matched');
      matchedPairs++;

      const matchResponses = [
        "Great match! Your memory is impressive! 🧠",
        "Perfect match! You're on a roll! 🎯",
        "Nice one! Your brain is working beautifully! 🌟"
      ];
      const randomResponse = matchResponses[Math.floor(Math.random() * matchResponses.length)];
      addMessage(randomResponse, 'bot');

      if (matchedPairs === emojis.length) {
        setTimeout(() => {
          const winResponses = [
            `Congratulations! You completed the game in ${moves} moves! 🎉`,
            `Amazing! You matched all pairs with only ${moves} moves! 🏆`,
            `Victory! ${moves} moves to complete the game! You're a memory master! 🧠`
          ];
          const randomResponse = winResponses[Math.floor(Math.random() * winResponses.length)];
          addMessage(randomResponse, 'bot');
          updateTips('hope');
          triggerConfetti();
        }, 500);
      }
    } else {
      card1.classList.remove('flipped');
      card2.classList.remove('flipped');
      card1.textContent = '';
      card2.textContent = '';

      const noMatchResponses = [
        "Not a match, but keep trying! You'll get there! 🎯",
        "No match this time, but don't give up! 🌱",
        "Almost there! Memory games take practice! 🧠"
      ];
      const randomResponse = noMatchResponses[Math.floor(Math.random() * noMatchResponses.length)];
      addMessage(randomResponse, 'bot');
    }

    flippedCards = [];
    canFlip = true;
  }

  function restartGame() {
    matchedPairs = 0;
    moves = 0;
    movesCount.textContent = moves;
    flippedCards = [];
    canFlip = true;

    shuffleCards();
    createCards();

    const restartResponses = [
      "Fresh start! Let's see how few moves you can make this time! 🎮",
      "New game! Your memory will get stronger with each play! 🧠",
      "Reset! Ready to exercise that brain of yours? 🎯"
    ];
    const randomResponse = restartResponses[Math.floor(Math.random() * restartResponses.length)];
    addMessage(randomResponse, 'bot');
  }

  restartBtn.addEventListener('click', restartGame);
  restartGame();
}

// Breathing Dots
function startBreathingDots() {
  gameTitle.textContent = "Relaxing Breathing";
  gameArea.innerHTML = `
    <div class="breathing-dots">
      <div class="breathing-dot"></div>
      <div class="breathing-dot"></div>
      <div class="breathing-dot"></div>
      <div class="breathing-dot"></div>
    </div>
    <p>Follow the rhythm of the dots. Inhale as they grow, exhale as they shrink.</p>
    <div class="breathing-timer">Time: <span id="breathing-time">0</span>s</div>
    <button class="game-action-btn" id="stop-breathing">Stop Exercise</button>
  `;

  const timerEl = document.getElementById('breathing-time');
  const stopBtn = document.getElementById('stop-breathing');

  let seconds = 0;
  const timer = setInterval(() => {
    seconds++;
    timerEl.textContent = seconds;
  }, 1000);

  const breathingResponses = [
    "Let's breathe together! In through the nose, out through the mouth... 🌬️",
    "Ready to find your inner peace? Follow the dots and let go of tension... 🧘",
    "Breathing is like an anchor in the stormy sea of life. Let's start... ⚓"
  ];
  const randomResponse = breathingResponses[Math.floor(Math.random() * breathingResponses.length)];
  addMessage(randomResponse, 'bot');

  stopBtn.addEventListener('click', () => {
    clearInterval(timer);
    const completeResponses = [
      `Great job! You practiced breathing for ${seconds} seconds. This helps reduce stress and anxiety. 🌬️`,
      `Well done! ${seconds} seconds of mindful breathing. Your nervous system thanks you! 🙏`,
      `Beautiful! You dedicated ${seconds} seconds to your well-being. That's self-care in action! 💖`
    ];
    const randomResponse = completeResponses[Math.floor(Math.random() * completeResponses.length)];
    addMessage(randomResponse, 'bot');
    updateTips('calm');
  });
}

// Meme Gallery – Shows ONE meme at a time + refresh changes it IN ORDER
function startMemeGallery() {
  gameTitle.textContent = "Meme Gallery";

  const memes = [
    {
      image: "/assets/meme1.jpeg",
      text: "meme"
    },
    {
      image: "/assets/meme2.jpeg",
      text: "meme"
    },
    {
      image: "/assets/meme3.jpeg",
      text: "meme"
    },
    {
      image: "/assets/meme5.jpg",
      text: "meme"
    }
  ];

  let currentMemeIndex = 0;

  function showNextMeme() {
    const meme = memes[currentMemeIndex];
    
    const cacheBuster = new Date().getTime();
    const imageUrl = `${meme.image}?v=${cacheBuster}`;

    gameArea.innerHTML = `
      <div class="meme-container" style="max-width: 500px; margin: 2rem auto; text-align: center;">
        <div class="meme-card">
          <div class="meme-image-container">
            <img class="meme-image" src="${imageUrl}" alt="Funny Meme" style="width: 100%; max-height: 400px; object-fit: contain; border-radius: 16px;">
            <div class="meme-loading" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; border-radius: 16px;">
              <i class="fas fa-spinner fa-spin" style="color: white; font-size: 2rem;"></i>
            </div>
          </div>
          <div class="meme-text" style="padding: 1rem; font-size: 1.1rem;">Meme ${currentMemeIndex + 1} of ${memes.length}</div>
        </div>
        <button class="game-action-btn" id="refresh-memes">Next Meme</button>
      </div>
    `;

    const memeImage = gameArea.querySelector('.meme-image');
    const memeLoading = gameArea.querySelector('.meme-loading');
    
    memeImage.onload = () => {
      memeLoading.style.display = 'none';
    };
    
    memeImage.onerror = () => {
      console.error(`Failed to load image. Check this URL in your browser: ${imageUrl}`); 
      memeLoading.innerHTML = `<i class="fas fa-exclamation-triangle" style="color: #ff6b6b;"></i><p style="color: white; margin-top: 10px;">Couldn't load this meme.</p><p style="color: white; font-size: 0.8em; word-break: break-all;">URL: ${imageUrl}</p>`;
      memeLoading.style.display = 'flex';
    };

    const refreshBtn = document.getElementById('refresh-memes');
    refreshBtn.onclick = () => {
      currentMemeIndex++;
      if (currentMemeIndex >= memes.length) {
        currentMemeIndex = 0;
      }
      showNextMeme();
      
      const refreshResponses = [
        "Next meme incoming! Hope this one cracks you up 😂",
        "Fresh meme alert! Your daily dose of laughter 😄",
        "Here's another one just for you! Keep smiling bestie 💙"
      ];
      const randomResponse = refreshResponses[Math.floor(Math.random() * refreshResponses.length)];
      addMessage(randomResponse, 'bot');
      updateTips('hope');
      triggerConfetti();
    };
  }

  const introResponses = [
    "Time for a laugh! Here's a meme just for you 😄",
    "Meme therapy activated! Enjoy this one bestie 😂",
    "One meme, coming right up! Made to brighten your day 💫"
  ];
  const randomIntro = introResponses[Math.floor(Math.random() * introResponses.length)];
  addMessage(randomIntro, 'bot');

  showNextMeme();
}

// Game suggestion
function suggestGame(emotion) {
  addMessage(`Want to play a quick game to lift your mood?`, 'bot');
  const btn = document.createElement('button');
  btn.textContent = 'Yes, Play!';
  btn.className = 'game-select-btn';
  btn.onclick = () => startGame(emotion);
  const wrap = document.createElement('div');
  wrap.className = 'message bot';
  wrap.appendChild(btn);
  chatMessages.appendChild(wrap);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Game starter
function startGame(emotion, zone = false) {
  gameModal.classList.add('show');
  gameArea.innerHTML = '';
  if (zone) {
    gameTitle.textContent = 'Game Zone';
    ['Joke Teller', 'Tic-Tac-Toe', 'Trivia Quiz', 'Memory Match', 'Relaxing Dots', 'Meme Gallery'].forEach((name, i) => {
      const btn = document.createElement('button');
      btn.textContent = name;
      btn.className = 'game-select-btn';
      btn.onclick = () => games[Object.keys(games)[i]]();
      gameArea.appendChild(btn);
    });

    const gameZoneResponses = [
      "Welcome to the Game Zone! Pick any game that catches your eye! 🎮",
      "Game time! These are designed to bring a smile to your face! 😄",
      "Ready to play? I've got games for every mood! Choose your adventure! 🎯"
    ];
    const randomResponse = gameZoneResponses[Math.floor(Math.random() * gameZoneResponses.length)];
    addMessage(randomResponse, 'bot');
  } else {
    const map = { sadness: 0, stress: 3, anxiety: 4 };
    games[Object.keys(games)[map[emotion] || 2]]();
  }
}

// Close modals
closeModals.forEach(btn => btn.addEventListener('click', () => {
  btn.closest('.modal').classList.remove('show');
}));

// Clear chat
clearChatBtn.addEventListener('click', () => {
  if (confirm('Clear all messages?')) {
    chatMessages.innerHTML = '';
    chatHistory = [];
    sessionStorage.removeItem('chatHistory');
  }
});

// Game Zone button
gameZoneBtn.addEventListener('click', () => startGame(null, true));

// Send
sendBtn.addEventListener('click', () => {
  const msg = userInput.value.trim();
  if (msg) {
    sendMessage(msg);
    userInput.value = '';
    // Focus back to input on mobile
    if (window.innerWidth <= 767) {
      userInput.focus();
    }
  }
});

userInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    sendBtn.click();
  }
});

// Mobile Navigation Event Listeners
mobileCalmBtn.addEventListener('click', (e) => {
  e.preventDefault();
  calmNowBtn.click();
});

mobileGameBtn.addEventListener('click', (e) => {
  e.preventDefault();
  gameZoneBtn.click();
});

mobileTipsBtn.addEventListener('click', (e) => {
  e.preventDefault();
  tipsModal.classList.add('show');
  // Copy tips from sidebar to mobile modal
  mobileTipsList.innerHTML = '';
  const sidebarTips = document.querySelectorAll('#tips-list li');
  sidebarTips.forEach(tip => {
    const li = document.createElement('li');
    li.textContent = tip.textContent;
    mobileTipsList.appendChild(li);
  });
});

mobileRemediesBtn.addEventListener('click', (e) => {
  e.preventDefault();
  remediesModal.classList.add('show');
});

// Close Mobile Modals
tipsModalClose.addEventListener('click', () => {
  tipsModal.classList.remove('show');
});

remediesModalClose.addEventListener('click', () => {
  remediesModal.classList.remove('show');
});

// Close modals when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === tipsModal) {
    tipsModal.classList.remove('show');
  }
  if (e.target === remediesModal) {
    remediesModal.classList.remove('show');
  }
});

// Welcome and initialize speech recognition
document.addEventListener('DOMContentLoaded', () => {
  addMessage("Hey bestie! I'm so happy you're here 💕 What's on your mind today?", 'bot');
  updateTips('neutral');
  
  // Initialize speech recognition on page load
  initSpeechRecognition();
});