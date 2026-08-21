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
    about: "I'm Clark Derick Tablac, a Grade 12 ICT\u2013Programming student at Baguio College of Technology (BCT) in Baguio City, Philippines. I specialize in leadership and earned 1st Honor in Grade 11 and the Best in Programming award at BCT. I have hands-on experience with C#, Java, JavaScript, HTML, CSS, and SQL, with a strong foundation in problem-solving and project management.",
    skills: "My tech stack includes HTML, CSS, Java, and C# at a management level. At entry level, I work with JavaScript, PHP, and SQL. I use tools like VS Code, GitHub, XAMPP, Figma, and Project Management. I\'m currently learning React, Node.js, API Integration, AI Integration, Responsive Web Design, and Python.",
    projects: "Here are some of my recent projects:\n\n- **School Web System** \u2014 A platform for managing student records built with PHP & MySQL.\n- **WellnessHub** \u2014 An AI-powered wellness assessment application.\n- **Portfolio Website** \u2014 This very website you're browsing.\n- **Calculator App** \u2014 A functional calculator that strengthened my programming foundations.",
    contact: "You can reach me at clarkderick99@gmail.com or clarkderick101@gmail.com. I\u2019m based in Baguio City and always open to collaboration and learning opportunities. My LinkedIn is at linkedin.com/in/clark-derick-tablac-96ba3a375.",
    education: "I\u2019m currently completing Grade 12 under the ICT\u2013Programming strand at Baguio College of Technology (BCT) in Baguio City, Philippines. I earned 1st Honor in Grade 11 and the Best in Programming award. I have maintained the Top 1 ranking since Grade 11.",
    goals: "My goals are to grow a strong career in IT and software development, improve my skills, contribute to impactful projects, and develop my leadership capabilities. I also aim to explore freelancing in Web Design & Development, IT Consulting, and Technical Writing on platforms like Upwork.",
    experience: "I'm currently in Grade 12 ICT\u2013Programming at BCT (2025). I earned 1st Honor in Grade 11 and the Best in Programming award \u2014 a streak of Top 1 I maintain through discipline and passion. My projects include a School Web System, WellnessHub (AI-powered), and a Calculator App. I also offer freelance services in Web Development, IT Consulting, and Technical Writing.",
    services: "I offer freelance services including: Web Design & Development, IT Consulting, Technical Writing, Ghostwriting, Copywriting, and UX Writing. Feel free to reach out at clarkderick99@gmail.com or clarkderick101@gmail.com.",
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
    if (/leader|rank|top 1|top one|first|honor|award|achiev|medal|recognition|best in/.test(lower)) {
      return "I earned 1st Honor in Grade 11 and the Best in Programming award at Baguio College of Technology. I have maintained the Top 1 ranking in ICT\u2013Programming since Grade 11 and specialize in leadership \u2014 one of my strongest non-technical skills.";
    }

    // School / Location
    if (/school|bct|baguio|college|location|from|where|city/.test(lower)) {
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
