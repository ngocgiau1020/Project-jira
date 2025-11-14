let tasks = [];
let generatedOutput = null; // Biến global để lưu output

function analyzeTasks() {
    const input = document.getElementById('taskInput').value.trim();

    if (!input) {
        alert('Please enter some tasks to analyze.');
        return;
    }

    // Split by lines and filter empty lines
    const taskLines = input.split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);

    if (taskLines.length === 0) {
        alert('Please enter some valid tasks.');
        return;
    }

    // Clear previous tasks
    tasks = [];

    // Process each task
    taskLines.forEach((taskText, index) => {
        const type = classifyTask(taskText);
        tasks.push({
            id: Date.now() + index,
            title: "CS - " + taskText,
            type: type,
            description: ''
        });
    });

    renderTasks();
    showSection('tasksSection');
    showSection('actions');
    hideSection('outputSection');
}

function classifyTask(taskText) {
    return classifyTaskWithAI(taskText);
}

function classifyTaskWithAI(taskText) {
    const text = taskText.toLowerCase().trim();

    // AI-based classification using advanced pattern recognition
    const classification = {
        bug: 0,
        feature: 0,
        improvement: 0,
        task: 0
    };

    // Enhanced keyword analysis with weighted scoring
    const patterns = {
        bug: {
            primary: ['fix', 'bug', 'error', 'issue', 'problem', 'broken', 'crash', 'fail', 'debug'],
            secondary: ['resolve', 'correct', 'repair', 'troubleshoot', 'investigate', 'patch'],
            contextual: ['not working', 'doesn\'t work', 'stops working', 'throws error', 'exception']
        },
        feature: {
            primary: ['add', 'new', 'create', 'implement', 'build', 'develop', 'introduce'],
            secondary: ['feature', 'functionality', 'capability', 'option', 'support'],
            contextual: ['ability to', 'should be able', 'user can', 'allow users']
        },
        improvement: {
            primary: ['improve', 'enhance', 'optimize', 'upgrade', 'refactor', 'better', 'migrate'],
            secondary: ['performance', 'efficiency', 'speed', 'usability', 'experience'],
            contextual: ['make it', 'more efficient', 'faster', 'easier', 'smoother']
        },
        task: {
            primary: ['task', 'do', 'complete', 'finish', 'work on', 'handle'],
            secondary: ['update', 'change', 'modify', 'review', 'check', 'test'],
            contextual: ['need to', 'should', 'must', 'required']
        }
    };

    // Analyze patterns with weighted scoring
    Object.keys(patterns).forEach(type => {
        const pattern = patterns[type];

        // Primary keywords (weight: 3)
        pattern.primary.forEach(keyword => {
            if (text.includes(keyword)) {
                classification[type] += 3;
            }
        });

        // Secondary keywords (weight: 2)
        pattern.secondary.forEach(keyword => {
            if (text.includes(keyword)) {
                classification[type] += 2;
            }
        });

        // Contextual phrases (weight: 4)
        pattern.contextual.forEach(phrase => {
            if (text.includes(phrase)) {
                classification[type] += 4;
            }
        });
    });

    // Advanced semantic analysis
    const semanticAnalysis = analyzeSemanticContext(text);

    // Apply semantic weights
    Object.keys(semanticAnalysis).forEach(type => {
        classification[type] += semanticAnalysis[type];
    });

    // Determine the best classification
    const maxScore = Math.max(...Object.values(classification));
    const bestType = Object.keys(classification).find(key => classification[key] === maxScore);

    // Convert to proper case and return
    switch (bestType) {
        case 'bug': return 'Bug';
        case 'feature': return 'Feature';
        case 'improvement': return 'Improvement';
        default: return 'Task';
    }
}

