// Game constants
const GRID_SIZE = 20; // Size of each grid cell in pixels
const BOARD_SIZE = 400; // Size of the game board in pixels
const GRID_WIDTH = BOARD_SIZE / GRID_SIZE; // Number of grid cells horizontally
const GRID_HEIGHT = BOARD_SIZE / GRID_SIZE; // Number of grid cells vertically
const GAME_SPEED = 150; // Milliseconds between game updates

// Game variables
let snake = [];
let direction = 'right';
let nextDirection = 'right';
let food = null;
let task = null;
let gameInterval = null;
let gameRunning = false;
let totalCalories = 0;
let gameCalories = 0;
let foodLog = [];

// Food and task types
const foodTypes = [
  { emoji: '🍔', calories: 300, name: 'Burger' },
  { emoji: '🍕', calories: 250, name: 'Pizza' },
  { emoji: '🍟', calories: 200, name: 'Fries' },
  { emoji: '🍩', calories: 150, name: 'Donut' },
  { emoji: '🍎', calories: 80, name: 'Apple' },
  { emoji: '🥗', calories: 100, name: 'Salad' },
];

const taskTypes = [
  { emoji: '🚶', caloriesBurned: 100, name: 'Walking' },
  { emoji: '💧', caloriesBurned: 50, name: 'Drinking Water' },
  { emoji: '🧘', caloriesBurned: 150, name: 'Exercise' },
  { emoji: '🏃', caloriesBurned: 200, name: 'Running' },
];

// Health tips
const healthTips = [
  'Remember to stay hydrated throughout the day!',
  'Try to take a short walk after meals to aid digestion.',
  'Aim for at least 7-8 hours of sleep each night.',
  'Include colorful vegetables in your meals for essential nutrients.',
  'Take short breaks from screen time to reduce eye strain.',
  'Practice mindful eating by savoring each bite.',
  'Avoid late-night snacking for better sleep quality.',
  'Regular stretching can help reduce stress and improve flexibility.',
];

