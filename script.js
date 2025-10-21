class JournalEntry {
  constructor(date, mood, emoji, text) {
    this.date = date;
    this.mood = mood;
    this.emoji = emoji;
    this.text = text;
  }
}

const entryText = document.getElementById('entryText');
const entryList = document.getElementById('entryList');
const saveBtn = document.getElementById('saveBtn');
const quoteBox = document.getElementById('quote');
let journal = JSON.parse(localStorage.getItem('journal')) || [];

saveBtn.addEventListener('click', saveEntry);
window.addEventListener('load', () => {
  renderEntries();
  fetchQuote();
});

function saveEntry() {
  const text = entryText.value.trim();
  if (!text) {
    alert("Please write something!");
    return;
  }

  const { mood, emoji, color } = analyzeMood(text);
  document.body.style.backgroundColor = color;

  const date = new Date().toLocaleDateString();
  const entry = new JournalEntry(date, mood, emoji, text);
  journal.push(entry);
  localStorage.setItem('journal', JSON.stringify(journal));

  entryText.value = '';
  renderEntries();
}

function analyzeMood(text) {
  const lower = text.toLowerCase();
  let mood = 'neutral', emoji = '😐', color = '#e0e0e0';

  if (/happy|joy|great|good|love|excited/.test(lower)) {
    mood = 'happy'; emoji = '😊'; color = '#a81b87ff';
  } else if (/sad|tired|cry|lonely|bad/.test(lower)) {
    mood = 'sad'; emoji = '😢'; color = '#0b2641ff';
  } else if (/angry|mad|furious/.test(lower)) {
    mood = 'angry'; emoji = '😡'; color = '#871212ff';
  } else if (/calm|relaxed|peaceful/.test(lower)) {
    mood = 'calm'; emoji = '😌'; color = '#4297acff';
  }

  return { mood, emoji, color };
}

function renderEntries() {
  entryList.innerHTML = '';
  journal.forEach((entry, index) => {
    const li = document.createElement('li');
    li.className = 'entry-item';
    li.innerHTML = `
      <span class="mood-emoji">${entry.emoji}</span>
      <strong>${entry.date}</strong> - ${entry.mood.toUpperCase()}
      <p>${entry.text}</p>
      <button onclick="deleteEntry(${index})">🗑️ Delete</button>
    `;
    entryList.appendChild(li);
  });
}

function deleteEntry(index) {
  journal.splice(index, 1);
  localStorage.setItem('journal', JSON.stringify(journal));
  renderEntries();
}


async function fetchQuote() {
  try {
    const res = await fetch('https://api.quotable.io/random');
    const data = await res.json();
    quoteBox.textContent = data?.content || "Stay positive!";
  } catch (err) {
    quoteBox.textContent = "Error loading quote ";
  }
}