function analyzeSemanticContext(text) {
    const analysis = {
        bug: 0,
        feature: 0,
        improvement: 0,
        task: 0
    };

    // Negative sentiment analysis (indicates bugs)
    const negativeWords = ['not', 'no', 'never', 'can\'t', 'cannot', 'unable', 'fail', 'wrong'];
    const negativeCount = negativeWords.filter(word => text.includes(word)).length;
    analysis.bug += negativeCount * 2;

    // Action verb analysis
    const actionVerbs = text.match(/\b(add|create|build|make|develop|implement|design)\b/g);
    if (actionVerbs && actionVerbs.length > 0) {
        analysis.feature += actionVerbs.length * 2;
    }

    // Performance/quality indicators
    const qualityWords = ['faster', 'better', 'cleaner', 'smoother', 'efficient', 'optimal'];
    const qualityCount = qualityWords.filter(word => text.includes(word)).length;
    analysis.improvement += qualityCount * 2;

    // Technical terms analysis
    const technicalTerms = ['api', 'database', 'server', 'client', 'frontend', 'backend', 'ui', 'ux'];
    const techCount = technicalTerms.filter(term => text.includes(term)).length;
    if (techCount > 0) {
        // Technical tasks are likely features or improvements
        analysis.feature += techCount;
        analysis.improvement += techCount;
    }

    // Urgency indicators
    const urgentWords = ['urgent', 'critical', 'asap', 'immediately', 'emergency'];
    const urgentCount = urgentWords.filter(word => text.includes(word)).length;
    if (urgentCount > 0) {
        analysis.bug += urgentCount * 3; // Urgent items are often bugs
    }

    // Version/release context
    if (text.includes('version') || text.includes('release') || text.includes('deploy')) {
        analysis.task += 2;
    }

    // User story pattern detection
    if (text.includes('as a') || text.includes('user') || text.includes('customer')) {
        analysis.feature += 2;
    }

    return analysis;
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    const taskCounter = document.getElementById('taskCounter');

    taskCounter.textContent = `${tasks.length} Task${tasks.length !== 1 ? 's' : ''} Found`;

    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item';
        const typeBadgeClass = `type-${task.type.toLowerCase()}`;
        taskItem.innerHTML = `
            <div class="task-header">
                <div class="task-number">Task #${index + 1}</div>
                <div class="task-type-badge ${typeBadgeClass}">${task.type}</div>
                <button type="button" class="delete-task-btn" data-task-index="${index}" title="Delete Task">🗑️</button>
            </div>
            <div class="task-field">
                <label>Title</label>
                <input type="text" value="${escapeHtml(task.title)}" data-task-index="${index}" data-field="title" class="task-title-input">
            </div>
            <div class="task-field">
                <label>Type</label>
                <select class="type-select" data-task-index="${index}" data-field="type">
                    <option value="Bug" ${task.type === 'Bug' ? 'selected' : ''}>🐛 Bug</option>
                    <option value="Feature" ${task.type === 'Feature' ? 'selected' : ''}>⭐ Feature</option>
                    <option value="Improvement" ${task.type === 'Improvement' ? 'selected' : ''}>🚀 Improvement</option>
                    <option value="Task" ${task.type === 'Task' ? 'selected' : ''}>📋 Task</option>
                </select>
            </div>
            <div class="task-field">
                <label>Description</label>
                <div class="rich-text-editor" id="editor-${index}">
                    <div class="editor-toolbar" data-editor-index="${index}">
                        <button type="button" class="editor-btn" data-command="bold" title="Bold"><b>B</b></button>
                        <button type="button" class="editor-btn" data-command="italic" title="Italic"><i>I</i></button>
                        <button type="button" class="editor-btn" data-command="underline" title="Underline"><u>U</u></button>
                        <button type="button" class="editor-btn" data-command="insertUnorderedList" title="Bullet List">• List</button>
                        <button type="button" class="editor-btn" data-command="insertOrderedList" title="Numbered List">1. List</button>
                        <button type="button" class="editor-btn" data-command="createLink" title="Add Link">🔗 Link</button>
                        <button type="button" class="editor-btn" data-command="removeFormat" title="Clear Format">Clear</button>
                    </div>
                    <div class="editor-content" 
                         contenteditable="true" 
                         id="content-${index}"
                         data-editor-index="${index}"
                         placeholder="Add detailed description about this task...">${task.description || ''}</div>
                </div>
            </div>
        `;
        taskList.appendChild(taskItem);
    });
}

function updateTask(index, field, value) {
    if (tasks[index]) {
        tasks[index][field] = value;
    }
}

function deleteTask(index) {
    if (confirm(`Are you sure you want to delete Task #${index + 1}?`)) {
        tasks.splice(index, 1);
        renderTasks();

        // Show notification
        showNotification('Task deleted successfully!');

        // Hide sections if no tasks left
        if (tasks.length === 0) {
            hideSection('tasksSection');
            hideSection('actions');
            hideSection('outputSection');
            document.getElementById('copyBtn').style.display = 'none';
        }
    }
}

