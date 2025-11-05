#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const TODO_FILE = path.join(__dirname, 'todos.json');

// Initialize todos file if it doesn't exist
function initTodos() {
  if (!fs.existsSync(TODO_FILE)) {
    fs.writeFileSync(TODO_FILE, JSON.stringify([], null, 2));
  }
}

// Read todos from file
function readTodos() {
  initTodos();
  const data = fs.readFileSync(TODO_FILE, 'utf8');
  return JSON.parse(data);
}

// Write todos to file
function writeTodos(todos) {
  fs.writeFileSync(TODO_FILE, JSON.stringify(todos, null, 2));
}

// Add a new todo
function addTodo(task) {
  const todos = readTodos();
  const newTodo = {
    id: Date.now(),
    task: task,
    completed: false,
    createdAt: new Date().toISOString()
  };
  todos.push(newTodo);
  writeTodos(todos);
  console.log(`✓ Added: "${task}"`);
}

// List all todos
function listTodos() {
  const todos = readTodos();

  if (todos.length === 0) {
    console.log('No todos yet! Add one with: node todo.js add "your task"');
    return;
  }

  console.log('\n📋 Your Todos:\n');
  todos.forEach((todo, index) => {
    const status = todo.completed ? '✓' : ' ';
    const strikethrough = todo.completed ? '\x1b[9m' : '';
    const reset = '\x1b[0m';
    console.log(`${index + 1}. [${status}] ${strikethrough}${todo.task}${reset}`);
  });
  console.log('');
}

// Mark todo as complete
function completeTodo(index) {
  const todos = readTodos();
  const todoIndex = parseInt(index) - 1;

  if (todoIndex < 0 || todoIndex >= todos.length) {
    console.log('❌ Invalid todo number');
    return;
  }

  todos[todoIndex].completed = true;
  writeTodos(todos);
  console.log(`✓ Completed: "${todos[todoIndex].task}"`);
}

// Delete a todo
function deleteTodo(index) {
  const todos = readTodos();
  const todoIndex = parseInt(index) - 1;

  if (todoIndex < 0 || todoIndex >= todos.length) {
    console.log('❌ Invalid todo number');
    return;
  }

  const deleted = todos.splice(todoIndex, 1)[0];
  writeTodos(todos);
  console.log(`🗑️  Deleted: "${deleted.task}"`);
}

// Clear all todos
function clearTodos() {
  writeTodos([]);
  console.log('✓ All todos cleared!');
}

// Show help
function showHelp() {
  console.log(`
📝 Simple Todo List CLI

Usage:
  node todo.js <command> [arguments]

Commands:
  add <task>       Add a new todo
  list             List all todos
  complete <num>   Mark a todo as complete
  delete <num>     Delete a todo
  clear            Clear all todos
  help             Show this help message

Examples:
  node todo.js add "Buy groceries"
  node todo.js list
  node todo.js complete 1
  node todo.js delete 2
  node todo.js clear
  `);
}

// Main CLI handler
function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  switch (command) {
    case 'add':
      const task = args.slice(1).join(' ');
      if (!task) {
        console.log('❌ Please provide a task: node todo.js add "your task"');
      } else {
        addTodo(task);
      }
      break;

    case 'list':
      listTodos();
      break;

    case 'complete':
      if (!args[1]) {
        console.log('❌ Please provide a todo number: node todo.js complete <num>');
      } else {
        completeTodo(args[1]);
      }
      break;

    case 'delete':
      if (!args[1]) {
        console.log('❌ Please provide a todo number: node todo.js delete <num>');
      } else {
        deleteTodo(args[1]);
      }
      break;

    case 'clear':
      clearTodos();
      break;

    case 'help':
    default:
      showHelp();
      break;
  }
}

// Run the CLI
main();
