// ===== DATA =====
const guideSteps = [
  { step:1, title:"Check Eligibility", color:"#0d9488", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>`,
    desc:"Confirm you meet all requirements before starting the voting process.",
    details:["Must be a citizen of the country","Must be at least 18 years old on election day","Must be a resident of the constituency","Must not be disqualified under any law","Mental soundness as required by election laws"]},
  { step:2, title:"Register to Vote", color:"#1a365d", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    desc:"Submit your voter registration application online or at a local office.",
    details:["Fill out the voter registration form (Form 6 or equivalent)","Submit online through the election commission portal","Visit your nearest Electoral Registration Office","Provide proof of age, address, and identity","Track your application status online"]},
  { step:3, title:"Verify Documents", color:"#7c3aed", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`,
    desc:"Ensure your voter ID and supporting documents are ready and valid.",
    details:["Voter ID Card (EPIC) — primary identification","Aadhaar Card, Passport, or Driving License as alternatives","Carry original documents on election day","Verify your name on the electoral roll","Photo ID must match voter list records"]},
  { step:4, title:"Find Polling Booth", color:"#db2777", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    desc:"Locate your assigned polling station before election day.",
    details:["Check your voter slip for polling station details","Use the election commission website or app to search","Enter your EPIC number or name to find your booth","Note the address, booth number, and timings","Visit the booth area beforehand if possible"]},
  { step:5, title:"Understand Voting", color:"#ea580c", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 20 16 10 16 10 13"/><line x1="5" y1="12" x2="12" y2="12"/><line x1="5" y1="9" x2="10" y2="9"/></svg>`,
    desc:"Learn the step-by-step process of casting your vote on election day.",
    details:["Arrive at polling station during designated hours","Queue up and wait for your turn","Show your voter ID to the polling officer","Receive authentication and proceed to the EVM","Press the button next to your chosen candidate","Verify your vote on the VVPAT slip","Get the indelible ink mark on your finger"]},
  { step:6, title:"Track Election Timeline", color:"#0284c7", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    desc:"Stay informed about key dates and phases of the election schedule.",
    details:["Election announcement and schedule release","Nomination filing period","Scrutiny of nominations","Last date for withdrawal of candidatures","Campaign period and silence period","Polling day(s) across phases","Counting day and result declaration"]},
  { step:7, title:"View Counting & Results", color:"#059669", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
    desc:"Understand how votes are counted and results are announced.",
    details:["EVMs are stored securely until counting day","Counting starts under strict supervision","Postal ballots are counted first","EVM results tallied round by round","VVPAT verification of random machines","Results declared constituency by constituency","Election Commission publishes final results online"]}
];

const timelineData = [
  {title:"Election Announcement",date:"Phase 0",desc:"The Election Commission announces the election schedule, including key dates for nominations, campaigning, and polling.",active:true},
  {title:"Nomination Period",date:"Week 1-2",desc:"Candidates file their nomination papers. The Election Commission verifies eligibility and publishes the list.",active:true},
  {title:"Campaign Period",date:"Week 2-4",desc:"Political parties and candidates campaign, hold rallies, and present their manifesto to voters.",active:true},
  {title:"Silence Period",date:"48 Hours Before Polling",desc:"All campaigning stops 48 hours before polling day. A cooling-off period for voters to decide.",active:false},
  {title:"Polling Day",date:"Election Day",desc:"Voters cast their ballots at designated polling stations using Electronic Voting Machines (EVMs).",active:false},
  {title:"Vote Counting",date:"Counting Day",desc:"Sealed EVMs are opened and votes counted at designated centers under strict security and observation.",active:false},
  {title:"Results Declaration",date:"Result Day",desc:"Final results are announced by the Election Commission. Winners receive certificates of election.",active:false}
];

