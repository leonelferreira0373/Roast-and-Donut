// Editor elements
const contentEditor = document.getElementById('contentEditor');
const storyTitle = document.getElementById('storyTitle');
const categorySelect = document.getElementById('categorySelect');
const readTimeDisplay = document.getElementById('readTimeDisplay');
const saveStatus = document.getElementById('saveStatus');

// Modals
const imageModal = document.getElementById('imageModal');
const publishModal = document.getElementById('publishModal');

// Buttons
const insertImageBtn = document.getElementById('insertImageBtn');
const imageInput = document.getElementById('imageInput');
const previewBtn = document.getElementById('previewBtn');
const publishBtn = document.getElementById('publishBtn');
const cancelModal = document.getElementById('cancelModal');
const cancelPublish = document.getElementById('cancelPublish');
const publishFinal = document.getElementById('publishFinal');

// Toolbar
const fontSelect = document.getElementById('fontSelect');
const sizeSelect = document.getElementById('sizeSelect');

// Current image being positioned
let currentImageData = null;

// Calculate read time
function calculateReadTime() {
    const text = contentEditor.innerText || '';
    const words = text.trim().split(/\s+/).filter(word => word.length > 0).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    readTimeDisplay.textContent = `${minutes} min read • ${words} words`;
    return { minutes, words };
}

// Update read time on input
contentEditor.addEventListener('input', () => {
    calculateReadTime();
    updateSaveStatus();
});

storyTitle.addEventListener('input', updateSaveStatus);
categorySelect.addEventListener('change', updateSaveStatus);

// Auto-save simulation
function updateSaveStatus() {
    saveStatus.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="save-icon">
      <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>
    <span>Saving...</span>
  `;

    setTimeout(() => {
        saveStatus.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="save-icon">
        <path d="M13.5 3.5l-7 7-3.5-3.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span>Draft saved</span>
    `;
    }, 800);
}

// Toolbar formatting buttons
document.querySelectorAll('.tool-btn[data-cmd]').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        const cmd = this.dataset.cmd;
        const value = this.dataset.value || null;

        if (cmd === 'formatBlock') {
            document.execCommand(cmd, false, value);
        } else {
            document.execCommand(cmd, false, value);
        }

        contentEditor.focus();
    });
});

// Font family
fontSelect.addEventListener('change', function () {
    if (this.value) {
        document.execCommand('fontName', false, this.value);
        contentEditor.focus();
    }
});

// Font size
sizeSelect.addEventListener('change', function () {
    if (this.value) {
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            const span = document.createElement('span');
            span.style.fontSize = this.value;

            try {
                range.surroundContents(span);
            } catch (e) {
                // If error, just insert inline
                span.appendChild(range.extractContents());
                range.insertNode(span);
            }
        }
        contentEditor.focus();
    }
});

// Insert image - open file picker
insertImageBtn.addEventListener('click', () => {
    imageInput.click();
});

// Handle image selection
imageInput.addEventListener('change', function (e) {
    const files = Array.from(e.target.files);

    files.forEach(file => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function (event) {
                // Store image data
                currentImageData = {
                    src: event.target.result,
                    name: file.name
                };

                // Show layout modal
                imageModal.classList.add('active');
            };
            reader.readAsDataURL(file);
        }
    });

    imageInput.value = ''; // Reset
});

// Layout option selection
document.querySelectorAll('.layout-option').forEach(btn => {
    btn.addEventListener('click', function () {
        const layout = this.dataset.layout;
        insertImageWithLayout(currentImageData, layout);
        imageModal.classList.remove('active');
        currentImageData = null;
    });
});

// Cancel modal
cancelModal.addEventListener('click', () => {
    imageModal.classList.remove('active');
    currentImageData = null;
});

