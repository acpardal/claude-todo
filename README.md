# Simple Todo List CLI

A lightweight command-line todo list application built with Node.js.

## Features

- ✅ Add new tasks
- 📋 List all tasks
- ✓ Mark tasks as complete
- 🗑️ Delete tasks
- 🧹 Clear all tasks
- 💾 Persistent storage (saves to `todos.json`)

## Installation

1. Clone this repository
2. Navigate to the project directory
3. Run the todo app using Node.js

## Usage

### Add a new todo
```bash
node todo.js add "Buy groceries"
node todo.js add "Finish homework"
```

### List all todos
```bash
node todo.js list
```

### Mark a todo as complete
```bash
node todo.js complete 1
```

### Delete a todo
```bash
node todo.js delete 2
```

### Clear all todos
```bash
node todo.js clear
```

### Show help
```bash
node todo.js help
```

## Data Storage

Todos are stored in a `todos.json` file in the same directory as the application. This file is automatically created when you add your first todo.

## Requirements

- Node.js (v12 or higher)

## License

MIT