const faqData = [
  {q:"What is the minimum age to vote?",a:"You must be at least 18 years of age on the qualifying date (January 1 of the year of revision of the electoral roll) to be eligible to vote in elections.",cat:"eligibility"},
  {q:"Can I vote if I've moved to a new city?",a:"Yes, but you need to update your voter registration to your new address. You can apply for a transfer by submitting Form 8A to the Electoral Registration Officer of your new constituency.",cat:"registration"},
  {q:"What documents do I need to vote?",a:"Your primary document is the Voter ID Card (EPIC). Alternatives include Aadhaar Card, Passport, Driving License, PAN Card, or any government-issued photo ID. Always carry original documents.",cat:"eligibility"},
  {q:"How do I register to vote online?",a:"Visit the National Voters' Service Portal (NVSP) or your state's election commission website. Fill out Form 6, upload required documents, and submit. You'll receive an acknowledgment and can track your application.",cat:"registration"},
  {q:"Can I vote using a mobile app?",a:"Currently, voting is done physically at polling booths using EVMs. However, you can use election commission apps to find your polling station, check your name on the voter list, and get updates.",cat:"voting"},
  {q:"What is NOTA and how does it work?",a:"NOTA stands for 'None of the Above'. It's an option on the EVM that allows you to formally record disapproval of all candidates without choosing any of them. NOTA votes are counted but don't affect election results.",cat:"voting"},
  {q:"What happens if my name is not on the voter list?",a:"If your name is missing, you cannot vote in that election. Ensure you verify your name well in advance by checking the electoral roll online or visiting the local Electoral Registration Office.",cat:"registration"},
  {q:"How are votes counted?",a:"After polling ends, EVMs are sealed and stored securely. On counting day, EVMs are opened in the presence of candidates' representatives. Votes are tallied round by round. VVPAT slips from randomly selected machines are verified.",cat:"results"},
  {q:"When are election results announced?",a:"Results are typically announced on the designated counting day. Live updates are provided by the Election Commission. Complete results are published on the official website.",cat:"results"},
  {q:"Can NRIs vote in Indian elections?",a:"Yes, NRIs can vote if registered as overseas electors. They must be present at the polling booth in their constituency on election day. The registration is done through Form 6A.",cat:"eligibility"},
  {q:"What is the Model Code of Conduct?",a:"The Model Code of Conduct is a set of guidelines issued by the Election Commission that governs the behavior of political parties and candidates during elections. It comes into effect from the announcement of election dates.",cat:"voting"},
  {q:"Can I change my vote after pressing the EVM button?",a:"No. Once you press a button on the EVM, your vote is recorded and cannot be changed. Take your time to identify the correct button before pressing it.",cat:"voting"},
  {q:"What is a VVPAT?",a:"VVPAT (Voter Verifiable Paper Audit Trail) is a machine attached to the EVM that prints a small slip showing the symbol and name of the candidate you voted for. The slip is visible for 7 seconds through a window before dropping into a sealed box.",cat:"results"},
  {q:"Is voting mandatory?",a:"In most countries including India, voting is not legally mandatory at the national level. However, it is a civic duty and every eligible citizen is encouraged to exercise their right to vote.",cat:"eligibility"}
];

const chatResponses = {
  "eligible":{text:"To vote, you must: (1) Be a citizen of the country, (2) Be at least 18 years old, (3) Be a resident of the constituency, and (4) Have a valid voter ID. You can check your eligibility on the Election Commission's website."},
  "register":{text:"You can register to vote in 3 ways: (1) Online via the NVSP portal, (2) At your nearest Electoral Registration Office, or (3) Through the Voter Helpline App. You'll need to fill Form 6 and provide ID proof, age proof, and address proof."},
  "document":{text:"Primary document: Voter ID Card (EPIC). Acceptable alternatives: Aadhaar Card, Passport, Driving License, PAN Card, or any government photo ID. Always carry originals on election day."},
  "polling":{text:"Find your polling booth by: (1) Checking your voter slip sent by the Election Commission, (2) Using the NVSP website with your EPIC number, or (3) Using the Voter Helpline App. Your booth is assigned based on your registered address."},
  "voting":{text:"On election day: (1) Go to your assigned polling station, (2) Stand in queue, (3) Show your voter ID, (4) Get authenticated, (5) Go to the EVM, (6) Press the button for your candidate, (7) Check VVPAT slip, (8) Get ink mark. Done! 🗳️"},
  "result":{text:"After polling, EVMs are sealed and secured. On counting day, they're opened under supervision. Postal ballots are counted first, then EVM results round by round. VVPAT slips are verified. Results are announced constituency by constituency."},
  "nota":{text:"NOTA (None of the Above) lets you formally reject all candidates. Press the NOTA button on the EVM. NOTA votes are counted but don't affect who wins — even if NOTA gets the most votes, the candidate with the next highest votes wins."},
  "evm":{text:"EVM (Electronic Voting Machine) is a portable battery-operated device used for voting. It has two units: the Control Unit (with polling officer) and the Ballot Unit (in the voting compartment). Press the button next to your candidate's name and symbol."},
  "default":{text:"That's a great question! Here's what I can help with: voter eligibility, registration process, required documents, finding your polling booth, voting procedures, election timeline, and results. Could you ask about one of these topics?"}
};

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  document.getElementById('scroll-top').classList.toggle('visible', window.scrollY > 500);
});
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));
document.getElementById('scroll-top').addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

