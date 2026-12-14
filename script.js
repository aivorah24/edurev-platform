// ===== Initialize on DOM Load =====
document.addEventListener('DOMContentLoaded', () => {
    initClassCards();
    initClassTabs();
    initCourseTabs();
    initSearch();
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimation();
});

// ===== Render Class Cards =====
function initClassCards() {
    ['cbse', 'icse', 'state'].forEach(board => {
        const container = document.getElementById(board + 'Classes');
        if (!container) return;
        container.innerHTML = classData[board].map(c => `
            <div class="class-card" data-board="${board}" data-class="${c.class}">
                <span class="class-num">${c.class}</span>
                <span class="class-name">${c.name}</span>
            </div>
        `).join('');
    });

    // Attach click handlers
    document.querySelectorAll('.class-card').forEach(card => {
        card.addEventListener('click', () => {
            const board = card.getAttribute('data-board');
            const classNum = parseInt(card.getAttribute('data-class'));
            const classInfo = classData[board].find(c => c.class === classNum);
            openClassModal(classInfo, board);
        });
    });
}

// ===== Class Tabs =====
function initClassTabs() {
    document.querySelectorAll('.class-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.class-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const board = tab.getAttribute('data-tab');
            document.getElementById('cbseClasses').style.display = board === 'cbse' ? 'grid' : 'none';
            document.getElementById('icseClasses').style.display = board === 'icse' ? 'grid' : 'none';
            document.getElementById('stateClasses').style.display = board === 'state' ? 'grid' : 'none';
            document.getElementById('olympiadClasses').style.display = board === 'olympiad' ? 'grid' : 'none';
            document.getElementById('ibClasses').style.display = board === 'ib' ? 'grid' : 'none';
        });
    });
}

// ===== Class Modal =====
function openClassModal(classInfo, board) {
    const modal = document.getElementById('classModal');
    const content = document.getElementById('classModalContent');
    if (!modal || !content) return;

    const subjectHTML = classInfo.subjects.map(s => `
        <div class="subject-chip" data-subject-key="${s.key}">
            <span class="s-icon">${s.icon}</span>
            <span class="s-name">${s.name}</span>
        </div>
    `).join('');

    const boardName = board === 'cbse' ? 'CBSE' : board === 'icse' ? 'ICSE' : board === 'olympiad' ? 'Olympiad' : board === 'ib' ? 'IB World School' : 'State Board';

    content.innerHTML = `
        <div class="class-modal-header">
            <span class="class-big">${classInfo.class}</span>
            <h3>${classInfo.name} - ${boardName}</h3>
            <p>${classInfo.subjects.length} subjects • NCERT-aligned syllabus</p>
        </div>
        <h4 style="font-size:1rem;margin-bottom:12px;">📚 Subjects</h4>
        <div class="subjects-grid">${subjectHTML}</div>
        <div id="subjectSyllabusArea">
            <p style="text-align:center;color:var(--text-light);padding:20px;">Click on a subject above to view its full chapter-wise syllabus</p>
        </div>
    `;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Attach click handlers to subject chips
    content.querySelectorAll('.subject-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const key = chip.getAttribute('data-subject-key');
            showSubjectSyllabus(key);
        });
    });
}

// ===== Show Subject Syllabus =====
function showSubjectSyllabus(key) {
    const area = document.getElementById('subjectSyllabusArea');
    const subject = fullSyllabus[key];
    if (!area || !subject) {
        if (area) area.innerHTML = '<p style="text-align:center;color:var(--text-light);padding:20px;">Syllabus data coming soon for this subject.</p>';
        return;
    }

    const chaptersHTML = subject.chapters.map(ch => `
        <div class="chapter-item">
            <span class="ch-no">${ch.no}</span>
            <strong>${ch.title}</strong>
            <div style="font-size:0.82rem;color:var(--text-light);margin-top:4px;padding-left:34px;">${ch.topics.join(' • ')}</div>
        </div>
    `).join('');

    let grammarHTML = '';
    if (subject.grammarTopics && subject.grammarTopics.length > 0) {
        grammarHTML = `
            <h4 style="font-size:1rem;margin:20px 0 12px;display:flex;align-items:center;gap:8px;">✏️ Grammar Topics</h4>
            <ul style="list-style:none;padding:0;margin:0;">
                ${subject.grammarTopics.map(g => `<li style="padding:6px 0;border-bottom:1px solid var(--border);font-size:0.9rem;color:var(--text);">• ${g}</li>`).join('')}
            </ul>
        `;
    }

    area.innerHTML = `
        <div class="syllabus-preview" style="border:2px solid var(--primary);">
            <h4 style="font-size:1.1rem;margin-bottom:12px;">📖 ${subject.title} Syllabus${subject.textbook ? ' (' + subject.textbook + ')' : ''}</h4>
            ${chaptersHTML}
            ${grammarHTML}
        </div>
    `;
}

// ===== Popular Courses =====
function initCourseTabs() {
    const container = document.getElementById('popularCourses');
    if (!container) return;

    function render(filter) {
        const filtered = filter === 'all' ? popularCourses : popularCourses.filter(c => c.type === filter);
        container.innerHTML = filtered.map(c => `
            <div class="popular-card">
                <div class="popular-thumb ${c.thumb}">${c.icon}</div>
                <div class="popular-body">
                    <h4>${c.title}</h4>
                    <p>${c.desc}</p>
                    <div class="popular-meta">
                        <span>📚 ${c.lessons} lessons</span>
                        <span class="popular-badge badge-${c.badge}">${c.badge === 'free' ? 'Free' : 'Premium'}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    render('all');

    document.querySelectorAll('.course-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.course-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            render(tab.getAttribute('data-filter'));
        });
    });
}

// ===== Search =====
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        // Search class cards
        document.querySelectorAll('.class-card').forEach(card => {
            const name = card.querySelector('.class-name').textContent.toLowerCase();
            const num = card.querySelector('.class-num').textContent;
            if (query === '' || name.includes(query) || num.includes(query)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
        // Search exam tags
        document.querySelectorAll('.exam-tag').forEach(tag => {
            if (query === '' || tag.textContent.toLowerCase().includes(query)) {
                tag.style.display = 'inline-block';
            } else {
                tag.style.display = 'none';
            }
        });
    });
}

// ===== Modals =====
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modals on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(m => {
            m.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
});

// ===== Mobile Menu =====
function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const menu = document.getElementById('mobileMenu');
    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('active');
        });
        menu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => menu.classList.remove('active'));
        });
    }
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// ===== Scroll Animation =====
function initScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.05 });

    document.querySelectorAll('.section, .stat-card, .feature-card, .exam-category, .testimonial-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}
