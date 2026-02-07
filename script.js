// Task Class
class TodoApp {
    constructor() {
        this.todos = JSON.parse(localStorage.getItem('sleek_todos')) || [];
        this.editIndex = null;
        
        // Elements
        this.todoInput = document.getElementById('todo-input');
        this.addBtn = document.getElementById('add-btn');
        this.todoList = document.getElementById('todo-list');
        this.taskCounter = document.getElementById('task-counter');
        this.emptyState = document.getElementById('empty-state');
        
        // Modal Elements
        this.editModal = document.getElementById('edit-modal');
        this.editInput = document.getElementById('edit-input');
        this.saveEditBtn = document.getElementById('save-edit');
        this.cancelEditBtn = document.getElementById('cancel-edit');

        this.init();
    }

    init() {
        // Event Listeners
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });

        this.saveEditBtn.addEventListener('click', () => this.saveEdit());
        this.cancelEditBtn.addEventListener('click', () => this.closeModal());
        
        this.render();
    }

    saveToStorage() {
        localStorage.setItem('sleek_todos', JSON.stringify(this.todos));
    }

    addTodo() {
        const text = this.todoInput.value.trim();
        if (text) {
            this.todos.unshift({
                text,
                completed: false,
                id: Date.now()
            });
            this.todoInput.value = '';
            this.saveToStorage();
            this.render();
        }
    }

    toggleTodo(id) {
        this.todos = this.todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        this.saveToStorage();
        this.render();
    }

    deleteTodo(id) {
        // Find index for removal animation if we had more complex logic, 
        // but for now simple filter is fine
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.saveToStorage();
        this.render();
    }

    openEditModal(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            this.editIndex = id;
            this.editInput.value = todo.text;
            this.editModal.classList.add('active');
            setTimeout(() => this.editInput.focus(), 100);
        }
    }

    saveEdit() {
        const newText = this.editInput.value.trim();
        if (newText && this.editIndex !== null) {
            this.todos = this.todos.map(todo => 
                todo.id === this.editIndex ? { ...todo, text: newText } : todo
            );
            this.saveToStorage();
            this.closeModal();
            this.render();
        }
    }

    closeModal() {
        this.editModal.classList.remove('active');
        this.editIndex = null;
    }

    updateStats() {
        const remaining = this.todos.filter(t => !t.completed).length;
        this.taskCounter.textContent = `${remaining} task${remaining === 1 ? '' : 's'} remaining`;
        
        if (this.todos.length === 0) {
            this.emptyState.style.display = 'block';
            this.todoList.style.display = 'none';
        } else {
            this.emptyState.style.display = 'none';
            this.todoList.style.display = 'block';
        }
    }

    render() {
        this.todoList.innerHTML = '';
        
        this.todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <div class="checkbox" onclick="app.toggleTodo(${todo.id})">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div class="task-text" onclick="app.toggleTodo(${todo.id})">${this.escapeHtml(todo.text)}</div>
                <div class="actions">
                    <button class="action-btn edit" onclick="app.openEditModal(${todo.id})" title="Edit">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                    </button>
                    <button class="action-btn delete" onclick="app.deleteTodo(${todo.id})" title="Delete">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                </div>
            `;
            
            this.todoList.appendChild(li);
        });

        this.updateStats();
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

const app = new TodoApp();
