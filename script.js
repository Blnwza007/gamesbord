// ===========================
//  คำสมาส — เกมกระดาน
//  script.js
// ===========================

const TOTAL_TILES = 20;

// ---- คลังคำถาม ----
const questions = [
  {
    type: "คำสมาสคืออะไร?",
    text: "ข้อใดเป็น คำสมาส?",
    choices: ["วิทยาลัย", "ห้องนอน", "ข้าวผัด", "รถไฟ"],
    answer: 0,
    explain: "วิทยาลัย = วิทยา + อาลัย (บาลี-สันสกฤต รวมกัน) เป็นคำสมาส"
  },
  {
    type: "จำแนกคำ",
    text: "คำสมาสอยู่ข้อใด?",
    choices: ["น้ำใจ", "ราชการ", "ตาดำ", "ใจดี"],
    answer: 1,
    explain: "ราชการ = ราช + การ (บาลี-สันสกฤต) เป็นคำสมาส"
  },
  {
    type: "จำแนกคำ",
    text: "ข้อใดไม่ใช่คำสมาส?",
    choices: ["กาลเวลา", "อักษรศาสตร์", "นักเรียน", "รัฐศาสตร์"],
    answer: 2,
    explain: "นักเรียน เป็นคำประสมไทยแท้ ไม่ใช่คำสมาสจากบาลี-สันสกฤต"
  },
  {
    type: "ความหมาย",
    text: '"ประชาธิปไตย" แปลว่าอะไร?',
    choices: ["การปกครองของประชาชน", "การปกครองของกษัตริย์", "การปกครองของทหาร", "การปกครองของศาสนา"],
    answer: 0,
    explain: "ประชา = ประชาชน + อธิปไตย = อำนาจสูงสุด รวมกัน = อำนาจของประชาชน"
  },
  {
    type: "ส่วนประกอบ",
    text: '"วรรณคดี" มาจากอะไร?',
    choices: ["วรรณ + คดี", "วรร + นคดี", "ว + รรณคดี", "วรรณ + กดี"],
    answer: 0,
    explain: "วรรณคดี = วรรณ (หนังสือ/ตัวอักษร) + คดี (เรื่องราว)"
  },
  {
    type: "จำแนกคำ",
    text: "ข้อใดเป็นคำสมาส?",
    choices: ["น้ำตา", "กรมการ", "ตาหวาน", "บ้านเมือง"],
    answer: 1,
    explain: "กรมการ = กรม + การ มาจากภาษาบาลี-สันสกฤต เป็นคำสมาส"
  },
  {
    type: "จำแนกคำ",
    text: '"ศิลปกรรม" เป็นคำสมาสหรือไม่?',
    choices: ["เป็น เพราะมาจากบาลี-สันสกฤต", "ไม่เป็น เป็นคำประสมไทย", "เป็น เพราะมาจากภาษาจีน", "ไม่เป็น เป็นคำยืม"],
    answer: 0,
    explain: "ศิลปกรรม = ศิลป + กรรม มาจากสันสกฤต จึงเป็นคำสมาส"
  },
  {
    type: "จำแนกคำ",
    text: "ข้อใดไม่ใช่คำสมาส?",
    choices: ["ภาษาศาสตร์", "วิชาการ", "ลูกสาว", "เทคโนโลยี"],
    answer: 2,
    explain: "ลูกสาว เป็นคำไทยแท้ ไม่ใช่คำสมาสจากบาลี-สันสกฤต"
  },
  {
    type: "ส่วนประกอบ",
    text: '"ราชวัง" ประกอบด้วยอะไร?',
    choices: ["ราช + วัง", "รา + ชวัง", "ราชว + อัง", "ร + าชวัง"],
    answer: 0,
    explain: "ราชวัง = ราช (กษัตริย์) + วัง (ที่ประทับ) เป็นคำสมาสจากสันสกฤต"
  },
  {
    type: "ความหมาย",
    text: '"นิติศาสตร์" หมายความว่าอะไร?',
    choices: ["วิชาว่าด้วยกฎหมาย", "วิชาว่าด้วยศาสนา", "วิชาว่าด้วยดาราศาสตร์", "วิชาว่าด้วยเศรษฐกิจ"],
    answer: 0,
    explain: "นิติ = กฎหมาย + ศาสตร์ = วิชา ดังนั้น นิติศาสตร์ = วิชาว่าด้วยกฎหมาย"
  },
  {
    type: "จำแนกคำ",
    text: "ข้อใดเป็นคำสมาสทุกคำ?",
    choices: ["กาแฟ ราชการ ภาษา", "ราชการ ศิลปกรรม วิทยาลัย", "ห้องนอน กรมการ รัฐบาล", "ครอบครัว รัฐศาสตร์ ประชาธิปไตย"],
    answer: 1,
    explain: "ราชการ ศิลปกรรม วิทยาลัย ล้วนมาจากบาลี-สันสกฤต เป็นคำสมาสทั้งสิ้น"
  },
  {
    type: "หลักการ",
    text: "คำสมาสต้องมาจากภาษาใด?",
    choices: ["บาลี-สันสกฤตเท่านั้น", "ภาษาไทยแท้", "ภาษาจีน-อังกฤษ", "ภาษาใดก็ได้"],
    answer: 0,
    explain: "คำสมาสในภาษาไทยต้องประกอบจากคำภาษาบาลีหรือสันสกฤตเท่านั้น"
  },
  {
    type: "จำแนกคำ",
    text: '"อุทยาน" เป็นคำชนิดใด?',
    choices: ["คำสมาส", "คำประสม", "คำเดี่ยว", "คำยืมจากอังกฤษ"],
    answer: 2,
    explain: "อุทยาน เป็นคำเดี่ยวที่ยืมมาจากสันสกฤต ไม่ใช่การนำคำมารวมกัน"
  },
  {
    type: "จำแนกคำ",
    text: "ข้อใดเป็นคำสมาส?",
    choices: ["ข้าวต้ม", "สัตวแพทย์", "หัวใจ", "ปลาทู"],
    answer: 1,
    explain: "สัตวแพทย์ = สัตว + แพทย์ (สันสกฤต) เป็นคำสมาส"
  },
  {
    type: "ส่วนประกอบ",
    text: '"ประวัติศาสตร์" มาจากอะไร?',
    choices: ["ประวัติ + ศาสตร์", "ประ + วัติศาสตร์", "ปร + ะวัติศาสตร์", "ประวัติ + ศาส + ตร์"],
    answer: 0,
    explain: "ประวัติศาสตร์ = ประวัติ (เรื่องราว) + ศาสตร์ (วิชา) = วิชาว่าด้วยเรื่องราวในอดีต"
  },
  {
    type: "จำแนกคำ",
    text: "ข้อใดไม่ใช่คำสมาส?",
    choices: ["วรรณกรรม", "นาฏศิลป์", "ลมพัด", "สถาปัตยกรรม"],
    answer: 2,
    explain: "ลมพัด เป็นประโยค/วลีภาษาไทยแท้ ไม่ใช่คำสมาส"
  },
  {
    type: "จำแนกคำ",
    text: '"เกษตรกรรม" เป็นคำสมาสหรือไม่?',
    choices: ["เป็น เพราะมาจากสันสกฤต", "ไม่เป็น เพราะแปลไม่ได้", "เป็น เพราะมีพยางค์มาก", "ไม่เป็น เพราะเป็นภาษาจีน"],
    answer: 0,
    explain: "เกษตรกรรม = เกษตร (การเพาะปลูก) + กรรม (การกระทำ) มาจากสันสกฤต เป็นคำสมาส"
  },
  {
    type: "ความหมาย",
    text: '"ปรัชญา" แปลว่าอะไร?',
    choices: ["ความรอบรู้/ปัญญา", "ความงามทางศิลปะ", "วิชาด้านคณิตศาสตร์", "วิชาด้านดนตรี"],
    answer: 0,
    explain: "ปรัชญา มาจากสันสกฤต ปฺรชฺญา แปลว่า ปัญญา ความรู้ ความเข้าใจ"
  },
  {
    type: "จำแนกคำ",
    text: "ข้อใดเป็นคำสมาส?",
    choices: ["ครูอาจารย์", "จิตวิทยา", "เพื่อนบ้าน", "แม่น้ำ"],
    answer: 1,
    explain: "จิตวิทยา = จิต + วิทยา (บาลี-สันสกฤต) เป็นคำสมาส"
  },
  {
    type: "หลักการ",
    text: "คำสมาสสามารถแทรกคำว่า 'ของ' ระหว่างคำได้หรือไม่?",
    choices: ["ไม่ได้ ความหมายจะเปลี่ยนหรือผิด", "ได้ เหมือนคำประสม", "ได้ทุกคำ", "ได้บางคำ"],
    answer: 0,
    explain: "คำสมาสจะต้องอ่านรวดเดียว ไม่สามารถแทรก 'ของ' ได้ เช่น ราชการ ≠ การของราช"
  }
];

