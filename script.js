function toggleMenu() {
  document.getElementById('nav-links').classList.toggle('show');
  document.querySelector('.hamburger').classList.toggle('active');
}

document.querySelectorAll('.phish-item').forEach(function(item) {
  item.addEventListener('click', function() {
    document.getElementById('popup-text').textContent = item.getAttribute('data-answer');
    document.getElementById('popup-overlay').classList.add('show');
  });
});

function closePopup() {
  document.getElementById('popup-overlay').classList.remove('show');
}

var checkTexts = {
  'check-length': 'At least 8 characters',
  'check-upper': 'Uppercase letter (A-Z)',
  'check-lower': 'Lowercase letter (a-z)',
  'check-number': 'Number (0-9)',
  'check-special': 'Special character (!@#$%)',
  'check-long': '12+ characters (bonus)'
};

var passwordInput = document.getElementById('password-input');

if (passwordInput) {
  passwordInput.addEventListener('input', function() {
    var password = passwordInput.value;
    var score = 0;

    var hasLength = password.length >= 8;
    var hasUpper = /[A-Z]/.test(password);
    var hasLower = /[a-z]/.test(password);
    var hasNumber = /[0-9]/.test(password);
    var hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    var hasLong = password.length >= 12;

    if (hasLength) score++;
    if (hasUpper) score++;
    if (hasLower) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;
    if (hasLong) score++;

    updateCheck('check-length', hasLength);
    updateCheck('check-upper', hasUpper);
    updateCheck('check-lower', hasLower);
    updateCheck('check-number', hasNumber);
    updateCheck('check-special', hasSpecial);
    updateCheck('check-long', hasLong);

    var bar = document.getElementById('strength-bar');
    var label = document.getElementById('strength-label');

    if (password.length === 0) {
      bar.style.width = '0%';
      bar.style.background = '#1e2030';
      label.textContent = 'Enter a password to check';
      label.style.color = '#8888a0';
    } else if (score <= 2) {
      bar.style.width = '20%';
      bar.style.background = '#ff4444';
      label.textContent = 'WEAK — Easy to hack';
      label.style.color = '#ff4444';
    } else if (score <= 4) {
      bar.style.width = '55%';
      bar.style.background = '#ffaa00';
      label.textContent = 'MEDIUM — Could be better';
      label.style.color = '#ffaa00';
    } else {
      bar.style.width = '100%';
      bar.style.background = '#00ff88';
      label.textContent = 'STRONG — Hard to crack!';
      label.style.color = '#00ff88';
    }
  });
}

function updateCheck(id, passed) {
  var el = document.getElementById(id);
  if (el) {
    if (passed) {
      el.textContent = '✅ ' + checkTexts[id];
      el.className = 'pass';
    } else {
      el.textContent = '❌ ' + checkTexts[id];
      el.className = 'fail';
    }
  }
}

var totalQuestions = 10;
var currentQuestion = 1;
var correctCount = 0;
var wrongCount = 0;

var answers = {
  1: 'c',
  2: 'c',
  3: 'b',
  4: 'b',
  5: 'c',
  6: 'c',
  7: 'c',
  8: 'b',
  9: 'c',
  10: 'b'
};

var explanations = {
  1: 'Never click links in urgent emails. Always go to the official website yourself to check.',
  2: 'Bk9$mP2!xL7@qR is long, random and uses all character types — making it extremely hard to crack.',
  3: '2FA sends a second verification code to your phone or email, adding an extra layer of security.',
  4: 'Random DMs about free prizes are almost always phishing scams designed to steal your personal info.',
  5: 'Changing your password immediately is the first and most important step to secure a compromised account.',
  6: 'Malware stands for malicious software. It includes viruses, ransomware and spyware that damage or steal your data.',
  7: 'Random USB drives can contain malware that automatically installs when plugged in. This is a common hacking technique.',
  8: 'Social engineering is when hackers manipulate human emotions like fear, trust and urgency to trick people into giving up sensitive info.',
  9: 'Software updates often patch security vulnerabilities. Skipping updates leaves your device exposed to known attacks.',
  10: 'Public WiFi is not secure. Hackers can intercept your data on public networks. Never log into sensitive accounts on public WiFi.'
};

var userAnswers = {};

function startQuiz() {
  document.getElementById('quiz-start').style.display = 'none';
  document.getElementById('quiz-progress').style.display = 'block';
  document.getElementById('quiz-container').style.display = 'block';
  document.getElementById('quiz-footer').style.display = 'none';
}

