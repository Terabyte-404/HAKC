// ===== DEVOTIONS MANAGEMENT SYSTEM =====

// Initialize sample devotions on first load
function initializeSampleDevotions() {
    const existingDevotions = localStorage.getItem('hakc_devotions');
    
    if (!existingDevotions) {
        const sampleDevotions = [
            {
                id: Date.now() - 10000000,
                title: "Faith Over Fear",
                content: "Fear is a natural response to the unknown, but faith calls us to trust in God's plan. When we face uncertainty, we have a choice: to be paralyzed by fear or empowered by faith. Scripture reminds us in 2 Timothy 1:7 that God has not given us a spirit of fear, but of power, love, and a sound mind. This week, I encourage you to identify one area where fear is holding you back. Perhaps it's fear of failure, rejection, or the unknown future. Instead of giving in to that fear, take it to God in prayer. Trust that He is bigger than any circumstance you face. When anxiety rises, remember that faith is the antidote. Faith doesn't deny the reality of our challenges; it declares the reality of God's faithfulness. Choose faith. Stand firm in the knowledge that God walks with you through every valley. Let your faith grow stronger than your fears.",
                topic: "faith",
                scripture: "2 Timothy 1:7",
                author: "Pastor John Smith",
                date: new Date(Date.now() - 10000000).toISOString(),
                type: "devotion"
            },
            {
                id: Date.now() - 5000000,
                title: "Prayer: The Key to Connection",
                content: "Prayer is not just a religious duty; it's an intimate conversation with our Father. In a world filled with noise and distractions, prayer is our direct line to God's heart. Jesus modeled prayer throughout His ministry, showing us its importance. Prayer is where we find strength, wisdom, and peace. When we pray, we acknowledge God's sovereignty and our dependence on Him. Prayer changes us more than it changes circumstances, though God certainly works through our prayers. This week, commit to a deeper prayer life. Don't just pray with your mouth; pray with your heart. Be honest with God about your struggles, your doubts, and your dreams. Listen for His voice. Prayer is a two-way conversation. Set aside quiet time to simply be present with God. Let prayer become your first response, not your last resort. As we deepen this connection through prayer, we'll experience His peace, guidance, and love in unprecedented ways.",
                topic: "prayer",
                scripture: "Philippians 4:6-7",
                author: "Pastor Maria Garcia",
                date: new Date(Date.now() - 5000000).toISOString(),
                type: "devotion"
            },
            {
                id: Date.now() - 2000000,
                title: "Grace is Enough",
                content: "We live in a performance-driven world where we're constantly trying to measure up. But the gospel offers us something radically different: grace. Grace is God's unmerited favor, and it is more than enough. In 2 Corinthians 12:9, Paul writes about his weakness and God's response: 'My grace is sufficient for you, for my power is made perfect in weakness.' This is revolutionary. We don't earn God's love through our accomplishments or lose it through our failures. His grace covers both our greatest triumphs and deepest disappointments. This week, let this truth soak into your spirit. You are loved, not because of what you do, but because of who you are in Christ. When you stumble, grace picks you up. When you succeed, grace keeps you humble. When you're overwhelmed, grace sustains you. Stop striving to be enough and start believing that His grace is enough. Share that grace with others who are struggling. Let them see the freedom that comes from accepting God's unconditional love.",
                topic: "grace",
                scripture: "2 Corinthians 12:9",
                author: "Pastor David Johnson",
                date: new Date(Date.now() - 2000000).toISOString(),
                type: "devotion"
            }
        ];
        
        localStorage.setItem('hakc_devotions', JSON.stringify(sampleDevotions));
    }
}

// Save a new devotion
function saveNewDevotion(devotion) {
    let devotions = JSON.parse(localStorage.getItem('hakc_devotions') || '[]');
    
    devotions.unshift({
        id: Date.now(),
        ...devotion,
        date: new Date().toISOString(),
        type: "devotion"
    });
    
    localStorage.setItem('hakc_devotions', JSON.stringify(devotions));
    return devotions;
}

// Get all devotions
function getAllDevotions() {
    return JSON.parse(localStorage.getItem('hakc_devotions') || '[]');
}

// Get devotion by ID
function getDevotionById(id) {
    const devotions = getAllDevotions();
    return devotions.find(d => d.id === id);
}

// Delete devotion
function deleteDevotionById(id) {
    let devotions = getAllDevotions();
    devotions = devotions.filter(d => d.id !== id);
    localStorage.setItem('hakc_devotions', JSON.stringify(devotions));
}

