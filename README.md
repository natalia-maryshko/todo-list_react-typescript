# 📝 ToDo List App

A responsive ToDo List built with React + TypeScript.
Users can add, edit, delete, and toggle tasks, with data loaded from a server.
The application uses React’s built-in useState hook to manage the ToDo list state.
Tasks are fetched from a remote server using fetch inside a useEffect hook and stored locally in the component state.
All operations — adding, editing, deleting, and toggling completion — update the local state in real time.

## 🚀 Live Demo  
👉 [View the App on GitHub Pages](https://natalia-maryshko.github.io/todo-list_react-typescript/)

## 🚀 Features

➕ Add new ToDo

✏️ Edit existing ToDo

❌ Delete ToDo

🔁 Toggle Completed / Not Completed

🌐 Fetch ToDos from server

📄 Pagination — tasks are divided into pages for easier navigation

💾 Local State management using useState

📱 Responsive Design with SCSS mixins (@include on-tablet, @include on-desktop)


### 🖥️ Run Locally
git clone https://github.com/natalia-maryshko/todo-list_react-typescript.git
cd todo-list_react-typescript
npm install
npm start