function selectAnswer(question, choice, btn) {
  if (userAnswers[question]) return;

  userAnswers[question] = choice;

  var options = btn.parentElement.querySelectorAll('.q-btn');
  var correctChoice = answers[question];
  var feedbackEl = document.getElementById('feedback' + question);

  options.forEach(function(option) {
    option.disabled = true;
  });

  if (choice === correctChoice) {
    btn.classList.add('correct');
    feedbackEl.style.color = '#00ff88';
    feedbackEl.textContent = 'Correct! ' + explanations[question];
    correctCount++;
  } else {
    btn.classList.add('wrong');
    feedbackEl.style.color = '#ff4444';
    feedbackEl.textContent = 'Wrong. ' + explanations[question];
    wrongCount++;

    var optionLetters = ['a', 'b', 'c', 'd'];
    options.forEach(function(option, index) {
      if (optionLetters[index] === correctChoice) {
        option.classList.add('correct');
      }
    });
  }

  feedbackEl.style.display = 'block';

  if (currentQuestion < totalQuestions) {
    document.getElementById('next-btn').style.display = 'inline-block';
  } else {
    var finishBtn = document.getElementById('next-btn');
    finishBtn.style.display = 'inline-block';
    finishBtn.textContent = 'SEE MY SCORE';
    finishBtn.onclick = submitQuiz;
  }
}

function nextQuestion() {
  document.getElementById('q' + currentQuestion).classList.remove('active-question');
  currentQuestion++;
  document.getElementById('q' + currentQuestion).classList.add('active-question');
  document.getElementById('next-btn').style.display = 'none';
  document.getElementById('progress-current').textContent = currentQuestion;
  document.getElementById('quiz-progress-bar').style.width = (currentQuestion / totalQuestions * 100) + '%';
}

function submitQuiz() {
  var resultTitle = document.getElementById('result-title');
  var resultScore = document.getElementById('result-score');
  var resultStats = document.getElementById('result-stats');
  var resultMessage = document.getElementById('result-message');

  resultScore.textContent = 'You scored ' + correctCount + ' out of ' + totalQuestions;
  resultStats.textContent = correctCount + ' correct — ' + wrongCount + ' wrong';
  resultStats.style.color = '#00b4ff';

  if (correctCount === 10) {
    resultTitle.textContent = 'PERFECT SCORE!';
    resultMessage.textContent = 'You are a cyber security expert! Your online safety knowledge is top tier.';
    resultTitle.style.color = '#00ff88';
  } else if (correctCount >= 7) {
    resultTitle.textContent = 'GREAT JOB!';
    resultMessage.textContent = 'You really know your stuff! Just a few areas to brush up on.';
    resultTitle.style.color = '#00ff88';
  } else if (correctCount >= 4) {
    resultTitle.textContent = 'NOT BAD!';
    resultMessage.textContent = 'You know some basics but there is still room to improve. Stay alert online!';
    resultTitle.style.color = '#ffaa00';
  } else {
    resultTitle.textContent = 'NEEDS IMPROVEMENT';
    resultMessage.textContent = 'You might be vulnerable to cyber attacks. Go through the website again and learn how to stay safe!';
    resultTitle.style.color = '#ff4444';
  }

  document.getElementById('quiz-container').style.display = 'none';
  document.getElementById('quiz-progress').style.display = 'none';
  document.getElementById('next-btn').style.display = 'none';
  document.getElementById('quiz-result').style.display = 'block';
}

function restartQuiz() {
  userAnswers = {};
  currentQuestion = 1;
  correctCount = 0;
  wrongCount = 0;

  for (var i = 1; i <= totalQuestions; i++) {
    var question = document.getElementById('q' + i);
    var buttons = question.querySelectorAll('.q-btn');
    var feedback = document.getElementById('feedback' + i);

    question.classList.remove('active-question');

    buttons.forEach(function(btn) {
      btn.disabled = false;
      btn.classList.remove('selected', 'correct', 'wrong');
    });

    feedback.style.display = 'none';
    feedback.textContent = '';
  }

  document.getElementById('q1').classList.add('active-question');
  document.getElementById('quiz-start').style.display = 'none';
  document.getElementById('quiz-container').style.display = 'block';
  document.getElementById('quiz-progress').style.display = 'block';
  document.getElementById('quiz-result').style.display = 'none';
  document.getElementById('next-btn').style.display = 'none';
  document.getElementById('next-btn').textContent = 'NEXT QUESTION';
  document.getElementById('next-btn').onclick = nextQuestion;
  document.getElementById('progress-current').textContent = '1';
  document.getElementById('quiz-progress-bar').style.width = '10%';
  document.getElementById('quiz-footer').style.display = 'none';
}