// Category filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const storyCards = document.querySelectorAll('.story-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.category;

        // Filter stories
        storyCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
                setTimeout(() => card.style.opacity = '1', 10);
            } else {
                card.style.opacity = '0';
                setTimeout(() => card.style.display = 'none', 300);
            }
        });
    });
});

// Search functionality
const navSearch = document.getElementById('navSearch');
if (navSearch) {
    navSearch.addEventListener('input', function () {
        const searchTerm = this.value.toLowerCase();

        storyCards.forEach(card => {
            const title = card.querySelector('.card-title').textContent.toLowerCase();
            const excerpt = card.querySelector('.card-excerpt').textContent.toLowerCase();

            if (title.includes(searchTerm) || excerpt.includes(searchTerm) || searchTerm === '') {
                card.style.display = 'block';
                card.style.opacity = '1';
            } else {
                card.style.opacity = '0';
                setTimeout(() => card.style.display = 'none', 300);
            }
        });
    });
}

// Sort functionality
const sortSelect = document.getElementById('sortSelect');
if (sortSelect) {
    sortSelect.addEventListener('change', function () {
        console.log('Sorting by:', this.value);
        // In a real app, this would trigger an API call or re-sort the stories
    });
}

// Load more button
const loadMoreBtn = document.getElementById('loadMore');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function () {
        this.textContent = 'Loading...';

        // Simulate loading
        setTimeout(() => {
            this.textContent = 'Load More Stories';
            console.log('Loading more stories...');
            // In a real app, this would fetch more stories from the API
        }, 1000);
    });
}

// Story card click handling
storyCards.forEach(card => {
    card.addEventListener('click', function (e) {
        console.log('Story clicked:', this.querySelector('.card-title').textContent);
        // In a real app, this would navigate to the full story page
    });

    // Add hover animation
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-4px)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// Featured story click
const featuredStory = document.querySelector('.featured-story');
if (featuredStory) {
    featuredStory.addEventListener('click', function () {
        console.log('Featured story clicked');
        // In a real app, this would navigate to the full story page
    });
}