// ===== RENDER GUIDE CARDS =====
const guideContainer = document.getElementById('guide-cards');
guideSteps.forEach((s, i) => {
  const card = document.createElement('div');
  card.className = 'guide-card reveal';
  card.dataset.step = i;
  card.innerHTML = `
    <div class="card-icon" style="background:${s.color}15;color:${s.color}">${s.icon}</div>
    <div class="card-step-badge" style="background:${s.color};position:absolute;top:20px;right:20px;width:32px;height:32px;border-radius:8px;font-size:.8rem">${s.step}</div>
    <h3>${s.title}</h3>
    <p class="card-desc">${s.desc}</p>
    <div class="card-details"><ul>${s.details.map(d=>`<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>${d}</li>`).join('')}</ul></div>
    <button class="card-expand-btn">Learn more <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg></button>`;
  card.querySelector('.card-expand-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    card.classList.toggle('expanded');
    updateProgress(i);
  });
  card.addEventListener('click', () => {
    card.classList.toggle('expanded');
    updateProgress(i);
  });
  guideContainer.appendChild(card);
});

// ===== PROGRESS =====
function updateProgress(stepIndex) {
  const fill = document.getElementById('progress-fill');
  const pct = ((stepIndex + 1) / guideSteps.length) * 100;
  fill.style.width = pct + '%';
  document.querySelectorAll('.progress-step').forEach((s, i) => {
    s.classList.toggle('active', i === stepIndex);
    s.classList.toggle('completed', i < stepIndex);
  });
}
document.querySelectorAll('.progress-step').forEach(s => {
  s.addEventListener('click', () => {
    const i = parseInt(s.dataset.step);
    updateProgress(i);
    const cards = document.querySelectorAll('.guide-card');
    if (cards[i]) cards[i].scrollIntoView({behavior:'smooth',block:'center'});
  });
});

// ===== RENDER TIMELINE =====
const tlContainer = document.getElementById('timeline-container');
timelineData.forEach((t, i) => {
  const item = document.createElement('div');
  item.className = `timeline-item reveal ${t.active?'active':''}`;
  item.innerHTML = `
    <div class="timeline-dot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg></div>
    <div class="timeline-content"><h4>${t.title}</h4><div class="tl-date">${t.date}</div><p>${t.desc}</p></div>`;
  tlContainer.appendChild(item);
});

// ===== RENDER FAQ =====
const faqList = document.getElementById('faq-list');
faqData.forEach((f, i) => {
  const item = document.createElement('div');
  item.className = 'faq-item reveal';
  item.dataset.cat = f.cat;
  item.innerHTML = `
    <button class="faq-question">${f.q}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg></button>
    <div class="faq-answer"><div class="faq-answer-inner">${f.a}</div></div>`;
  item.querySelector('.faq-question').addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    faqList.querySelectorAll('.faq-item.open').forEach(o => { o.classList.remove('open'); o.querySelector('.faq-answer').style.maxHeight = '0'; });
    if (!isOpen) { item.classList.add('open'); item.querySelector('.faq-answer').style.maxHeight = item.querySelector('.faq-answer-inner').scrollHeight + 20 + 'px'; }
  });
  faqList.appendChild(item);
});

// FAQ Categories
document.querySelectorAll('.faq-cat').forEach(c => {
  c.addEventListener('click', () => {
    document.querySelectorAll('.faq-cat').forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    const cat = c.dataset.cat;
    faqList.querySelectorAll('.faq-item').forEach(item => {
      item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
    });
  });
});

