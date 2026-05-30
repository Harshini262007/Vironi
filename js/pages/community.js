// ============================================================
// VIRONI — Community Page
// ============================================================

const chatRooms = [
  { name: 'General', icon: '💬', online: 142 },
  { name: 'Arena Talk', icon: '🚀', online: 87 },
  { name: 'Strategy Lab', icon: '🧠', online: 45 },
  { name: 'Bug Reports', icon: '🐛', online: 12 },
  { name: 'Off-Topic', icon: '🎭', online: 63 },
];

const threads = [
  { title: 'Best power-up combos in Antigravity Arena?', author: 'NeonViper', replies: 34, views: 892, hot: true },
  { title: 'Shadow Showdown III predictions thread', author: 'CryptoKing', replies: 28, views: 654, hot: true },
  { title: 'New player guide — tips I wish I knew', author: 'ZeroGrav', replies: 56, views: 2100, hot: false },
  { title: 'Gravity flip timing — when to use it?', author: 'PhantomAce', replies: 19, views: 445, hot: false },
  { title: 'Looking for squad — Mumbai region', author: 'GlitchQueen', replies: 8, views: 230, hot: false },
  { title: 'Feedback: obstacle spawn rates feel unfair', author: 'DarkMatter', replies: 42, views: 1320, hot: true },
];

const mockMessages = [
  { author: 'ShadowWolf', text: 'Anyone up for a quick match? Need to warm up before the tournament.', time: '5:42 PM' },
  { author: 'NeonViper', text: 'I\'m in! Let me finish this round first.', time: '5:43 PM' },
  { author: 'CryptoKing', text: 'The new gravity flip timing is insane. You HAVE to try it against moving hazards.', time: '5:44 PM' },
  { author: 'GlitchQueen', text: 'Has anyone beaten ShadowWolf\'s high score yet? That 98K is brutal 😤', time: '5:45 PM' },
  { author: 'ZeroGrav', text: 'Almost got there last night. 97,200. So close.', time: '5:46 PM' },
  { author: 'PhantomAce', text: 'Pro tip: shield + speed boost at the same time = god mode for 3 seconds', time: '5:47 PM' },
  { author: 'ShadowWolf', text: 'Shhh don\'t give away my secrets 🐺', time: '5:48 PM' },
];

const onlineMembers = [
  { name: 'ShadowWolf', rank: 'Don', status: 'In Match' },
  { name: 'NeonViper', rank: 'Don', status: 'Online' },
  { name: 'CryptoKing', rank: 'Capo', status: 'Online' },
  { name: 'GlitchQueen', rank: 'Soldier', status: 'In Lobby' },
  { name: 'ZeroGrav', rank: 'Soldier', status: 'Online' },
  { name: 'PhantomAce', rank: 'Capo', status: 'AFK' },
];

