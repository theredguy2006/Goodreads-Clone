// Book progress and rating management
class BookManager {
    static updatePages(bookId, totalPages) {
        let currentPages = parseInt(document.getElementById(`pagesRead${bookId}`).textContent);
        let newPages = parseInt(prompt("Enter the number of pages read today:"));
        
        if (isNaN(newPages) || newPages < 0) {
            alert("Please enter a valid number of pages!");
            return;
        }

        let updatedPages = currentPages + newPages;
        if (updatedPages > totalPages) {
            alert("The total pages read cannot exceed the book's total pages!");
            return;
        }

        document.getElementById(`pagesRead${bookId}`).textContent = updatedPages;
        this.updateProgressBar(bookId, updatedPages, totalPages);

        // Check if book is completed
        if (updatedPages === totalPages) {
            this.rateBook(bookId);
        }
    }

    static rateBook(bookId) {
        let ratingDisplay = document.getElementById(`ratingDisplay${bookId}`);
        let existingRating = ratingDisplay.querySelector('.stars');
        
        // Get total pages for this book
        let totalPages = parseInt(document.querySelector(`#progress${bookId}`).getAttribute('aria-valuemax'));
        
        // If directly completing, update pages and progress bar first
        if (!existingRating) {
            // Update pages read to total pages
            document.getElementById(`pagesRead${bookId}`).textContent = totalPages;
            this.updateProgressBar(bookId, totalPages, totalPages);
        } else {
            // Check if user wants to change existing rating
            let currentRating = (existingRating.textContent.match(/★/g) || []).length;
            if (!confirm(`You've already rated this book ${currentRating} stars. Would you like to change your rating?`)) {
                return;
            }
        }

        let rating = prompt("Rate this book (1-5 stars):");
        rating = parseInt(rating);

        if (isNaN(rating) || rating < 1 || rating > 5) {
            alert("Please enter a valid rating between 1-5!");
            return;
        }

        // Display stars
        let stars = "★".repeat(rating) + "☆".repeat(5 - rating);
        ratingDisplay.innerHTML = `
            <div class="stars" title="Rated ${rating} out of 5 stars">
                ${stars}
                <div class="rating-date" style="font-size: 0.8em; color: #888;">
                    Rated on ${new Date().toLocaleDateString()}
                </div>
            </div>
        `;

        alert(`You ${existingRating ? 'updated your' : 'added a'} rating to ${rating} stars!`);
    }

    static updateProgressBar(bookId, currentPages, totalPages) {
        let percentage = (currentPages / totalPages) * 100;
        let progressBar = document.getElementById(`progress${bookId}`);
        progressBar.style.width = percentage + "%";
        progressBar.textContent = Math.round(percentage) + "%";
        progressBar.setAttribute('aria-valuenow', percentage);
    }

    static hasRating(bookId) {
        let ratingDisplay = document.getElementById(`ratingDisplay${bookId}`);
        return ratingDisplay.querySelector('.stars') !== null;
    }

    static addToReadingList(button, bookId, totalPages) {
        // First confirmation
        let hasStarted = confirm("Have you started reading this book?");
        
        let initialPages = 0;
        if (hasStarted) {
            // Ask for pages read if they've started
            let pagesRead = prompt("How many pages have you read so far?");
            initialPages = parseInt(pagesRead);

            // Validate pages
            if (isNaN(initialPages) || initialPages < 0) {
                alert("Please enter a valid number of pages!");
                return;
            }
            if (initialPages > totalPages) {
                alert("Pages read cannot exceed total pages of the book!");
                return;
            }
        }

        // Calculate progress percentage
        let percentage = (initialPages / totalPages) * 100;

        // Get the book card
        let bookCard = button.closest('.book-card');
        
        // Add or update progress section
        let progressSection = bookCard.querySelector('.reading-progress');
        if (!progressSection) {
            progressSection = document.createElement('div');
            progressSection.className = 'reading-progress';
            progressSection.innerHTML = `
                <p>Pages Read: <span class="pages-read">${initialPages}</span> / ${totalPages}</p>
                <div class="progress">
                    <div class="progress-bar" role="progressbar" 
                         style="width: ${percentage}%;" 
                         aria-valuenow="${percentage}" 
                         aria-valuemin="0" 
                         aria-valuemax="100">
                         ${Math.round(percentage)}%
                    </div>
                </div>
            `;
            bookCard.insertBefore(progressSection, button.parentElement);
        }
        progressSection.style.display = 'block';

        // Check if book is completed and prompt for rating
        if (initialPages === totalPages) {
            this.rateBook(bookId);
        }

        // Disable the Add to Reading List button
        button.disabled = true;
        button.textContent = 'Added to Reading List';

        alert("Book has been added to your reading list!");
    }

    static removeFromReadlist(button) {
        if (confirm("Are you sure you want to remove this book from your reading list?")) {
            const bookCard = button.closest('.col-md-4');
            bookCard.style.opacity = '0';
            setTimeout(() => {
                bookCard.remove();
            }, 300);
        }
    }
} 