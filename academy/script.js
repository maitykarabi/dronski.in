/* Dronski Academy front-end interactions.
   Demo forms store leads only in this browser. Connect a secure backend before launch. */
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

$("#year").textContent = new Date().getFullYear();

const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");
menuToggle?.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
$$('#mainNav a').forEach(a => a.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

let toastTimer;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3300);
}

function saveLocalLead(lead) {
  const key = "dronski_demo_leads";
  const leads = JSON.parse(localStorage.getItem(key) || "[]");
  leads.unshift({...lead, createdAt: new Date().toISOString(), id: crypto.randomUUID?.() || String(Date.now())});
  localStorage.setItem(key, JSON.stringify(leads));
}

$("#registrationForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.reportValidity()) return;
  const lead = Object.fromEntries(new FormData(form).entries());
  saveLocalLead(lead);
  $("#formStatus").textContent = "Thanks! Your enquiry is saved in this browser demo. Connect the form to your backend/email before publishing.";
  form.reset();
  toast("Enquiry captured in demo mode.");
});

$$(".enroll-course").forEach(btn => btn.addEventListener("click", () => {
  const select = $('select[name="course"]');
  if (select) select.value = btn.dataset.course;
  $("#register").scrollIntoView({behavior:"smooth"});
}));
$$("[data-plan]").forEach(btn => btn.addEventListener("click", () => {
  $("#register").scrollIntoView({behavior:"smooth"});
  toast(`${btn.dataset.plan} selected. Submit an enquiry for current details.`);
}));

// Demo learning assistant: deterministic guidance only; no external AI API is called.
const assistantModal = $("#assistantModal");
function openAssistant() {
  assistantModal.classList.add("open");
  assistantModal.setAttribute("aria-hidden", "false");
  setTimeout(() => $("#assistantInput").focus(), 50);
}
function closeAssistant() {
  assistantModal.classList.remove("open");
  assistantModal.setAttribute("aria-hidden", "true");
}
$("#openAssistant")?.addEventListener("click", openAssistant);
$("#closeAssistant")?.addEventListener("click", closeAssistant);
assistantModal?.addEventListener("click", e => { if (e.target === assistantModal) closeAssistant(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeAssistant(); });

function assistantReply(message) {
  const q = message.toLowerCase();
  if (q.includes("python") || q.includes("coding") || q.includes("program")) {
    return "A practical beginner path:\n1. Set up Python and learn variables, numbers and strings.\n2. Practise conditions, loops and functions.\n3. Work with lists, dictionaries and files.\n4. Learn basic debugging and write small tests.\n5. Build a mini project such as an expense tracker or quiz app.\n\nTip: practise a little every day and explain your code in your own words.";
  }
  if (q.includes("data") || q.includes("science")) {
    return "A good data science starting path:\n1. Learn Python basics.\n2. Understand spreadsheets, data types and basic statistics.\n3. Practise data cleaning with pandas.\n4. Visualise data with charts.\n5. Build a small project using a public dataset.\n\nYou do not need advanced maths on day one — build the foundations steadily.";
  }
  if (q.includes("project") || q.includes("idea")) {
    return "Three beginner-friendly project ideas:\n• AI study planner: organise topics and revision sessions.\n• Customer feedback analyser: categorise sample feedback and summarise themes.\n• Personal expense dashboard: read a CSV file and visualise spending.\n\nStart with sample or public data, document your approach and avoid uploading private information to AI tools.";
  }
  if (q.includes("ai") || q.includes("prompt") || q.includes("chatgpt")) {
    return "Start with practical AI literacy:\n1. Learn how to write clear prompts with context and desired output.\n2. Ask AI to explain, compare and critique — then verify important claims.\n3. Practise summarising non-sensitive material and drafting content.\n4. Learn privacy, bias and hallucination risks.\n5. Build a small workflow where a human checks the result.";
  }
  return "A useful way to start is to define your goal, your current level and the time you can practise each week. I can help with Python, AI tools, data science and automation. Tell me which one interests you and whether you're a beginner.";
}
function addChat(text, who) {
  const el = document.createElement("div");
  el.className = `chat-message ${who}`;
  el.textContent = text;
  $("#chatMessages").appendChild(el);
  $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;
}
function sendAssistant(text) {
  const clean = text.trim();
  if (!clean) return;
  addChat(clean, "user");
  setTimeout(() => addChat(assistantReply(clean), "bot"), 250);
}
$("#assistantForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const input = $("#assistantInput");
  sendAssistant(input.value);
  input.value = "";
});
$$(".suggestions button").forEach(b => b.addEventListener("click", () => sendAssistant(b.dataset.prompt)));