export function renderCommunity() {
  return `
    <section class="section container">
      <h2 class="section-title">🐺 The Hideout</h2>
      <p class="section-subtitle">Where the syndicate gathers. Chat, strategize, connect.</p>

      <!-- Chat Room -->
      <div class="chat-container" id="community-chat" style="margin-bottom:var(--space-xl);">
        <!-- Sidebar -->
        <div class="chat-sidebar">
          <div style="font-family:var(--font-heading); font-size:0.7rem; color:var(--text-dim); letter-spacing:0.15em; margin-bottom:var(--space-md);">CHANNELS</div>
          ${chatRooms.map((room, i) => `
            <div class="chat-room-item ${i === 0 ? 'active' : ''}" id="chat-room-${i}">
              <span class="room-dot"></span>
              <span>${room.icon} ${room.name}</span>
              <span style="margin-left:auto; font-size:0.7rem; color:var(--text-dim);">${room.online}</span>
            </div>
          `).join('')}

          <div style="font-family:var(--font-heading); font-size:0.7rem; color:var(--text-dim); letter-spacing:0.15em; margin:var(--space-lg) 0 var(--space-md);">ONLINE — ${onlineMembers.length}</div>
          ${onlineMembers.map(m => `
            <div style="display:flex; align-items:center; gap:var(--space-sm); padding:4px 0; font-size:0.8rem;">
              <span class="room-dot" style="background:${m.status === 'AFK' ? 'var(--neon-orange)' : m.status === 'In Match' ? 'var(--neon-pink)' : 'var(--neon-green)'};"></span>
              <span style="color:var(--text-secondary);">${m.name}</span>
            </div>
          `).join('')}
        </div>

        <!-- Main Chat -->
        <div class="chat-main">
          <div style="padding:var(--space-md); border-bottom:1px solid var(--border-dim); display:flex; align-items:center; gap:var(--space-sm);">
            <span style="font-size:1.2rem;">💬</span>
            <span style="font-family:var(--font-heading); font-size:0.85rem; letter-spacing:0.1em;">GENERAL</span>
            <span style="font-size:0.7rem; color:var(--text-dim); margin-left:auto;">142 online</span>
          </div>
          <div class="chat-messages" id="chat-messages">
            ${mockMessages.map(msg => `
              <div class="chat-message">
                <div class="msg-author">${msg.author}</div>
                <div class="msg-text">${msg.text}</div>
                <div class="msg-time">${msg.time}</div>
              </div>
            `).join('')}
          </div>
          <div class="chat-input-row">
            <input type="text" class="input-field" placeholder="Type a message..." id="chat-input" style="flex:1;" />
            <button class="btn btn-primary btn-sm" id="chat-send-btn">SEND</button>
          </div>
        </div>
      </div>

      <!-- Discussion Threads -->
      <h3 style="font-family:var(--font-heading); font-size:0.9rem; color:var(--neon-turquoise); letter-spacing:0.15em; margin-bottom:var(--space-lg);">📋 DISCUSSION BOARDS</h3>
      <div class="glass-panel" style="padding:var(--space-lg);">
        ${threads.map((thread, i) => `
          <div style="display:flex; align-items:center; gap:var(--space-md); padding:var(--space-md) 0; ${i < threads.length - 1 ? 'border-bottom:1px solid var(--border-dim);' : ''}" id="thread-${i}">
            <div style="flex:1;">
              <div style="display:flex; align-items:center; gap:var(--space-sm); margin-bottom:4px;">
                ${thread.hot ? '<span class="badge badge-gold" style="font-size:0.5rem;">🔥 HOT</span>' : ''}
                <span style="font-weight:600; font-size:0.95rem;">${thread.title}</span>
              </div>
              <span style="font-size:0.75rem; color:var(--text-dim);">by <span style="color:var(--neon-turquoise);">${thread.author}</span></span>
            </div>
            <div style="text-align:right; flex-shrink:0;">
              <div style="font-size:0.8rem; color:var(--text-secondary);">💬 ${thread.replies}</div>
              <div style="font-size:0.7rem; color:var(--text-dim);">👁 ${thread.views}</div>
            </div>
          </div>
        `).join('')}
        <div style="text-align:center; margin-top:var(--space-lg);">
          <button class="btn btn-secondary btn-sm">START NEW THREAD</button>
        </div>
      </div>
    </section>
  `;
}

export function afterRenderCommunity() {
  // Mock chat send
  const sendBtn = document.getElementById('chat-send-btn');
  const chatInput = document.getElementById('chat-input');
  if (sendBtn && chatInput) {
    const sendMessage = () => {
      const text = chatInput.value.trim();
      if (!text) return;
      const messagesDiv = document.getElementById('chat-messages');
      const now = new Date();
      const time = now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });
      messagesDiv.innerHTML += `
        <div class="chat-message" style="border-left-color:var(--neon-purple);">
          <div class="msg-author" style="color:var(--neon-purple);">You</div>
          <div class="msg-text">${text}</div>
          <div class="msg-time">${time}</div>
        </div>
      `;
      chatInput.value = '';
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    };
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }
}