// ===== SEARCH =====
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const searchClear = document.getElementById('search-clear');
const allSearchable = [...guideSteps.map(s=>({title:s.title,desc:s.desc,type:'guide',details:s.details.join(' ')})),...faqData.map(f=>({title:f.q,desc:f.a,type:'faq'})),...timelineData.map(t=>({title:t.title,desc:t.desc,type:'timeline'}))];

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  searchClear.style.display = q ? 'block' : 'none';
  if (!q) { searchResults.style.display = 'none'; return; }
  const matches = allSearchable.filter(item => item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || (item.details && item.details.toLowerCase().includes(q)));
  if (matches.length) {
    searchResults.innerHTML = matches.slice(0, 5).map(m => `<div class="search-result-item" data-type="${m.type}"><h4>${m.title}</h4><p>${m.desc.substring(0, 100)}...</p></div>`).join('');
    searchResults.style.display = 'block';
    searchResults.querySelectorAll('.search-result-item').forEach(r => r.addEventListener('click', () => {
      const type = r.dataset.type;
      document.getElementById(type === 'faq' ? 'faq' : type === 'timeline' ? 'timeline' : 'guide').scrollIntoView({behavior:'smooth'});
      searchResults.style.display = 'none';
      searchInput.value = '';
      searchClear.style.display = 'none';
    }));
  } else {
    searchResults.innerHTML = '<div class="search-result-item"><h4>No results found</h4><p>Try different keywords or ask our AI assistant.</p></div>';
    searchResults.style.display = 'block';
  }
});
searchClear.addEventListener('click', () => { searchInput.value = ''; searchResults.style.display = 'none'; searchClear.style.display = 'none'; });
document.querySelectorAll('.suggestion-tag').forEach(t => t.addEventListener('click', () => { searchInput.value = t.dataset.query; searchInput.dispatchEvent(new Event('input')); }));

// ===== CHAT =====
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');

function matchResponse(q) {
  q = q.toLowerCase();
  if (/eligib|age|who can|can i vote|qualify|citizen/.test(q)) return chatResponses.eligible;
  if (/register|sign up|enroll|form 6|nvsp/.test(q)) return chatResponses.register;
  if (/document|id|aadhaar|passport|proof|voter id|epic/.test(q)) return chatResponses.document;
  if (/polling|booth|station|where.*vote|find.*poll/.test(q)) return chatResponses.polling;
  if (/vot(e|ing)|cast|evm|election day|how.*vote|process/.test(q)) return chatResponses.voting;
  if (/result|count|winner|announce|tally/.test(q)) return chatResponses.result;
  if (/nota|none of the above|reject/.test(q)) return chatResponses.nota;
  if (/evm|machine|electronic/.test(q)) return chatResponses.evm;
  return chatResponses.default;
}

function addMessage(text, isUser) {
  const msg = document.createElement('div');
  msg.className = `chat-msg ${isUser ? 'user' : 'bot'}`;
  const avatarSvg = isUser
    ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`
    : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
  msg.innerHTML = `<div class="chat-avatar">${avatarSvg}</div><div class="chat-bubble"><p>${text}</p></div>`;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  const typing = document.createElement('div');
  typing.className = 'chat-msg bot';
  typing.id = 'typing-msg';
  typing.innerHTML = `<div class="chat-avatar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div><div class="chat-bubble"><div class="typing-indicator"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div></div>`;
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendChat() {
  const q = chatInput.value.trim();
  if (!q) return;
  addMessage(q, true);
  chatInput.value = '';
  showTyping();
  setTimeout(() => {
    const el = document.getElementById('typing-msg');
    if (el) el.remove();
    const resp = matchResponse(q);
    addMessage(resp.text, false);
  }, 800 + Math.random() * 600);
}

chatSend.addEventListener('click', sendChat);
chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });
document.addEventListener('click', e => {
  if (e.target.classList.contains('quick-btn')) {
    chatInput.value = e.target.dataset.q;
    sendChat();
  }
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); }});
}, {threshold: 0.1});
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Close search on outside click
document.addEventListener('click', e => {
  if (!e.target.closest('.search-section')) { searchResults.style.display = 'none'; }
});