// Format date nicely
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Count words
function countWords(text) {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

// ===== DEVOTIONS PAGE =====

if (document.getElementById('devotionsContainer')) {
    // Initialize sample devotions
    initializeSampleDevotions();
    
    // Load and display devotions
    function loadDevotions() {
        const devotions = getAllDevotions();
        const container = document.getElementById('devotionsContainer');
        const emptyState = document.getElementById('emptyState');
        
        if (devotions.length === 0) {
            container.innerHTML = '';
            emptyState.classList.remove('hidden');
            return;
        }
        
        emptyState.classList.add('hidden');
        
        // Sort by date (newest first)
        devotions.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        container.innerHTML = devotions.map(devotion => `
            <article class="devotion-card">
                <div class="devotion-header">
                    <h3>${escapeHtml(devotion.title)}</h3>
                    <span class="devotion-date">${formatDate(devotion.date)}</span>
                </div>
                
                ${devotion.scripture ? `<p class="devotion-scripture"><strong>Scripture:</strong> ${escapeHtml(devotion.scripture)}</p>` : ''}
                
                <p class="devotion-topic">
                    <span class="topic-badge">${devotion.topic || 'Spiritual Encouragement'}</span>
                </p>
                
                <p class="devotion-excerpt">
                    ${truncateText(devotion.content, 150)}
                </p>
                
                <div class="devotion-footer">
                    <span class="devotion-author">— ${escapeHtml(devotion.author || 'Pastor')}</span>
                    <button class="btn btn-small" onclick="openDevotionModal(${devotion.id})">Read Full</button>
                </div>
            </article>
        `).join('');
    }
    
    // Open modal with full devotion
    function openDevotionModal(id) {
        const devotion = getDevotionById(id);
        if (!devotion) return;
        
        const modal = document.getElementById('devotionModal');
        const content = document.getElementById('modalDevotionContent');
        
        content.innerHTML = `
            <article class="full-devotion">
                <h2>${escapeHtml(devotion.title)}</h2>
                
                <div class="devotion-meta">
                    <span class="author">By ${escapeHtml(devotion.author || 'Pastor')}</span>
                    <span class="date">${formatDate(devotion.date)}</span>
                    ${devotion.scripture ? `<span class="scripture"><strong>Scripture:</strong> ${escapeHtml(devotion.scripture)}</span>` : ''}
                </div>
                
                <div class="devotion-body">
                    ${devotion.content.split('\n').map(para => para.trim() ? `<p>${escapeHtml(para)}</p>` : '').join('')}
                </div>
                
                <div class="devotion-actions">
                    <button class="btn btn-small" onclick="shareDevotionSocial('${escapeHtml(devotion.title)}')">Share</button>
                    <button class="btn btn-small btn-secondary" onclick="closeDevotionModal()">Close</button>
                </div>
            </article>
        `;
        
        modal.classList.remove('hidden');
    }
    
    // Close modal
    function closeDevotionModal() {
        document.getElementById('devotionModal').classList.add('hidden');
    }
    
    // Close modal on background click
    document.addEventListener('click', function(e) {
        const modal = document.getElementById('devotionModal');
        if (e.target === modal) {
            closeDevotionModal();
        }
    });
    
    // Search functionality
    document.getElementById('searchDevotions').addEventListener('keyup', function() {
        const searchTerm = this.value.toLowerCase();
        const devotions = getAllDevotions();
        const container = document.getElementById('devotionsContainer');
        
        const filtered = devotions.filter(d => 
            d.title.toLowerCase().includes(searchTerm) ||
            d.content.toLowerCase().includes(searchTerm) ||
            (d.scripture && d.scripture.toLowerCase().includes(searchTerm))
        );
        
        if (filtered.length === 0) {
            container.innerHTML = '<p class="no-results">No devotions found matching your search.</p>';
            return;
        }
        
        // Sort by date
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        container.innerHTML = filtered.map(devotion => `
            <article class="devotion-card">
                <div class="devotion-header">
                    <h3>${escapeHtml(devotion.title)}</h3>
                    <span class="devotion-date">${formatDate(devotion.date)}</span>
                </div>
                
                ${devotion.scripture ? `<p class="devotion-scripture"><strong>Scripture:</strong> ${escapeHtml(devotion.scripture)}</p>` : ''}
                
                <p class="devotion-topic">
                    <span class="topic-badge">${devotion.topic || 'Spiritual Encouragement'}</span>
                </p>
                
                <p class="devotion-excerpt">
                    ${truncateText(devotion.content, 150)}
                </p>
                
                <div class="devotion-footer">
                    <span class="devotion-author">— ${escapeHtml(devotion.author || 'Pastor')}</span>
                    <button class="btn btn-small" onclick="openDevotionModal(${devotion.id})">Read Full</button>
                </div>
            </article>
        `).join('');
    });
    
    // Sort functionality
    document.getElementById('sortDevotions').addEventListener('change', function() {
        const sort = this.value;
        const devotions = getAllDevotions();
        
        if (sort === 'oldest') {
            devotions.sort((a, b) => new Date(a.date) - new Date(b.date));
        } else {
            devotions.sort((a, b) => new Date(b.date) - new Date(a.date));
        }
        
        const container = document.getElementById('devotionsContainer');
        container.innerHTML = devotions.map(devotion => `
            <article class="devotion-card">
                <div class="devotion-header">
                    <h3>${escapeHtml(devotion.title)}</h3>
                    <span class="devotion-date">${formatDate(devotion.date)}</span>
                </div>
                
                ${devotion.scripture ? `<p class="devotion-scripture"><strong>Scripture:</strong> ${escapeHtml(devotion.scripture)}</p>` : ''}
                
                <p class="devotion-topic">
                    <span class="topic-badge">${devotion.topic || 'Spiritual Encouragement'}</span>
                </p>
                
                <p class="devotion-excerpt">
                    ${truncateText(devotion.content, 150)}
                </p>
                
                <div class="devotion-footer">
                    <span class="devotion-author">— ${escapeHtml(devotion.author || 'Pastor')}</span>
                    <button class="btn btn-small" onclick="openDevotionModal(${devotion.id})">Read Full</button>
                </div>
            </article>
        `).join('');
    });
    
    // Load on page load
    loadDevotions();
}

// ===== ADMIN PAGE =====

if (document.getElementById('devotionForm')) {
    const form = document.getElementById('devotionForm');
    const titleInput = document.getElementById('devotionTitle');
    const contentInput = document.getElementById('devotionContent');
    
    // Update character counts
    titleInput.addEventListener('input', function() {
        document.getElementById('titleCount').textContent = this.value.length;
    });
    
    contentInput.addEventListener('input', function() {
        const wordCount = countWords(this.value);
        document.getElementById('contentCount').textContent = wordCount;
        
        const warning = document.getElementById('wordWarning');
        if (wordCount > 300) {
            warning.textContent = `⚠️ Over limit by ${wordCount - 300} words`;
            warning.style.color = '#dc2626';
        } else if (wordCount === 300) {
            warning.textContent = '✓ Perfect! Exactly 300 words';
            warning.style.color = '#10b981';
        } else if (wordCount > 280) {
            warning.textContent = `📝 ${300 - wordCount} words remaining`;
            warning.style.color = '#f59e0b';
        } else {
            warning.textContent = '';
        }
    });
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const wordCount = countWords(contentInput.value);
        if (wordCount > 300) {
            showAlert('Please reduce your message to 300 words or less.', 'error');
            return;
        }
        
        const devotion = {
            title: titleInput.value,
            content: contentInput.value,
            topic: document.getElementById('devotionTopic').value || 'other',
            scripture: document.getElementById('devotionScripture').value,
            author: document.getElementById('devotionAuthor').value
        };
        
        saveNewDevotion(devotion);
        
        // Show success message
        document.getElementById('devotionForm').classList.add('hidden');
        document.getElementById('successMessage').classList.remove('hidden');
        
        // Reload recent devotions
        loadRecentDevotions();
        
        // Reset form
        this.reset();
        document.getElementById('titleCount').textContent = '0';
        document.getElementById('contentCount').textContent = '0';
        document.getElementById('wordWarning').textContent = '';
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            document.getElementById('successMessage').classList.add('hidden');
            document.getElementById('devotionForm').classList.remove('hidden');
        }, 5000);
    });
    
    // Load recent devotions
    function loadRecentDevotions() {
        const devotions = getAllDevotions();
        const recentContainer = document.getElementById('recentDevotionsContainer');
        
        const recent = devotions.slice(0, 5);
        
        if (recent.length === 0) {
            recentContainer.innerHTML = '<p>No devotions posted yet.</p>';
            return;
        }
        
        recentContainer.innerHTML = recent.map(devotion => `
            <div class="recent-devotion-item">
                <div class="recent-item-header">
                    <h4>${escapeHtml(devotion.title)}</h4>
                    <span class="recent-item-date">${formatDate(devotion.date)}</span>
                </div>
                <p class="recent-item-preview">${truncateText(devotion.content, 100)}</p>
                <div class="recent-item-actions">
                    <small>${countWords(devotion.content)} words</small>
                    <button class="btn-icon" onclick="deleteRecentDevotionWithConfirm(${devotion.id})">🗑️</button>
                </div>
            </div>
        `).join('');
    }
    
    // Load recent devotions on page load
    loadRecentDevotions();
}

// Delete with confirmation
function deleteRecentDevotionWithConfirm(id) {
    if (confirm('Are you sure you want to delete this devotion? This action cannot be undone.')) {
        deleteDevotionById(id);
        loadRecentDevotions();
        showAlert('Devotion deleted successfully.', 'success');
    }
}

// Share on social (demo)
function shareDevotionSocial(title) {
    const text = `Check out this inspiring devotion from HAKC: "${title}"`;
    const url = window.location.href;
    
    showAlert(`Share this devotion: "${title}"`, 'info');
}

// Helper: Truncate text
function truncateText(text, length) {
    if (text.length <= length) return escapeHtml(text);
    return escapeHtml(text.substring(0, length)) + '...';
}

// Helper: Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
