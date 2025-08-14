

const quizQuestions = [
  { 
    question: "Which keyword is used to declare a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 2
  },
  {
    question: "What will `typeof null` return in JavaScript?",
    options: ["'null'", "'object'", "'undefined'", "'number'"],
    answer: 1
  },
  {
    question: "Which method is used to add an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0
  },
  {
    question: "Which symbol is used for strict equality comparison?",
    options: ["==", "===", "!=", "!=="],
    answer: 1
  },
  {
    question: "How do you write a single-line comment in JavaScript?",
    options: ["<!-- comment -->", "# comment", "// comment", "/* comment */"],
    answer: 2
  },
  {
    question: "What will `console.log(2 + '2')` output?",
    options: ["4", "'22'", "NaN", "Error"],
    answer: 1
  },
  {
    question: "Which function is used to parse a string into a number?",
    options: ["Number()", "parseInt()", "parseFloat()", "All of the above"],
    answer: 3
  },
  {
    question: "Which object is the root of all JavaScript objects?",
    options: ["Object", "Window", "Global", "Prototype"],
    answer: 0
  },
  {
    question: "What does `isNaN('123')` return?",
    options: ["true", "false", "NaN", "Error"],
    answer: 1
  },
  {
    question: "Which array method removes the last element from an array?",
    options: ["shift()", "pop()", "splice()", "slice()"],
    answer: 1
  },
  {
    question: "Which operator is used to spread elements of an array?",
    options: ["...", "**", "->", "::"],
    answer: 0
  },
  {
    question: "What will `Boolean('')` return?",
    options: ["true", "false", "undefined", "null"],
    answer: 1
  },
  {
    question: "Which of these is NOT a primitive data type in JavaScript?",
    options: ["string", "boolean", "object", "number"],
    answer: 2
  },
  {
    question: "How do you declare an arrow function?",
    options: [
      "function => {}",
      "() => {}",
      "=> function() {}",
      "(=>) {}"
    ],
    answer: 1
  },
  {
    question: "What will `console.log(0 == false)` print?",
    options: ["true", "false", "undefined", "null"],
    answer: 0
  },
  {
    question: "Which keyword is used to create a JavaScript class?",
    options: ["function", "class", "constructor", "object"],
    answer: 1
  },
  {
    question: "Which method can be used to join all elements of an array into a string?",
    options: ["concat()", "join()", "combine()", "merge()"],
    answer: 1
  },
  {
    question: "Which loop is guaranteed to run at least once?",
    options: ["for loop", "while loop", "do...while loop", "for...of loop"],
    answer: 2
  },
  {
    question: "Which keyword is used to handle errors in JavaScript?",
    options: ["catch", "try", "throw", "All of the above"],
    answer: 3
  },
  {
    question: "Which built-in method returns the length of a string?",
    options: ["size()", "len()", "length", "count()"],
    answer: 2
  }
];


const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const scoreEl = document.getElementById('score');

let score = 0;
let currentIndex = 0;

function loadQuestion(){
    const questionObj = quizQuestions[currentIndex];
     questionEl.textContent = questionObj.question;


    optionsEl.innerHTML = '';
    questionObj.options.forEach((option,index) => {
         const btn = document.createElement('button');
         btn.textContent = option;
         btn.onclick= () => checkAnswer(index);
         btn.classList
         optionsEl.appendChild(btn)

    })
}

function checkAnswer(selectedIndex){
    if(selectedIndex === quizQuestions[currentIndex].answer){
        score++
    }
    currentIndex++;
    if(currentIndex < quizQuestions.length){
        loadQuestion()
    }else{
        endQuiz()
    }
}

function endQuiz(){
    questionEl.textContent ='Quiz Finished!';
    optionsEl.innerHTML ='';
    scoreEl.textContent =`Your score is ${score}/${quizQuestions.length}`
}


loadQuestion()