// ---- State ----
let shuffled    = [];
let currentQ    = 0;
let playerPos   = 0;
let score       = 0;
let correctCount = 0;
let wrongCount  = 0;
let answered    = false;
let tileHistory = [];

// ---- Helpers ----
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// ---- Board ----
function initBoard() {
  const board = document.getElementById('game-board');
  board.innerHTML = '';
  for (let i = 0; i < TOTAL_TILES; i++) {
    const tile = document.createElement('div');
    tile.className = 'tile tile-empty';
    tile.id = `tile-${i}`;
    tile.textContent = i + 1;
    board.appendChild(tile);
  }
  updateBoard();
}

function updateBoard() {
  for (let i = 0; i < TOTAL_TILES; i++) {
    const tile = document.getElementById(`tile-${i}`);
    const hist = tileHistory[i];
    tile.className = 'tile';
    tile.innerHTML  = '';

    if (i === playerPos) {
      tile.classList.add('tile-player');
      tile.innerHTML = '<span class="player-icon">🌟</span>';
    } else if (hist === 'correct') {
      tile.classList.add('tile-correct');
      tile.textContent = '✓';
    } else if (hist === 'wrong') {
      tile.classList.add('tile-wrong');
      tile.textContent = '✗';
    } else if (hist === 'skip') {
      tile.classList.add('tile-skip');
      tile.textContent = i + 1;
    } else {
      tile.classList.add('tile-empty');
      tile.textContent = i + 1;
    }
  }
  document.getElementById('position').textContent = playerPos + 1;
  document.getElementById('progress-fill').style.width =
    `${(playerPos / TOTAL_TILES) * 100}%`;
}

