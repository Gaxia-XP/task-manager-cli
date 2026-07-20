const fs = require('fs');
const path = require('path');

const TASKS_FILE = path.join(__dirname, 'tasks.json');

// Load tasks from file
function loadTasks() {
  if (!fs.existsSync(TASKS_FILE)) {
    return [];
  }
  const data = fs.readFileSync(TASKS_FILE, 'utf8');
  return JSON.parse(data);
}

// Save tasks to file
function saveTasks(tasks) {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
}

// Main CLI logic
const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case 'add':
    const newTask = args.slice(1).join(' ');
    if (!newTask) {
      console.log('Usage: node index.js add "task description"');
    } else {
      const tasks_add = loadTasks();
      tasks_add.push({ text: newTask, done: false });
      saveTasks(tasks_add);
      console.log(`✓ Added: ${newTask}`);
    }
    break;

  case 'done':
    const taskNum = parseInt(args[1]);
    if (!taskNum) {
      console.log('Usage: node index.js done <task-number>');
    } else {
      const tasks_done = loadTasks();
      if (taskNum < 1 || taskNum > tasks_done.length) {
        console.log(`Task ${taskNum} not found`);
      } else {
        tasks_done[taskNum - 1].done = true;
        saveTasks(tasks_done);
        console.log(`✓ Marked as done: ${tasks_done[taskNum - 1].text}`);
      }
    }
    break;

  case 'delete':
    const deleteNum = parseInt(args[1]);
    if (!deleteNum) {
      console.log('Usage: node index.js delete <task-number>');
    } else {
      const tasks_del = loadTasks();
      if (deleteNum < 1 || deleteNum > tasks_del.length) {
        console.log(`Task ${deleteNum} not found`);
      } else {
        const deleted = tasks_del.splice(deleteNum - 1, 1);
        saveTasks(tasks_del);
        console.log(`✓ Deleted: ${deleted[0].text}`);
      }
    }
    break;

  case 'list':
    const tasks = loadTasks();
    if (tasks.length === 0) {
      console.log('No tasks yet. Add one with: node index.js add "your task"');
    } else {
      tasks.forEach((task, i) => {
        const status = task.done ? '✓' : ' ';
        console.log(`[${status}] ${i + 1}. ${task.text}`);
      });
    }
    break;

  case 'stats':
    const tasks_stats = loadTasks();
    const total = tasks_stats.length;
    const done = tasks_stats.filter(t => t.done).length;
    const pending = total - done;

    console.log('Task Statistics:');
    console.log(`  Total: ${total}`);
    console.log(`  Done: ${done}`);
    console.log(`  Pending: ${pending}`);
    break;

  default:
    console.log('Task Manager CLI');
    console.log('Commands:');
    console.log('  add <task>    - Add a new task');
    console.log('  done <num>    - Mark task as done');
    console.log('  delete <num>  - Delete a task');
    console.log('  list          - Show all tasks');
    console.log('  stats         - Show task statistics');
}
