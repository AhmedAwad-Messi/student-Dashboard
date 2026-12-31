// Theme
const themeButton = document.querySelector("#theme-btn");
const savedTheme = localStorage.getItem("student-dashboard:theme");
const deviceTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
  ? "dark"
  : "light";

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent =
    theme === "dark" ? "Switch to light" : "Switch to dark";
};

applyTheme(
  savedTheme === "dark" || savedTheme === "light" ? savedTheme : deviceTheme,
);

themeButton.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("student-dashboard:theme", nextTheme);
});

// Name
const greeting = document.querySelector("#greeting");
const nameForm = document.querySelector("#name-form");
const nameInput = document.querySelector("#name-input");
const forgetNameButton = document.querySelector("#forget-name-btn");

const showGreeting = () => {
  const savedName = localStorage.getItem("student-dashboard:name");
  greeting.textContent = savedName
    ? `Welcome back, ${savedName}!`
    : "Welcome, student!";
};

showGreeting();

nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) return;
  localStorage.setItem("student-dashboard:name", name);
  nameInput.value = "";
  showGreeting();
});

forgetNameButton.addEventListener("click", () => {
  if (!localStorage.getItem("student-dashboard:name")) return;
  if (!window.confirm("Forget your saved name?")) return;
  localStorage.removeItem("student-dashboard:name");
  showGreeting();
});

// Storage Helpers
const loadJSON = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
};

const saveJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Could not save data.", error);
  }
};

// Tasks
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskMessage = document.querySelector("#task-message");

let tasks = loadJSON("student-dashboard:tasks", []);
if (!Array.isArray(tasks)) tasks = [];

const filterButtons = document.querySelectorAll(".filter-btn");

const getFilterFromUrl = () => {
  const filter = new URLSearchParams(window.location.search).get("filter");
  return filter === "pending" || filter === "done" ? filter : "all";
};

let currentFilter = getFilterFromUrl();

const renderTasks = () => {
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "pending") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  taskList.replaceChildren();

  if (tasks.length === 0) {
    taskMessage.textContent = "No tasks yet.";
  } else if (visibleTasks.length === 0) {
    taskMessage.textContent = "No tasks in this view.";
  } else {
    taskMessage.textContent = "";
  }

  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    if (task.done) item.classList.add("done");

    const text = document.createElement("span");
    text.textContent = task.text;

    const toggleButton = document.createElement("button");
    toggleButton.type = "button";
    toggleButton.textContent = task.done ? "Undo" : "Done";
    toggleButton.addEventListener("click", () => {
      tasks = tasks.map((itemTask) =>
        itemTask.id === task.id
          ? { ...itemTask, done: !itemTask.done }
          : itemTask,
      );
      saveJSON("student-dashboard:tasks", tasks);
      renderTasks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((itemTask) => itemTask.id !== task.id);
      saveJSON("student-dashboard:tasks", tasks);
      renderTasks();
    });

    item.append(text, toggleButton, deleteButton);
    taskList.append(item);
  });
};

// URL Filter
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    const url = new URL(window.location.href);
    url.searchParams.set("filter", currentFilter);
    window.history.replaceState(null, "", url);
    renderTasks();
  });
});

renderTasks();

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  tasks = [...tasks, { id: Date.now(), text, done: false }];
  saveJSON("student-dashboard:tasks", tasks);
  taskInput.value = "";
  renderTasks();
});

// Live Clock
const clock = document.querySelector("#clock");

const updateClock = () => {
  clock.textContent = new Date().toLocaleTimeString();
};

updateClock();
const clockTimer = setInterval(updateClock, 1000);

// Offline Banner
const offlineBanner = document.querySelector("#offline-banner");

const updateOnlineStatus = () => {
  offlineBanner.hidden = navigator.onLine;
};

updateOnlineStatus();
window.addEventListener("online", updateOnlineStatus);
window.addEventListener("offline", updateOnlineStatus);
