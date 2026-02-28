// https://opentdb.com/api.php?amount=10&category=18


const questionText = document.getElementById('question');
const buttons = document.getElementById('answer-btns');
const nextBtn = document.getElementById('next-btn');
const _correctScore = document.getElementById('correct-score');
const _totalQuestion = document.getElementById('total-question');
const restartBtn = document.getElementById('restart-btn');

let correctAnswer = "", correctScore = askedCount = 0, totalQuestion = 10 ;

document.addEventListener('DOMContentLoaded', () => {
  startQuiz();

  _totalQuestion.textContent = totalQuestion;
  _correctScore.textContent = correctScore;

})

 async function startQuiz(){
    const APIUrl = 'https://opentdb.com/api.php?amount=1&type=multiple';
    const result = await fetch(`${APIUrl}`);
    const data = await result.json();
    
    showQuestion(data.results[0]);
}

// display questions and answers option
  function showQuestion(data){
   correctAnswer = data.correct_answer;
    let incorrectAnswer = data.incorrect_answers;

    //correct answers insertion
    let optionButton = [...incorrectAnswer];
    optionButton.splice(Math.floor(Math.random() * (incorrectAnswer.length * 1)), 0, correctAnswer);

    //updating of question and category text
    questionText.innerHTML = `${data.question} <br> <span class="category"> ${data.category} </span>`;

    buttons.innerHTML = optionButton.map((option) => 
        `<button class="btn">${option}</button>`
    ).join("");

    selectOption();
  }

function selectOption() {
  const allButtons = buttons.querySelectorAll('.btn');

  allButtons.forEach((option) => {
    option.addEventListener('click', () => {
          // Find if there's an already 'selected' button and reset it
      const activeOption = buttons.querySelector('.selected');
        if (activeOption) {
            activeOption.classList.remove('selected');
        }
            
          // Highlight the clicked button
        option.classList.add('selected');

        nextBtn.style.display = "block";

        checkAnswer(option);
          
      });
  });
}

function checkAnswer(selectedOptionElement) {
  const allButtons = buttons.querySelectorAll('.btn');

  // 1. Loop through all buttons to show feedback
  allButtons.forEach(btn => {
    btn.disabled = true; // Stop further clicks

    // Always show the correct answer in green
    if (btn.textContent === correctAnswer) {
      btn.classList.add('correct-border');
    }

    // If THIS specific button was the user's choice and it's wrong, make it red
    // Note: We are comparing the actual HTML Elements here
    if (btn === selectedOptionElement && btn.textContent !== correctAnswer) {
      btn.classList.add('incorrect-border');
    }
  });

  // 2. Update Score (using the text of the selected element)
  if (selectedOptionElement.textContent === correctAnswer) {
    correctScore++;
    _correctScore.textContent = correctScore;
  }
  // 3. Show Navigation
  nextBtn.style.display = "block";
}

nextBtn.addEventListener('click', () => {
    askedCount++;
    
    if (askedCount < totalQuestion) {
        nextBtn.style.display = "none";
        startQuiz(); 
    } else {
        // Trigger the result screen when 10 questions are done
        showResult();
    }
});

function showResult() {
    questionText.innerHTML = `Quiz Over! <br> Final Score: ${correctScore} / ${totalQuestion}`;
    buttons.innerHTML = ""; // Clear the answer buttons
    nextBtn.style.display = "none";
    restartBtn.style.display = "block"; // Finally show the restart button
}

restartBtn.addEventListener('click', () => {
    // 1. Reset the logic variables
    correctScore = 0;
    askedCount = 0;
    
    // 2. Reset the UI text
    _correctScore.textContent = 0;
    
    // 3. Toggle buttons and start over
    restartBtn.style.display = "none";

    // restartBtn.style.display = "none";
    startQuiz(); 
});