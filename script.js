const quizData = {
  "Грузинская кухня": {
    100: {
      question: "Какое блюдо готовится из теста и мяса, похоже на пельмени?",
      answers: ["Хачапури", "Лобио", "Хинкали"],
      correct: "Хинкали"
    },
    200: {
      question: "Из чего готовят «чурчхелу»?",
      answers: ["из орехов", "из инжира", "из винограда"],
      correct: "из орехов"
    },
    300: {
      question: "Какое мясо используют для приготовления «харчо»?",
      answers: ["говядина", "баранина", "свинина"],
      correct: "говядина"
    },
    400: {
      question: "Что на грузинском языке означает название блюда «оджахури»?",
      answers: ["Новое блюдо", "Семейное блюдо", "Вкусное блюдо"],
      correct: "Семейное блюдо"
    },
    500: {
      question: "К какой категории блюд относится «сацебели»?",
      answers: ["К соусам", "К гарнирам", "К основным блюдам"],
      correct: "К соусам"
    }
  },
  "Страны": {
    100: {
      question: "Какая страна самая большая по площади?",
      answers: ["Канада", "Россия", "Китай"],
      correct: "Россия"
    },
    200: {
      question: "Какой континент включает наибольшее количество стран?",
      answers: ["Африка", "Европа", "Азия"],
      correct: "Африка"
    },
    300: {
      question: "Столицей какой страны является Бразилиа?",
      answers: ["Аргентина", "Бразилия", "Перу"],
      correct: "Бразилия"
    },
    400: {
      question: "Какой океан омывает Японию с востока?",
      answers: ["Атлантический", "Индийский", "Тихий"],
      correct: "Тихий"
    },
    500: {
      question: "Какая страна имеет самую большую численность населения?",
      answers: ["Индия", "Китай", "США"],
      correct: "Китай"
    }
  },
  "Танки": {
    100: {
      question: "Какой танк является основным боевым танком США?",
      answers: ["Т-90", "M1 Abrams", "Leopard 2"],
      correct: "M1 Abrams"
    },
    200: {
      question: "Какой танк используется армией Германии?",
      answers: ["Leopard 2", "Challenger 2", "T-80"],
      correct: "Leopard 2"
    },
    300: {
      question: "Какой советский танк был широко использован во Второй мировой войне?",
      answers: ["Т-34", "Т-90", "ИС-3"],
      correct: "Т-34"
    },
    400: {
      question: "Какой танк известен как британский основной боевой танк?",
      answers: ["Leclerc", "Challenger 2", "Merkava"],
      correct: "Challenger 2"
    },
    500: {
      question: "Какой из этих танков разработан в Израиле?",
      answers: ["Merkava", "T-72", "Leopard 1"],
      correct: "Merkava"
    }
  },
  "Специи": {
    100: {
      question: "Какая специя получается из рылец цветка крокуса?",
      answers: ["Шафран", "Имбирь", "Куркума"],
      correct: "Шафран"
    },
    200: {
      question: "Какая специя придаёт карри жёлтый цвет?",
      answers: ["Куркума", "Паприка", "Корица"],
      correct: "Куркума"
    },
    300: {
      question: "Какая специя используется в глинтвейне и имеет форму звезды?",
      answers: ["Анис", "Гвоздика", "Кардамон"],
      correct: "Анис"
    },
    400: {
      question: "Какая специя изготавливается из высушенного корня растения?",
      answers: ["Имбирь", "Корица", "Базилик"],
      correct: "Имбирь"
    },
    500: {
      question: "Какая специя производится из высушенных бутонов цветка?",
      answers: ["Гвоздика", "Мускатный орех", "Тимьян"],
      correct: "Гвоздика"
    }
  },
  "Ядерная физика": {
    100: {
      question: "Как называется процесс деления атомного ядра?",
      answers: ["Фотосинтез", "Ядерное деление", "Фузия"],
      correct: "Ядерное деление"
    },
    200: {
      question: "Что является элементарной частицей?",
      answers: ["Протон", "Нейтрон", "Кварк"],
      correct: "Кварк"
    },
    300: {
      question: "Какой элемент используется в ядерных реакторах?",
      answers: ["Уран", "Железо", "Кальций"],
      correct: "Уран"
    },
    400: {
      question: "Какой прибор измеряет радиацию?",
      answers: ["Термометр", "Гейгеров счётчик", "Осциллограф"],
      correct: "Гейгеров счётчик"
    },
    500: {
      question: "Как называется процесс объединения ядер?",
      answers: ["Фузия", "Дифракция", "Радиация"],
      correct: "Фузия"
    }
  }
};



let currentCorrectAnswer = "";
let lastClickedCellId = "";

function showQuestion(category, value) {
  const q = quizData[category][value];
  currentCorrectAnswer = q.correct;
  lastClickedCellId = `${category}-${value}`;

  document.getElementById("question-text").textContent = q.question;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.answers.forEach(answer => {
    const label = document.createElement("label");
    label.innerHTML = `<input type="radio" name="answer" value="${answer}"> ${answer}`;
    answersDiv.appendChild(label);
    answersDiv.appendChild(document.createElement("br"));
  });

  document.getElementById("question-container").style.display = "block";
}

function checkAnswer() {
  const selected = document.querySelector('input[name="answer"]:checked');
  if (!selected) {
    alert("Выберите ответ!");
    return;
  }

  if (selected.value === currentCorrectAnswer) {
    alert("Правильно!");

    if (lastClickedCellId) {
      const cell = document.getElementById(lastClickedCellId);
      cell.textContent = "готово"; 
      cell.style.pointerEvents = "none"; 
      cell.style.backgroundColor = "#ccc"; 
    }
  } else {
    alert("Неправильно. Правильный ответ: " + currentCorrectAnswer);
  }

  document.getElementById("question-container").style.display = "none";
}
