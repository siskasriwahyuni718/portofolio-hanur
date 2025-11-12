/* Wedding Invitation JavaScript */

(function() {
    'use strict';

    // Countdown Timer
    function initCountdown() {
        // Set wedding date: November 8, 2025, 08:00:00
        const weddingDate = new Date('2025-11-08T08:00:00').getTime();

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = weddingDate - now;

            if (distance < 0) {
                document.getElementById('days').textContent = '00';
                document.getElementById('hours').textContent = '00';
                document.getElementById('minutes').textContent = '00';
                document.getElementById('seconds').textContent = '00';
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = String(days).padStart(2, '0');
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // Copy Account Number
    window.copyAccount = function(elementId) {
        const accountElement = document.getElementById(elementId);
        const accountNumber = accountElement.textContent;

        // Create temporary textarea
        const textarea = document.createElement('textarea');
        textarea.value = accountNumber;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();

        try {
            document.execCommand('copy');
            alert('Nomor rekening berhasil disalin: ' + accountNumber);
        } catch (err) {
            console.error('Failed to copy:', err);
            alert('Gagal menyalin nomor rekening');
        }

        document.body.removeChild(textarea);
    };

    // RSVP Form Handler
    function initRSVPForm() {
        const form = document.getElementById('rsvpForm');
        const successMessage = document.getElementById('rsvp-success');

        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();

                const name = document.getElementById('rsvp-name').value;
                const attendance = document.getElementById('attendance').value;
                const guests = document.getElementById('guests').value;
                const message = document.getElementById('rsvp-message').value;

                // Store in localStorage (in real app, this would be sent to server)
                const rsvpData = {
                    name: name,
                    attendance: attendance,
                    guests: guests,
                    message: message,
                    timestamp: new Date().toISOString()
                };

                // Get existing RSVPs
                let rsvps = JSON.parse(localStorage.getItem('weddingRSVPs') || '[]');
                rsvps.push(rsvpData);
                localStorage.setItem('weddingRSVPs', JSON.stringify(rsvps));

                // Show success message
                successMessage.style.display = 'block';
                form.reset();

                // Hide success message after 5 seconds
                setTimeout(function() {
                    successMessage.style.display = 'none';
                }, 5000);

                // Scroll to success message
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
        }
    }

    // Guest Book Form Handler
    function initGuestBookForm() {
        const form = document.getElementById('guestbookForm');
        const messagesContainer = document.getElementById('guestbookMessages');

        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();

                const name = document.getElementById('gb-name').value;
                const attendance = document.getElementById('gb-attendance').value;
                const message = document.getElementById('gb-message').value;

                // Create message object
                const messageData = {
                    name: name,
                    attendance: attendance,
                    message: message,
                    timestamp: new Date().toISOString()
                };

                // Store in localStorage
                let messages = JSON.parse(localStorage.getItem('weddingMessages') || '[]');
                messages.unshift(messageData); // Add to beginning
                localStorage.setItem('weddingMessages', JSON.stringify(messages));

                // Add message to display
                addMessageToDisplay(messageData);

                // Reset form
                form.reset();

                // Scroll to messages
                messagesContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });

            // Load existing messages
            loadMessages();
        }
    }

    function addMessageToDisplay(messageData) {
        const messagesContainer = document.getElementById('guestbookMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message-item';

        const timeAgo = getTimeAgo(new Date(messageData.timestamp));
        const statusClass = messageData.attendance === 'hadir' ? 'hadir' : 'tidak-hadir';
        const statusText = messageData.attendance === 'hadir' ? 'Hadir' : 'Tidak Hadir';

        messageDiv.innerHTML = `
            <div class="message-header">
                <strong>${escapeHtml(messageData.name)}</strong>
                <span class="message-status ${statusClass}">${statusText}</span>
            </div>
            <p class="message-text">${escapeHtml(messageData.message)}</p>
            <p class="message-time">${timeAgo}</p>
        `;

        messagesContainer.insertBefore(messageDiv, messagesContainer.firstChild);
    }

    function loadMessages() {
        const messages = JSON.parse(localStorage.getItem('weddingMessages') || '[]');
        const messagesContainer = document.getElementById('guestbookMessages');

        // Clear existing messages except the example
        messagesContainer.innerHTML = '';

        // Add all messages
        messages.forEach(function(messageData) {
            addMessageToDisplay(messageData);
        });

        // If no messages, add example
        if (messages.length === 0) {
            messagesContainer.innerHTML = `
                <div class="message-item">
                    <div class="message-header">
                        <strong>Contoh Tamu</strong>
                        <span class="message-status hadir">Hadir</span>
                    </div>
                    <p class="message-text">Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.</p>
                    <p class="message-time">Baru saja</p>
                </div>
            `;
        }
    }

    function getTimeAgo(date) {
        const seconds = Math.floor((new Date() - date) / 1000);

        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + ' tahun yang lalu';

        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + ' bulan yang lalu';

        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + ' hari yang lalu';

        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + ' jam yang lalu';

        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + ' menit yang lalu';

        return 'Baru saja';
    }

    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, function(m) { return map[m]; });
    }

    // Initialize all functions when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            initCountdown();
            initRSVPForm();
            initGuestBookForm();
        });
    } else {
        initCountdown();
        initRSVPForm();
        initGuestBookForm();
    }

})();