// DOM elements - Get elements only if they exist on the current page
const gameBoard = document.getElementById('game-board');
const startGameBtn = document.getElementById('startGameBtn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const foodNameInput = document.getElementById('food-name');
const caloriesInput = document.getElementById('calories');
const foodCategorySelect = document.getElementById('food-category');
const addFoodBtn = document.getElementById('add-food');
const loggedFoodList = document.getElementById('logged-food');
const totalCaloriesDisplay = document.getElementById('total-calories');
const gameCaloriesDisplay = document.getElementById('game-calories');
const healthStatusDisplay = document.getElementById('health-status');
const currentTipDisplay = document.getElementById('current-tip');
const nextTipBtn = document.getElementById('next-tip');
const clearLogBtn = document.getElementById('clear-log');
const calorieProgressBar = document.getElementById('calorie-progress');
const calorieGoalDisplay = document.getElementById('calorie-goal');

// Initialize the game
function initGame() {
  // Clear the game board
  gameBoard.innerHTML = '';
  
  // Add grid overlay with dots for better visual appearance
  const gridOverlay = document.createElement('div');
  gridOverlay.classList.add('grid-overlay');
  gameBoard.appendChild(gridOverlay);
  
  // Create the grid cells
  for (let i = 0; i < GRID_WIDTH * GRID_HEIGHT; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    
    // Add dots to the cells for better visual appearance
    const dot = document.createElement('div');
    dot.classList.add('cell-dot');
    cell.appendChild(dot);
    
    gameBoard.appendChild(cell);
  }
  
  // Initialize snake at the center of the board
  const startX = Math.floor(GRID_WIDTH / 2);
  const startY = Math.floor(GRID_HEIGHT / 2);
  
  snake = [
    { x: startX, y: startY },
    { x: startX - 1, y: startY },
    { x: startX - 2, y: startY }
  ];
  
  // Set initial direction
  direction = 'right';
  nextDirection = 'right';
  
  // Reset game variables
  gameCalories = 0;
  updateGameCalories();
  
  // Create initial food and task
  createFood();
  createTask();
  
  // Render the initial state
  renderGame();
}

// Start the game
function startGame() {
  if (!gameRunning) {
    initGame();
    gameRunning = true;
    gameInterval = setInterval(updateGame, GAME_SPEED);
    startGameBtn.textContent = 'Game Running';
    pauseBtn.textContent = 'Pause';
  }
}

// Pause the game
function togglePause() {
  if (gameRunning) {
    clearInterval(gameInterval);
    gameRunning = false;
    pauseBtn.textContent = 'Resume';
  } else {
    gameInterval = setInterval(updateGame, GAME_SPEED);
    gameRunning = true;
    pauseBtn.textContent = 'Pause';
  }
}

// Reset the game
function resetGame() {
  clearInterval(gameInterval);
  gameRunning = false;
  startGameBtn.textContent = 'Start Playing';
  pauseBtn.textContent = 'Pause';
  initGame();
}

// Update the game state
function updateGame() {
  // Update direction
  direction = nextDirection;
  
  // Get the current head position
  const head = { ...snake[0] };
  
  // Update the head position based on the direction
  switch (direction) {
    case 'up':
      head.y -= 1;
      break;
    case 'down':
      head.y += 1;
      break;
    case 'left':
      head.x -= 1;
      break;
    case 'right':
      head.x += 1;
      break;
  }
  
  // Check for collisions with walls
  if (head.x < 0 || head.x >= GRID_WIDTH || head.y < 0 || head.y >= GRID_HEIGHT) {
    gameOver();
    return;
  }
  
  // Check for collisions with self
  for (let i = 0; i < snake.length; i++) {
    if (snake[i].x === head.x && snake[i].y === head.y) {
      gameOver();
      return;
    }
  }
  
  // Check for food collision
  if (food && head.x === food.x && head.y === food.y) {
    // Eat food
    gameCalories += food.calories;
    updateGameCalories();
    createFood();
  } else if (task && head.x === task.x && head.y === task.y) {
    // Complete task
    gameCalories = Math.max(0, gameCalories - task.caloriesBurned);
    updateGameCalories();
    createTask();
  } else {
    // Remove the tail if no food was eaten
    snake.pop();
  }
  
  // Add the new head
  snake.unshift(head);
  
  // Render the updated game state
  renderGame();
}

// Create food at a random position
function createFood() {
  const randomFoodType = foodTypes[Math.floor(Math.random() * foodTypes.length)];
  
  // Find a position that doesn't overlap with the snake
  let position = getRandomPosition();
  while (isPositionOccupied(position)) {
    position = getRandomPosition();
  }
  
  food = {
    x: position.x,
    y: position.y,
    type: randomFoodType
  };
}

// Create task at a random position
function createTask() {
  const randomTaskType = taskTypes[Math.floor(Math.random() * taskTypes.length)];
  
  // Find a position that doesn't overlap with the snake or food
  let position = getRandomPosition();
  while (isPositionOccupied(position) || (food && position.x === food.x && position.y === food.y)) {
    position = getRandomPosition();
  }
  
  task = {
    x: position.x,
    y: position.y,
    type: randomTaskType
  };
}

// Get a random position on the game board
function getRandomPosition() {
  return {
    x: Math.floor(Math.random() * GRID_WIDTH),
    y: Math.floor(Math.random() * GRID_HEIGHT)
  };
}

// Check if a position is occupied by the snake
function isPositionOccupied(position) {
  return snake.some(segment => segment.x === position.x && segment.y === position.y);
}

// Render the game state
function renderGame() {
  // Clear the game board
  gameBoard.innerHTML = '';
  
  // Render the snake
  snake.forEach((segment, index) => {
    const snakeElement = document.createElement('div');
    snakeElement.className = 'snake-body';
    if (index === 0) {
      snakeElement.classList.add('snake-head');
    }
    
    // Set the position
    snakeElement.style.left = `${segment.x * GRID_SIZE}px`;
    snakeElement.style.top = `${segment.y * GRID_SIZE}px`;
    
    // Set the color based on calories
    const healthColor = getHealthColor();
    snakeElement.style.backgroundColor = healthColor;
    
    gameBoard.appendChild(snakeElement);
  });
  
  // Render the food
  if (food) {
    const foodElement = document.createElement('div');
    foodElement.className = 'food-dot';
    foodElement.style.left = `${food.x * GRID_SIZE}px`;
    foodElement.style.top = `${food.y * GRID_SIZE}px`;
    foodElement.textContent = food.type.emoji;
    gameBoard.appendChild(foodElement);
  }
  
  // Render the task
  if (task) {
    const taskElement = document.createElement('div');
    taskElement.className = 'task-dot';
    taskElement.style.left = `${task.x * GRID_SIZE}px`;
    taskElement.style.top = `${task.y * GRID_SIZE}px`;
    taskElement.textContent = task.type.emoji;
    gameBoard.appendChild(taskElement);
  }
}

// Get the health color based on calories
function getHealthColor() {
  // Define thresholds for color changes
  const lowCalories = 300;
  const mediumCalories = 600;
  const highCalories = 900;
  
  if (gameCalories <= lowCalories) {
    // Green (healthy)
    return '#4CAF50';
  } else if (gameCalories <= mediumCalories) {
    // Yellow (caution)
    return '#FFC107';
  } else if (gameCalories <= highCalories) {
    // Orange (warning)
    return '#FF9800';
  } else {
    // Red (danger)
    return '#F44336';
  }
}

// Update the health status display
function updateHealthStatus() {
  if (gameCalories <= 300) {
    healthStatusDisplay.textContent = 'Healthy';
    healthStatusDisplay.style.color = '#4CAF50';
  } else if (gameCalories <= 600) {
    healthStatusDisplay.textContent = 'Caution';
    healthStatusDisplay.style.color = '#FFC107';
  } else if (gameCalories <= 900) {
    healthStatusDisplay.textContent = 'Warning';
    healthStatusDisplay.style.color = '#FF9800';
  } else {
    healthStatusDisplay.textContent = 'Danger';
    healthStatusDisplay.style.color = '#F44336';
  }
}

// Update the game calories display
function updateGameCalories() {
  gameCaloriesDisplay.textContent = gameCalories;
  updateHealthStatus();
}

// Game over
function gameOver() {
  clearInterval(gameInterval);
  gameRunning = false;
  alert(`Game Over! Your final calorie count was ${gameCalories}.`);
  startGameBtn.textContent = 'Start Playing';
}

// Add food to the log
function addFoodToLog() {
  const foodName = foodNameInput.value.trim();
  const calories = parseInt(caloriesInput.value);
  const category = foodCategorySelect ? foodCategorySelect.value : 'uncategorized';
  
  if (foodName && !isNaN(calories) && calories > 0) {
    // Add to the food log
    const foodItem = { 
      name: foodName, 
      calories: calories, 
      category: category,
      date: new Date().toISOString()
    };
    
    // Get existing food log from local storage
    const storedFoodLog = JSON.parse(localStorage.getItem('foodLog') || '[]');
    storedFoodLog.push(foodItem);
    
    // Update local storage
    localStorage.setItem('foodLog', JSON.stringify(storedFoodLog));
    
    // Update the in-memory food log
    foodLog = storedFoodLog;
    
    // Update the total calories
    totalCalories += calories;
    localStorage.setItem('totalCalories', totalCalories.toString());
    
    // Update the display
    updateFoodLogDisplay();
    
    // Clear the inputs
    foodNameInput.value = '';
    caloriesInput.value = '';
  }
}

// Update the food log display
function updateFoodLogDisplay() {
  if (!loggedFoodList || !totalCaloriesDisplay) return;
  
  // Clear the current list
  loggedFoodList.innerHTML = '';
  
  // Update the total calories display
  totalCaloriesDisplay.textContent = totalCalories;
  
  // Add each food item to the list
  foodLog.forEach(item => {
    const listItem = document.createElement('li');
    listItem.innerHTML = `<span>${item.name}</span><span>${item.category || 'uncategorized'}</span><span>${item.calories} calories</span>`;
    loggedFoodList.appendChild(listItem);
  });
  
  // Update progress bar if it exists
  if (calorieProgressBar && calorieGoalDisplay) {
    const calorieGoal = parseInt(calorieGoalDisplay.textContent) || 2000;
    const percentage = Math.min((totalCalories / calorieGoal) * 100, 100);
    calorieProgressBar.style.width = `${percentage}%`;
    
    // Change color based on percentage
    if (percentage < 50) {
      calorieProgressBar.style.backgroundColor = '#4CAF50'; // Green
    } else if (percentage < 75) {
      calorieProgressBar.style.backgroundColor = '#FFC107'; // Yellow
    } else if (percentage < 90) {
      calorieProgressBar.style.backgroundColor = '#FF9800'; // Orange
    } else {
      calorieProgressBar.style.backgroundColor = '#F44336'; // Red
    }
  }
}

// Clear the food log
function clearFoodLog() {
  if (confirm('Are you sure you want to clear your food log?')) {
    // Clear the food log
    foodLog = [];
    totalCalories = 0;
    
    // Update local storage
    localStorage.setItem('foodLog', JSON.stringify([]));
    localStorage.setItem('totalCalories', '0');
    
    // Update the display
    updateFoodLogDisplay();
  }
}

// Show a random health tip
function showRandomTip() {
  const randomIndex = Math.floor(Math.random() * healthTips.length);
  currentTipDisplay.textContent = healthTips[randomIndex];
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Determine which page we're on
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  // Show a random health tip if the element exists
  if (currentTipDisplay) {
    showRandomTip();
  }
  
  // Initialize local storage for food log if it doesn't exist
  if (!localStorage.getItem('foodLog')) {
    localStorage.setItem('foodLog', JSON.stringify([]));
  }
  
  if (!localStorage.getItem('totalCalories')) {
    localStorage.setItem('totalCalories', '0');
  }
  
  // Load food log from local storage
  foodLog = JSON.parse(localStorage.getItem('foodLog') || '[]');
  totalCalories = parseInt(localStorage.getItem('totalCalories') || '0');
  
  // Update displays based on the current page
  if (currentPage === 'game.html') {
    // Initialize the game board without starting the game
    if (gameBoard) {
      initGame();
      gameRunning = false; // Ensure game is not running until Start button is clicked
    }
    
    // Add game-specific event listeners
    if (startGameBtn) startGameBtn.addEventListener('click', startGame);
    if (pauseBtn) pauseBtn.addEventListener('click', togglePause);
    if (resetBtn) resetBtn.addEventListener('click', resetGame);
  } 
  else if (currentPage === 'food-log.html') {
    // Add food log specific event listeners
    if (addFoodBtn) addFoodBtn.addEventListener('click', addFoodToLog);
    if (clearLogBtn) clearLogBtn.addEventListener('click', clearFoodLog);
    
    // Update the food log display
    updateFoodLogDisplay();
  }
  
  // Common event listeners for all pages
  if (nextTipBtn) nextTipBtn.addEventListener('click', showRandomTip);
  
  // Keyboard controls
  document.addEventListener('keydown', (event) => {
    if (!gameRunning) return;
    
    switch (event.key) {
      case 'ArrowUp':
        if (direction !== 'down') nextDirection = 'up';
        break;
      case 'ArrowDown':
        if (direction !== 'up') nextDirection = 'down';
        break;
      case 'ArrowLeft':
        if (direction !== 'right') nextDirection = 'left';
        break;
      case 'ArrowRight':
        if (direction !== 'left') nextDirection = 'right';
        break;
    }
  });
});