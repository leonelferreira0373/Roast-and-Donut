// Elements
const photoInput = document.getElementById('photoInput');
const currentPhoto = document.getElementById('currentPhoto');
const uploadPhotoBtn = document.getElementById('uploadPhoto');
const removePhotoBtn = document.getElementById('removePhoto');
const saveChangesBtn = document.getElementById('saveChanges');
const deleteAccountBtn = document.getElementById('deleteAccount');
const bioTextarea = document.getElementById('bio');
const bioCount = document.getElementById('bioCount');

// Delete modal
const deleteModal = document.getElementById('deleteModal');
const cancelDeleteBtn = document.getElementById('cancelDelete');
const confirmDeleteInput = document.getElementById('confirmDelete');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

// Toast
const successToast = document.getElementById('successToast');

// Photo upload
uploadPhotoBtn.addEventListener('click', () => {
    photoInput.click();
});

photoInput.addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
            currentPhoto.style.backgroundImage = `url(${event.target.result})`;
            currentPhoto.style.backgroundSize = 'cover';
            currentPhoto.style.backgroundPosition = 'center';
            currentPhoto.querySelector('.photo-initials').style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
});

// Remove photo
removePhotoBtn.addEventListener('click', () => {
    currentPhoto.style.backgroundImage = '';
    currentPhoto.querySelector('.photo-initials').style.display = 'flex';
    photoInput.value = '';
});

// Bio character count
function updateBioCount() {
    const length = bioTextarea.value.length;
    bioCount.textContent = `${length}/160`;

    if (length > 160) {
        bioCount.style.color = '#e91e63';
    } else {
        bioCount.style.color = '';
    }
}

bioTextarea.addEventListener('input', updateBioCount);
updateBioCount();

// Save changes
saveChangesBtn.addEventListener('click', function () {
    // Validate passwords if changing
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (newPassword && newPassword !== confirmPassword) {
        alert('New passwords do not match!');
        return;
    }

    if (newPassword && !currentPassword) {
        alert('Please enter your current password to change it.');
        return;
    }

    // Collect all data
    const profileData = {
        displayName: document.getElementById('displayName').value,
        username: document.getElementById('username').value,
        bio: document.getElementById('bio').value,
        location: document.getElementById('location').value,
        website: document.getElementById('website').value,
        email: document.getElementById('email').value,
        privacy: {
            profilePublic: document.getElementById('profilePublic').checked,
            showEmail: document.getElementById('showEmail').checked,
            showStats: document.getElementById('showStats').checked,
            allowComments: document.getElementById('allowComments').checked
        },
        notifications: {
            email: document.getElementById('emailNotif').checked,
            followers: document.getElementById('followerNotif').checked,
            engagement: document.getElementById('engagementNotif').checked,
            digest: document.getElementById('digestNotif').checked
        }
    };

    console.log('Saving profile:', profileData);

    // Show success toast
    showToast();

    // Simulate save delay
    this.textContent = 'Saving...';
    this.disabled = true;

    setTimeout(() => {
        this.textContent = 'Save Changes';
        this.disabled = false;
    }, 1000);
});

// Show success toast
function showToast() {
    successToast.classList.add('show');
    setTimeout(() => {
        successToast.classList.remove('show');
    }, 3000);
}

// Delete account
deleteAccountBtn.addEventListener('click', () => {
    deleteModal.classList.add('active');
});

cancelDeleteBtn.addEventListener('click', () => {
    deleteModal.classList.remove('active');
    confirmDeleteInput.value = '';
    confirmDeleteBtn.disabled = true;
});

// Enable delete button when typed correctly
confirmDeleteInput.addEventListener('input', function () {
    if (this.value === 'DELETE') {
        confirmDeleteBtn.disabled = false;
    } else {
        confirmDeleteBtn.disabled = true;
    }
});

confirmDeleteBtn.addEventListener('click', () => {
    console.log('Account deletion confirmed');
    alert('Account deleted. You will be redirected to the login page.');
    // In real app, would call API and redirect
    window.location.href = 'Log-In Page.html';
});

// Close modal on overlay click
document.querySelector('.modal-overlay')?.addEventListener('click', () => {
    deleteModal.classList.remove('active');
    confirmDeleteInput.value = '';
    confirmDeleteBtn.disabled = true;
});

// Password validation
document.getElementById('newPassword')?.addEventListener('input', function () {
    const password = this.value;
    const strength = document.getElementById('passwordStrength');

    // Could add password strength indicator here
    if (password.length > 0 && password.length < 8) {
        this.setCustomValidity('Password must be at least 8 characters');
    } else {
        this.setCustomValidity('');
    }
});

// Warn about unsaved changes
let hasUnsavedChanges = false;

document.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', () => {
        hasUnsavedChanges = true;
    });
});

saveChangesBtn.addEventListener('click', () => {
    hasUnsavedChanges = false;
});

window.addEventListener('beforeunload', (e) => {
    if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
    }
});