// ---- Question ----
function loadQuestion() {
  if (currentQ >= shuffled.length) {
    endGame();
    return;
  }

  answered = false;
  const q = shuffled[currentQ];

  document.getElementById('q-type').textContent = q.type;
  document.getElementById('q-text').textContent = q.text;
  document.getElementById('q-hint').textContent =
    `ข้อที่ ${currentQ + 1} / ${shuffled.length}`;

  const choicesEl = document.getElementById('choices');
  choicesEl.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];

const indexedChoices = q.choices.map((text, i) => ({ text, i }));
const shuffledChoices = indexedChoices.sort(() => Math.random() - 0.5);
const newCorrectIdx = shuffledChoices.findIndex(c => c.i === q.answer);

shuffledChoices.forEach(({ text }, idx) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = `<span class="choice-letter">${letters[idx]}</span>${text}`;
    btn.onclick = () => selectAnswer(idx, newCorrectIdx, q.explain, btn);
    choicesEl.appendChild(btn);
});

  document.getElementById('feedback').className = 'feedback';
  document.getElementById('btn-next').className  = 'btn-next';
}

// ---- Answer ----
function selectAnswer(idx, correct, explain, btn) {
  if (answered) return;
  answered = true;

  const allBtns = document.querySelectorAll('.choice-btn');
  allBtns.forEach(b => (b.disabled = true));

  const fb = document.getElementById('feedback');

  if (idx === correct) {
    btn.classList.add('correct');
    fb.className = 'feedback correct-fb show';
    document.getElementById('fb-icon').textContent    = '🎉';
    document.getElementById('fb-msg').textContent     = 'ถูกต้อง! ยอดเยี่ยมมาก';
    document.getElementById('fb-explain').textContent = explain;
    score++;
    score = score; // keep as count, display as 10× below
    correctCount++;
    tileHistory[playerPos] = 'correct';
    if (playerPos < TOTAL_TILES - 1) playerPos++;
  } else {
    btn.classList.add('wrong');
    allBtns[correct].classList.add('correct');
    fb.className = 'feedback wrong-fb show';
    document.getElementById('fb-icon').textContent    = '💡';
    document.getElementById('fb-msg').textContent     = 'ยังไม่ถูกนะ ลองจำไว้ด้วย!';
    document.getElementById('fb-explain').textContent = explain;
    wrongCount++;
    tileHistory[playerPos] = 'wrong';
  }

  document.getElementById('score').textContent         = correctCount * 10;
  document.getElementById('correct-count').textContent = correctCount;
  document.getElementById('wrong-count').textContent   = wrongCount;
  updateBoard();

  document.getElementById('btn-next').className = 'btn-next show';
}