function updateTaskBadge(index) {
    const taskItem = document.querySelector(`#taskList .task-item:nth-child(${index + 1})`);
    const badge = taskItem.querySelector('.task-type-badge');
    const selectValue = taskItem.querySelector('select').value;

    // Update badge class and text
    badge.className = `task-type-badge type-${selectValue.toLowerCase()}`;
    badge.textContent = selectValue;
}

function formatText(editorIndex, command) {
    const contentDiv = document.getElementById(`content-${editorIndex}`);
    contentDiv.focus();

    if (command === 'createLink') {
        const selection = window.getSelection();
        const selectedText = selection.toString();
        const url = prompt('Enter the URL:');

        if (url) {
            const linkText = selectedText || prompt('Enter link text:') || 'link';
            const markdownLink = `[${linkText}](${url})`;

            // If there's selected text, replace it
            if (selectedText) {
                document.execCommand('insertText', false, markdownLink);
            } else {
                // Insert at cursor position
                const range = selection.getRangeAt(0);
                const textNode = document.createTextNode(markdownLink);
                range.insertNode(textNode);
                range.setStartAfter(textNode);
                range.collapse(true);
                selection.removeAllRanges();
                selection.addRange(range);
            }
        }
    } else if (command === 'removeFormat') {
        document.execCommand(command, false, null);
        // Update button states after removing format
        setTimeout(() => updateEditorButtonStates(editorIndex), 10);
    } else {
        document.execCommand(command, false, null);
        // Update button states after applying format
        setTimeout(() => updateEditorButtonStates(editorIndex), 10);
    }

    // Update task data
    updateTaskFromEditor(editorIndex);
}

function updateEditorButtonStates(editorIndex) {
    const editorToolbar = document.querySelector(`#editor-${editorIndex} .editor-toolbar`);
    if (!editorToolbar) return;

    const buttons = editorToolbar.querySelectorAll('.editor-btn');

    // Check formatting states and update button appearance
    buttons.forEach(btn => {
        const command = btn.dataset.command;
        let isActive = false;

        if (command === 'bold') {
            isActive = document.queryCommandState('bold');
        } else if (command === 'italic') {
            isActive = document.queryCommandState('italic');
        } else if (command === 'underline') {
            isActive = document.queryCommandState('underline');
        }

        if (isActive) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function handleEditorKeydown(event, index) {
    // Handle Tab key for indentation
    if (event.key === 'Tab') {
        event.preventDefault();

        const selection = window.getSelection();
        const range = selection.getRangeAt(0);

        // Insert 4 spaces for indentation
        const textNode = document.createTextNode('    ');
        range.insertNode(textNode);

        // Move cursor after the inserted spaces
        range.setStartAfter(textNode);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);

        // Update task data
        updateTaskFromEditor(index);
    }

    // Update button states on any key press that might change formatting
    setTimeout(() => updateEditorButtonStates(index), 10);
}

function updateTaskFromEditor(index) {
    const contentDiv = document.getElementById(`content-${index}`);
    if (tasks[index] && contentDiv) {
        // Store both HTML and text content
        tasks[index].description = contentDiv.innerText || contentDiv.textContent || '';
        tasks[index].descriptionHtml = contentDiv.innerHTML || '';
    }
}

function convertHtmlToPlainText(htmlContent) {
    if (!htmlContent) return '';

    // Create a temporary div to parse HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = htmlContent;

    // Process unordered lists (ul)
    const ulElements = tempDiv.querySelectorAll('ul');
    ulElements.forEach(ul => {
        const listItems = ul.querySelectorAll('li');
        let listText = '\n';
        listItems.forEach(li => {
            listText += '* ' + li.textContent.trim() + '\n';
        });
        ul.replaceWith(document.createTextNode(listText));
    });

    // Process ordered lists (ol)
    const olElements = tempDiv.querySelectorAll('ol');
    olElements.forEach(ol => {
        const listItems = ol.querySelectorAll('li');
        let listText = '\n';
        listItems.forEach((li, index) => {
            listText += `${index + 1}. ` + li.textContent.trim() + '\n';
        });
        ol.replaceWith(document.createTextNode(listText));
    });

    // Get clean text content
    return tempDiv.textContent || tempDiv.innerText || '';
}

function cancelTasks() {
    // Clear input
    document.getElementById('taskInput').value = '';

    // Clear tasks array
    tasks = [];

    // Hide sections
    hideSection('tasksSection');
    hideSection('actions');
    hideSection('outputSection');

    // Hide copy button
    document.getElementById('copyBtn').style.display = 'none';

    // Clear task list
    document.getElementById('taskList').innerHTML = '';
}

function createTasks() {
    // Get sprint and label values
    const sprint = document.getElementById('sprintInput').value.trim() || 'ready';
    const label = document.getElementById('labelInput').value.trim() || 'tgiau';

    // Create the final JSON object
    const output = {
        sprint: sprint,
        labels: label,
        items: tasks.map(task => ({
            title: task.title,
            type: task.type,
            description: convertHtmlToPlainText(task.descriptionHtml || task.description || '')
        }))
    };

    // Lưu vào biến global để có thể truy cập từ bên ngoài
    generatedOutput = output;
    window.tasksOutput = output; // Cũng có thể truy cập qua window.tasksOutput

    // Log to console
    console.log('Generated Tasks JSON:', output);

    // Display JSON output
    document.getElementById('jsonOutput').textContent = JSON.stringify(output, null, 2);
    showSection('outputSection');

    // Show copy button
    document.getElementById('copyBtn').style.display = 'flex';

    // Automatically download JSON file
    // downloadJSON(output);
    showNotification('successfully!');
}

function copyJsonToClipboard() {
    const jsonOutput = document.getElementById('jsonOutput').textContent;

    // Use modern clipboard API if available
    if (navigator.clipboard) {
        navigator.clipboard.writeText(jsonOutput).then(() => {
            showNotification('JSON copied to clipboard!');

            // Temporarily change button text
            const copyBtn = document.getElementById('copyBtn');
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '✅ Copied!';

            setTimeout(() => {
                copyBtn.innerHTML = originalText;
            }, 2000);
        }).catch(() => {
            // Fallback for older browsers
            fallbackCopyToClipboard(jsonOutput);
        });
    } else {
        // Fallback for older browsers
        fallbackCopyToClipboard(jsonOutput);
    }
}

function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        document.execCommand('copy');
        showNotification('JSON copied to clipboard!');

        // Temporarily change button text
        const copyBtn = document.getElementById('copyBtn');
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '✅ Copied!';

        setTimeout(() => {
            copyBtn.innerHTML = originalText;
        }, 2000);
    } catch (err) {
        showNotification('Failed to copy to clipboard', true);
    }

    document.body.removeChild(textArea);
}