// Insert image with specific layout
function insertImageWithLayout(imageData, layout) {
    const figure = document.createElement('figure');
    figure.className = `editor-image layout-${layout}`;
    figure.contentEditable = 'false';

    const img = document.createElement('img');
    img.src = imageData.src;
    img.alt = imageData.name;

    const caption = document.createElement('figcaption');
    caption.contentEditable = 'true';
    caption.textContent = 'Add a caption (optional)';
    caption.className = 'image-caption';

    // Caption placeholder behavior
    caption.addEventListener('focus', function () {
        if (this.textContent === 'Add a caption (optional)') {
            this.textContent = '';
        }
    });

    caption.addEventListener('blur', function () {
        if (this.textContent.trim() === '') {
            this.textContent = 'Add a caption (optional)';
        }
    });

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-image-btn';
    deleteBtn.innerHTML = '×';
    deleteBtn.title = 'Remove image';
    deleteBtn.onclick = function () {
        figure.remove();
        calculateReadTime();
    };

    figure.appendChild(deleteBtn);
    figure.appendChild(img);
    figure.appendChild(caption);

    // Insert at cursor or append
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        range.insertNode(figure);

        // Add line break after
        const br = document.createElement('p');
        br.innerHTML = '<br>';
        figure.parentNode.insertBefore(br, figure.nextSibling);

        // Move cursor after image
        range.setStartAfter(br);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
    } else {
        contentEditor.appendChild(figure);
        const br = document.createElement('p');
        br.innerHTML = '<br>';
        contentEditor.appendChild(br);
    }

    calculateReadTime();
    contentEditor.focus();
}

// Keyboard shortcuts
contentEditor.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
            case 'b':
                e.preventDefault();
                document.execCommand('bold');
                break;
            case 'i':
                e.preventDefault();
                document.execCommand('italic');
                break;
            case 'u':
                e.preventDefault();
                document.execCommand('underline');
                break;
        }
    }
});

// Preview button
previewBtn.addEventListener('click', () => {
    console.log('Preview mode - showing story as readers will see it');
    // In real app, would open preview modal or new page
    alert('Preview functionality - would show story as published');
});

// Publish button
publishBtn.addEventListener('click', () => {
    // Check for title and content
    if (!storyTitle.value.trim()) {
        alert('Please add a story title');
        storyTitle.focus();
        return;
    }

    if (contentEditor.innerText.trim().length < 50) {
        alert('Your story seems a bit short. Add more content before publishing.');
        contentEditor.focus();
        return;
    }

    // Update publish modal with stats
    const { minutes, words } = calculateReadTime();
    document.getElementById('finalWordCount').textContent = words;
    document.getElementById('finalReadTime').textContent = minutes;

    // Pre-select category if already chosen
    const selectedCat = categorySelect.value;
    if (selectedCat) {
        document.getElementById(`pub${selectedCat.charAt(0).toUpperCase() + selectedCat.slice(1)}`).checked = true;
    }

    publishModal.classList.add('active');
});

// Cancel publish
cancelPublish.addEventListener('click', () => {
    publishModal.classList.remove('active');
});

// Final publish
publishFinal.addEventListener('click', () => {
    const selectedCategory = document.querySelector('input[name="publishCategory"]:checked');

    if (!selectedCategory) {
        alert('Please select a category for your story');
        return;
    }

    // Collect all data
    const storyData = {
        title: storyTitle.value.trim(),
        category: selectedCategory.value,
        content: contentEditor.innerHTML,
        plainText: contentEditor.innerText,
        wordCount: calculateReadTime().words,
        readTime: calculateReadTime().minutes
    };

    console.log('Publishing story:', storyData);

    // Simulate success
    alert('Story published successfully!');
    publishModal.classList.remove('active');

    // Redirect to account page
    setTimeout(() => {
        window.location.href = 'User Account Page.html';
    }, 500);
});

// Close modals on overlay click
document.querySelector('.image-modal-overlay')?.addEventListener('click', () => {
    imageModal.classList.remove('active');
    currentImageData = null;
});

document.querySelector('.publish-modal-overlay')?.addEventListener('click', () => {
    publishModal.classList.remove('active');
});

// Prevent new lines in title
storyTitle.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        contentEditor.focus();
    }
});

// Initialize
calculateReadTime();
