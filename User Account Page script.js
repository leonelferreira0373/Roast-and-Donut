// Tab Navigation
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const tabName = btn.dataset.tab;

    // Update active tab button
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Update active tab content
    tabContents.forEach(content => {
      content.classList.remove('active');
      if (content.id === `${tabName}-tab`) {
        content.classList.add('active');
      }
    });
  });
});

// Modal functionality
const newStoryBtn = document.getElementById('newStoryBtn');
const storyModal = document.getElementById('storyModal');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.getElementById('modalOverlay');

function openModal() {
  storyModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  storyModal.classList.remove('active');
  document.body.style.overflow = '';
}

if (newStoryBtn) {
  newStoryBtn.addEventListener('click', openModal);
}
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Avatar upload
const profileAvatar = document.getElementById('profileAvatar');
const avatarInput = document.getElementById('avatarInput');
const avatarEditBtn = document.getElementById('avatarEditBtn');

avatarEditBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  avatarInput.click();
});

avatarInput.addEventListener('change', function (e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (event) {
      profileAvatar.style.backgroundImage = `url(${event.target.result})`;
      profileAvatar.style.backgroundSize = 'cover';
      profileAvatar.style.backgroundPosition = 'center';
      profileAvatar.querySelector('.avatar-initials').style.display = 'none';
    };
    reader.readAsDataURL(file);
  }
});

// Rich text editor in modal
const editor = document.getElementById('storyContent');
const readTime = document.getElementById('readTime');

// Calculate read time
function calculateReadTime() {
  const text = editor.innerText || '';
  const words = text.trim().split(/\s+/).filter(word => word.length > 0).length;
  const readMinutes = Math.max(1, Math.ceil(words / 200));
  readTime.textContent = `${readMinutes} min read • ${words} words`;
}

editor.addEventListener('input', calculateReadTime);

// Toolbar buttons
document.querySelectorAll('.toolbar-btn[data-cmd]').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.preventDefault();
    const cmd = this.dataset.cmd;
    document.execCommand(cmd, false, null);
    editor.focus();
  });
});

// Insert images
const insertImageBtn = document.getElementById('insertImage');
const inlineImageInput = document.getElementById('inlineImage');

insertImageBtn.addEventListener('click', () => inlineImageInput.click());

inlineImageInput.addEventListener('change', function (e) {
  const files = Array.from(e.target.files);
  files.forEach(file => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = function (event) {
        const img = document.createElement('img');
        img.src = event.target.result;
        img.style.maxWidth = '100%';
        img.style.height = 'auto';
        img.style.margin = '1rem 0';
        img.style.borderRadius = '8px';

        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          range.insertNode(img);
          range.setStartAfter(img);
          selection.removeAllRanges();
          selection.addRange(range);
        } else {
          editor.appendChild(img);
        }

        calculateReadTime();
      };
      reader.readAsDataURL(file);
    }
  });
  inlineImageInput.value = '';
});

// Form submission
const storyForm = document.getElementById('storyForm');
const saveDraftBtn = document.getElementById('saveDraft');

storyForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // Save content to hidden field
  document.getElementById('contentHidden').value = editor.innerHTML;

  const formData = new FormData(this);
  console.log('Publishing story:', {
    title: formData.get('storyTitle'),
    category: formData.get('category'),
    content: editor.innerHTML,
    plainText: editor.innerText
  });

  alert('Story published successfully!');
  this.reset();
  editor.innerHTML = '';
  calculateReadTime();
  closeModal();
});

saveDraftBtn.addEventListener('click', function () {
  console.log('Saving draft...');
  alert('Draft saved successfully!');
  closeModal();
});

// Search functionality
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('input', function () {
    const searchTerm = this.value.toLowerCase();
    const storyCards = document.querySelectorAll('.story-card');

    storyCards.forEach(card => {
      const title = card.querySelector('.story-title').textContent.toLowerCase();
      const excerpt = card.querySelector('.story-excerpt').textContent.toLowerCase();

      if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

// Keyboard shortcut for editor (Ctrl/Cmd + B, I, U)
editor.addEventListener('keydown', function (e) {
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
