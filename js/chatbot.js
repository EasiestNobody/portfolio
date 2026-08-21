// ===== Chatbot Widget =====
(function() {
  const chatToggle = document.getElementById('chatToggle');
  const chatPanel = document.getElementById('chatPanel');
  const chatClose = document.getElementById('chatClose');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');
  const chatMessages = document.getElementById('chatMessages');
  const botGreetTime = document.getElementById('botGreetTime');

  // Set greeting time
  botGreetTime.textContent = formatTime(new Date());

  // Knowledge base for chatbot responses
  const knowledge = {
    greeting: [
      "Hi! Thanks for visiting my portfolio.",
      "Hello! I'm Clark. Happy to chat with you.",
      "Welcome to my portfolio. Feel free to ask me anything."
    ],
    about: "I'm Clark Derick Tablac, a Computer Science freshman at the University of the Cordilleras (UC) in Baguio City, Philippines. I graduated with High Honors and ranked Top 10 schoolwide from Baguio College of Technology (BCT) under the ICT–Programming strand in June 2026. I specialize in leadership, web development, and software engineering.",
    skills: "My tech stack includes HTML, CSS, Java, and C# at a management level. At entry level, I work with JavaScript, PHP, and SQL. I use tools like VS Code, GitHub, XAMPP, Figma, and Project Management. I\'m currently learning React, Node.js, API Integration, AI Integration, Responsive Web Design, and Python.",
    projects: "Here are some of my recent projects:\n\n- **Retro Social** \u2014 A social website combining features of Reddit, Facebook, and SpaceHey (PHP & MySQL).\n- **WellnessHub** \u2014 An AI-powered wellness assessment application.\n- **Interactive Birthday Tribute** \u2014 A personalized live video experience featuring an interactive UI.\n- **CPAR Digital Portfolio** \u2014 A premium digital portfolio with interactive journey elements.",
    contact: "You can reach me at clarkderick99@gmail.com. I\u2019m based in Baguio City and always open to collaboration and learning opportunities. My LinkedIn is at linkedin.com/in/clark-derick-tablac-96ba3a375.",
    education: "I am currently enrolled as a Computer Science freshman at the University of the Cordilleras (UC). Prior to college, I graduated on June 03, 2026 from Baguio College of Technology (BCT) under the ICT–Programming strand with High Honors, ranked Top 10 in the whole school, and was awarded Best in Work Immersion and TVL-Awardee.",
    goals: "My goals are to grow a strong career in IT and software development, improve my skills, contribute to impactful projects, and develop my leadership capabilities. I also aim to explore freelancing in Web Design & Development, IT Consulting, and Technical Writing.",
    experience: "I'm a Computer Science freshman at University of the Cordilleras (2026–Present). I completed my SHS ICT–Programming education at BCT, graduating with High Honors, Top 10 schoolwide, Best in Work Immersion, and TVL-Awardee honors. My projects include School Web Systems, WellnessHub (AI-powered), Retro Social, and other web applications. I also offer freelance services in Web Development, IT Consulting, and Technical Writing.",
    services: "I offer freelance services including: Web Design & Development, IT Consulting, Technical Writing, Ghostwriting, Copywriting, and UX Writing. Feel free to reach out at clarkderick99@gmail.com.",
    default: [
      "That's a great question. You can ask me about my skills, projects, education, or goals.",
      "I'm not sure I understand. Try asking about my tech stack, projects, background, or contact info.",
      "I don't have info on that yet. You can ask about my skills, experience, or projects."
    ]
  };

  // Toggle chat panel
  chatToggle.addEventListener('click', () => {
    if (chatPanel.hasAttribute('hidden')) {
      chatPanel.removeAttribute('hidden');
      chatInput.focus();
    } else {
      chatPanel.setAttribute('hidden', '');
    }
  });

  // Close button
  chatClose.addEventListener('click', () => {
    chatPanel.setAttribute('hidden', '');
  });

  // Send message
  function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Add user message
    addMessage(text, 'user');
    chatInput.value = '';

    // Generate bot response after delay
    setTimeout(() => {
      const response = generateResponse(text);
      addMessage(response, 'bot');
    }, 600 + Math.random() * 800);
  }

  chatSend.addEventListener('click', sendMessage);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  function addMessage(text, type) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${type}`;
    
    // Support markdown-like bold and line breaks
    let formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    formattedText = formattedText.replace(/\n/g, '<br>');
    msgDiv.innerHTML = formattedText;
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'chat-msg-time';
    timeDiv.textContent = formatTime(new Date());
    msgDiv.appendChild(timeDiv);

    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function generateResponse(input) {
    const lower = input.toLowerCase();

    // Greeting
    if (/^(hi|hello|hey|yo|sup|what'?s up|good (morning|afternoon|evening))/.test(lower)) {
      return randomPick(knowledge.greeting);
    }

    // About
    if (/about|who (are|r) (you|u)|yourself|background|introduce|bio/.test(lower)) {
      return knowledge.about;
    }

    // Leadership / Ranking / Awards
    if (/leader|rank|top 1|top 10|first|honor|award|achiev|medal|recognition|immersion|tvl|best in/.test(lower)) {
      return "I graduated with High Honors and Top 10 in the entire school at Baguio College of Technology (ICT Strand, June 2026), earning special awards including Best in Work Immersion and TVL-Awardee. I also hold awards in Best in Programming and Leadership Excellence, and I am currently studying Computer Science at the University of the Cordilleras.";
    }

    // School / Location
    if (/school|bct|uc|cordilleras|baguio|college|university|location|from|where|city/.test(lower)) {
      return knowledge.education;
    }

    // Skills / Tech Stack
    if (/skill|tech|stack|language|framework|tool|code|program|what (do|can) you (use|know)/.test(lower)) {
      return knowledge.skills;
    }

    // Projects
    if (/project|work|portfolio|build|made|create|app|website|system/.test(lower)) {
      return knowledge.projects;
    }

    // Education
    if (/school|edu|study|student|grade|course|class|strand|ict/.test(lower)) {
      return knowledge.education;
    }

    // Experience
    if (/experience|exp|history|timeline|journey/.test(lower)) {
      return knowledge.experience;
    }

    // Goals
    if (/goal|dream|future|plan|aspir|want|aim/.test(lower)) {
      return knowledge.goals;
    }

    // Contact / LinkedIn
    if (/contact|email|reach|message|talk|hire|connect|linkedin/.test(lower)) {
      return knowledge.contact;
    }

    // Services / Freelance
    if (/service|freelan|offer|upwork|consult|write|writing|design/.test(lower)) {
      return knowledge.services;
    }

    // Default
    return randomPick(knowledge.default);
  }

  function randomPick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // Escape key closes panel
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !chatPanel.hasAttribute('hidden')) {
      chatPanel.setAttribute('hidden', '');
    }
  });
})();
