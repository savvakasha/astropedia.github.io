// Getting the next button element
var nextButton = document.getElementById("next");
// Getting the text of the question from DOM
var questionText = document.getElementById("question-text");
// Getting the placeholder for questions and answer from DOM
var questionCard = document.getElementById("question");
// Getting the answers list
var option0 = document.getElementById("option0");
var option1 = document.getElementById("option1");
var option2 = document.getElementById("option2");
// Getting the text in the page that shows in which question user is
var currentQuestion = document.getElementById("current-question");
// Getting the score text that will show users score
var score = document.getElementById("score");
var resultCard = document.getElementById("result");

// Adding the event listener to the next button
nextButton.addEventListener("click", handleClick.bind(this));

// current radio input selected
var currentValue = null;
// score of the user
var totalScore = 0;
// index of the current question
var questionIndex = 0;

// List of questions, answers, and correct answers to those questions
var correctAnswers = [1, 0, 1, 2, 0];
var questions = [
  "Which planet represents love and beauty in astrology?",
  "What's the zodiac sign for a December 5th birthday?",
  "What's the zodiac sign for a February 25th birthday?",
  "Which house represents one’s profession and reputation?",
  "If someone has their moon placement in the 3rd house, which of the following is most likely to be true?",
];
var answers = [
  { 0: "Mars", 1: "Venus", 2: "Jupiter" },
  { 0: "Sagittarius", 1: "Gemini", 2: "Scorpio" },
  { 0: "Aries", 1: "Pisces", 2: "Aquarius" },

  { 0: "5th House", 1: "7th House", 2: "10th House" },
  {
    0: "They need to explore their curiosity to feel emotionally secure.",
    1: "They're naturally good at saving money and making valuable investments.",
    2: "They are charismatic and love being the center of attention.",
  },
];

// Setting the current input value by adding event listener
document.querySelectorAll('input[type="radio"]').forEach((x) =>
  x.addEventListener("click", function () {
    currentValue = x.value;
  })
);

// Load initial question
loadQuestion(0);

function handleClick(name, event) {
  // if nothing selected then return
  if (!currentValue) {
    return;
  }

  // add to score if it is correct answer
  if (currentValue == correctAnswers[questionIndex]) {
    totalScore += 20;
  }

  // adding to question index for the next question
  questionIndex++;

  // Check if it was last question
  if (questionIndex == questions.length) {
    score.innerHTML = totalScore;
    resultCard.style.display = "flex";
    questionCard.style.display = "none";
    return;
  }

  // Loading next questions and answers
  loadQuestion(questionIndex);

  // Resetting the clicked answer
  document
    .querySelectorAll('input[type="radio"]')
    .forEach((x) => (x.checked = false));
  currentValue = null;
}

// Changes the texts after new question
function loadQuestion(i) {
  questionText.innerHTML = questions[i];
  option0.innerHTML = answers[i]["0"];
  option1.innerHTML = answers[i]["1"];
  option2.innerHTML = answers[i]["2"];
  currentQuestion.innerHTML = questionIndex + 1;
}