// ---- Next Question ----
function nextQuestion() {
  currentQ++;
  if (currentQ >= shuffled.length || playerPos >= TOTAL_TILES) {
    endGame();
    return;
  }
  loadQuestion();
}

// ---- End Game ----
function endGame() {
  document.getElementById('main-game').classList.add('hidden');
  document.getElementById('end-screen').classList.add('show');

  const total = shuffled.length;
  const pct   = correctCount / total;
  let trophy = '🏆', stars = '⭐⭐⭐', title = 'เก่งมาก!';

  if      (pct >= 0.9) { trophy = '👑'; stars = '⭐⭐⭐'; title = 'ยอดเยี่ยมสุดๆ!'; }
  else if (pct >= 0.7) { trophy = '🏆'; stars = '⭐⭐';  title = 'ทำได้ดีมาก!'; }
  else if (pct >= 0.5) { trophy = '🥈'; stars = '⭐';    title = 'ผ่านได้!'; }
  else                 { trophy = '📚'; stars = '';       title = 'ต้องฝึกเพิ่มอีกนะ!'; }

  document.getElementById('trophy-icon').textContent = trophy;
  document.getElementById('end-title').textContent   = title;
  document.getElementById('end-stars').textContent   = stars;
  document.getElementById('end-score').textContent   =
    `คะแนน ${correctCount * 10} คะแนน | ตอบถูก ${correctCount}/${total} ข้อ`;
}

// ---- Restart ----
function restartGame() {
  playerPos    = 0;
  score        = 0;
  correctCount = 0;
  wrongCount   = 0;
  currentQ     = 0;
  tileHistory  = [];
  answered     = false;

  document.getElementById('score').textContent         = '0';
  document.getElementById('correct-count').textContent = '0';
  document.getElementById('wrong-count').textContent   = '0';
  document.getElementById('end-screen').classList.remove('show');
  document.getElementById('main-game').classList.remove('hidden');

  shuffled = shuffle(questions);
  initBoard();
  loadQuestion();
}

// ---- Init ----
shuffled = shuffle(questions);
initBoard();
loadQuestion();

// ---- Start Screen ----
function startGame() {
  const startScreen = document.getElementById('start-screen');
  const gameWrapper = document.getElementById('game-wrapper');

  startScreen.classList.add('hide');

  setTimeout(() => {
    startScreen.style.display = 'none';
    gameWrapper.classList.remove('hidden');
  }, 600);
}
