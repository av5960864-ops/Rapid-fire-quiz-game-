
const quizData = [
  {
    question: "भारत की राजधानी क्या है?",
    options: ["मुंबई", "दिल्ली", "कोलकाता", "चेन्नई"],
    answer: "दिल्ली"
  },
  {
    question: "ताजमहल कहाँ स्थित है?",
    options: ["आगरा", "जयपुर", "दिल्ली", "लखनऊ"],
    answer: "आगरा"
  },
  {
    question: "भारतीय संविधान कब लागू हुआ?",
    options: ["1947", "1949", "1950", "1952"],
    answer: "1950"
  },
  {
    question: "विश्व की सबसे लंबी नदी कौन सी है?",
    options: ["नाइल", "गंगा", "अमेज़न", "यांग्त्ज़ी"],
    answer: "नाइल"
  },
  {
    question: "‘जय जवान जय किसान’ किसने कहा था?",
    options: ["महात्मा गांधी", "लाल बहादुर शास्त्री", "जवाहरलाल नेहरू", "सुभाष चंद्र बोस"],
    answer: "लाल बहादुर शास्त्री"
  },
  {
    question: "भारत का राष्ट्रीय पशु कौन सा है?",
    options: ["शेर", "हाथी", "बाघ", "गैंडा"],
    answer: "बाघ"
  },
  {
    question: "भारत का राष्ट्रीय खेल कौन सा है?",
    options: ["क्रिकेट", "हॉकी", "कबड्डी", "फुटबॉल"],
    answer: "हॉकी"
  },
  {
    question: "विश्व की सबसे ऊँची चोटी कौन सी है?",
    options: ["K2", "कंचनजंगा", "माउंट एवरेस्ट", "नंदा देवी"],
    answer: "माउंट एवरेस्ट"
  },
  {
    question: "भारतीय अंतरिक्ष अनुसंधान संगठन (ISRO) की स्थापना कब हुई?",
    options: ["1960", "1969", "1975", "1980"],
    answer: "1969"
  },
  {
    question: "महात्मा गांधी का जन्म कहाँ हुआ था?",
    options: ["साबरमती", "पोरबंदर", "वाराणसी", "राजकोट"],
    answer: "पोरबंदर"
  }
];
let questions = document.getElementById(`questions`);
let optionsEl = document.getElementById(`options`);
let resultEl = document.getElementById(`result`);
let nextBtn = document.getElementById(`next-btn`);
let tryBtn = document.getElementById(`try-Btn`);
let timeUp = document.getElementById(`alert`);
let index = 0;
let score = 0;

function loadQuestion () {
  let q = quizData[index];
  questions.innerHTML=`<h2>${q.question}</h2>`;
  optionsEl.innerHTML=""
  q.options.forEach(opt => {
    const btn = document.createElement("div");
    btn.textContent = opt;
    btn.className = "option";
    btn.onclick = () => checkAnswer(event);
    optionsEl.appendChild(btn);

  });
  
  tryBtn.style.display = "none";
  timeUp.style.display = "none";
 
  }
function checkAnswer(event,option) {
  let selected= event.target.textContent;
  let allOptions = document.querySelectorAll(".option");

  // Disable all options after one click
  allOptions.forEach(opt => {
    opt.style.pointerEvents = "none"; });
if (selected === quizData[index].answer) {
    score++;
    event.target.style=`background:lightgreen;`
  
  } else {
    event.target.style=`background:red;`;
    
  }   
  
}
function next() {
      index++;
      if (index < quizData.length) {
        loadQuestion();
      } else {
        questions.style.display = "none";
        optionsEl.style.display = "none";
        nextBtn.style.display = "none";
        timing.style.display = "none";
        tryBtn.style = (`display: block; `)
        
        resultEl.textContent = `🎉Your score : ${score} / ${quizData.length}`;
        clearInterval(timer);
      }
    
}
loadQuestion()
  let timing = document.getElementById(`time`);
let time = 60; // total seconds (120 sec = 2 min)

let timer = setInterval(() => {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;
  
  timing.textContent = (`${minutes}:${seconds < 10 ? "0" : ""}${seconds}`);
  
  time--;

  if (time < 0) {
    clearInterval(timer);
    questions.style.display = "none";
    optionsEl.style.display = "none";
    
    timeUp.style.display = "block";
    nextBtn.style.display = "none";
    tryBtn.style.display = "block"; 
  }
}, 1000);