function downloadJSON(data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tasks.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function showSection(sectionId) {
    document.getElementById(sectionId).classList.add('visible');
}

function hideSection(sectionId) {
    document.getElementById(sectionId).classList.remove('visible');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showNotification(message, isError = false) {
    const notification = document.createElement('div');
    notification.className = `notification ${isError ? 'error' : ''}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Trigger animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function showVerifyModal() {
    if (tasks.length === 0) {
        showNotification('No tasks to verify', true);
        return;
    }

    const modal = document.getElementById('verifyModal');
    const modalBody = document.getElementById('verifyModalBody');
    const sprint = document.getElementById('sprintInput').value.trim() || 'ready';
    const label = document.getElementById('labelInput').value.trim() || 'tgiau';

    // Generate modal content
    modalBody.innerHTML = `
        <div style="background: #e3f2fd; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <h4 style="margin: 0 0 10px 0; color: #1976d2;">📊 Summary</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                <div><strong>Sprint:</strong> ${sprint}</div>
                <div><strong>Labels:</strong> ${label}</div>
                <div><strong>Total Tasks:</strong> ${tasks.length}</div>
                <div><strong>Status:</strong> Ready to create</div>
            </div>
        </div>
        ${tasks.map((task, index) => {
        const typeBadgeClass = `type-${task.type.toLowerCase()}`;
        return `
                <div class="verify-task-item">
                    <div class="verify-task-header">
                        <div class="verify-task-number">Task #${index + 1}</div>
                        <div class="verify-task-type ${typeBadgeClass}">${task.type}</div>
                    </div>
                    <div class="verify-task-field">
                        <label>Title</label>
                        <div class="verify-task-field-value">${escapeHtml(task.title)}</div>
                    </div>
                    <div class="verify-task-field">
                        <label>Type</label>
                        <div class="verify-task-field-value">${task.type}</div>
                    </div>
                    <div class="verify-task-field">
                        <label>Description</label>
                        <div class="verify-task-field-value description ${!task.description ? 'empty' : ''}">
                            ${task.descriptionHtml || task.description || 'No description provided'}
                        </div>
                    </div>
                    ${task.estimate ? `
                        <div class="verify-task-field">
                            <label>Estimate</label>
                            <div class="verify-task-field-value">${task.estimate} hours</div>
                        </div>
                    ` : ''}
                </div>
            `;
    }).join('')}
    `;

    // Show modal
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function hideVerifyModal() {
    const modal = document.getElementById('verifyModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.addEventListener('click', function (event) {
    const modal = document.getElementById('verifyModal');
    if (event.target === modal) {
        hideVerifyModal();
    }
});

// Initialize page
document.addEventListener('DOMContentLoaded', function () {
    // Main action buttons
    const analyzeBtn = document.getElementById('analyzeTasksBtn');
    const cancelBtn = document.getElementById('cancelTasksBtn');
    const verifyBtn = document.getElementById('showVerifyBtn');
    const createBtn = document.getElementById('createTasksBtn');
    const copyBtn = document.getElementById('copyBtn');

    // Modal buttons
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalCloseFooterBtn = document.getElementById('modalCloseFooterBtn');
    const modalProceedBtn = document.getElementById('modalProceedBtn');

    // Add event listeners
    if (analyzeBtn) analyzeBtn.addEventListener('click', analyzeTasks);
    if (cancelBtn) cancelBtn.addEventListener('click', cancelTasks);
    if (verifyBtn) verifyBtn.addEventListener('click', showVerifyModal);
    if (createBtn) createBtn.addEventListener('click', createTasks);
    if (copyBtn) copyBtn.addEventListener('click', copyJsonToClipboard);

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', hideVerifyModal);
    if (modalCloseFooterBtn) modalCloseFooterBtn.addEventListener('click', hideVerifyModal);
    if (modalProceedBtn) modalProceedBtn.addEventListener('click', function () {
        hideVerifyModal();
        createTasks();
    });

    // Event delegation for dynamically created elements
    document.addEventListener('change', function (e) {
        // Handle task title and type changes
        if (e.target.classList.contains('task-title-input')) {
            const index = parseInt(e.target.dataset.taskIndex);
            const field = e.target.dataset.field;
            updateTask(index, field, e.target.value);
        } else if (e.target.classList.contains('type-select')) {
            const index = parseInt(e.target.dataset.taskIndex);
            const field = e.target.dataset.field;
            updateTask(index, field, e.target.value);
            updateTaskBadge(index);
        }
    });

    // Event delegation for editor toolbar buttons
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('editor-btn')) {
            const toolbar = e.target.closest('.editor-toolbar');
            const editorIndex = parseInt(toolbar.dataset.editorIndex);
            const command = e.target.dataset.command;
            formatText(editorIndex, command);
        } else if (e.target.classList.contains('delete-task-btn')) {
            const index = parseInt(e.target.dataset.taskIndex);
            deleteTask(index);
        }
    });

    // Event delegation for editor content
    document.addEventListener('blur', function (e) {
        if (e.target.classList.contains('editor-content')) {
            const index = parseInt(e.target.dataset.editorIndex);
            updateTaskFromEditor(index);
        }
    }, true);

    document.addEventListener('keydown', function (e) {
        if (e.target.classList.contains('editor-content')) {
            const index = parseInt(e.target.dataset.editorIndex);
            handleEditorKeydown(e, index);
        }
    });

    document.addEventListener('keyup', function (e) {
        if (e.target.classList.contains('editor-content')) {
            const index = parseInt(e.target.dataset.editorIndex);
            updateEditorButtonStates(index);
        }
    });

    document.addEventListener('mouseup', function (e) {
        if (e.target.classList.contains('editor-content')) {
            const index = parseInt(e.target.dataset.editorIndex);
            updateEditorButtonStates(index);
        }
    });

    document.addEventListener('focus', function (e) {
        if (e.target.classList.contains('editor-content')) {
            const index = parseInt(e.target.dataset.editorIndex);
            updateEditorButtonStates(index);
        }
    }, true);

    // Add some sample text for demonstration
    const sampleTasks = `Fix the login button error
Add dark mode toggle
Improve page loading speed
Create user dashboard
Debug payment gateway issue`;

    // You can uncomment this line to pre-fill with sample data
    // document.getElementById('taskInput').value = sampleTasks;
});