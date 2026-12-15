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
    ['cbse', 'icse', 'state', 'olympiad', 'ib'].forEach(board => {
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

    content.setAttribute('data-board', board); // store board for skill lookups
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
    // Determine board from the modal content's data-board attribute
    const contentEl = document.getElementById('classModalContent');
    const board = (contentEl && contentEl.getAttribute('data-board')) || 'cbse';
    if (!area || !subject) {
        if (area) area.innerHTML = '<p style="text-align:center;color:var(--text-light);padding:20px;">Syllabus data coming soon for this subject.</p>';
        return;
    }

    const chaptersHTML = subject.chapters.map(ch => {
        // Normalize topics to array of strings
        const topics = (ch.topics || []).map(t => (typeof t === 'string' ? t : (t.topic || t.title || '')));
        const topicsHTML = topics.map((t, ti) => `
            <div class="topic-item" data-key="${key}" data-ch="${ch.no}" data-ti="${ti}">
                <span class="topic-dot">•</span>
                <span class="topic-name">${t}</span>
                <span class="topic-toggle">+</span>
            </div>
        `).join('');

        return `
            <div class="chapter-block">
                <div class="chapter-header" data-ch="${ch.no}">
                    <span class="ch-no">${ch.no}</span>
                    <strong>${ch.title}</strong>
                    <span class="ch-toggle">▼</span>
                </div>
                <div class="topics-list">${topicsHTML}</div>
                <div class="chapter-body" style="display:none;">
                    <div class="topic-resources" id="res-${key}-${ch.no}"></div>
                </div>
            </div>
        `;
    }).join('');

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
            <p style="font-size:0.85rem;color:var(--text-light);margin-bottom:16px;">Click a chapter to expand, then click a topic to view its 7 learning resources.</p>
            ${chaptersHTML}
            ${grammarHTML}
        </div>
    `;

    // Attach chapter expand handlers
    area.querySelectorAll('.chapter-header').forEach(hdr => {
        hdr.addEventListener('click', () => {
            const body = hdr.nextElementSibling;
            const toggle = hdr.querySelector('.ch-toggle');
            if (body.style.display === 'none') {
                body.style.display = 'block';
                toggle.textContent = '▲';
            } else {
                body.style.display = 'none';
                toggle.textContent = '▼';
            }
        });
    });

    // Attach topic expand handlers
    area.querySelectorAll('.topic-item').forEach(tip => {
        tip.addEventListener('click', () => {
            const key = tip.getAttribute('data-key');
            const chNo = tip.getAttribute('data-ch');
            const ti = parseInt(tip.getAttribute('data-ti'));
            const resArea = document.getElementById('res-' + key + '-' + chNo);
            const subject = fullSyllabus[key];
            const chapter = subject.chapters[chNo - 1];
            const topicStr = (chapter.topics[ti] || (typeof chapter.topics[ti] === 'string' ? chapter.topics[ti] : chapter.topics[ti].topic));
            const thisToggle = tip.querySelector('.topic-toggle');

            // If THIS topic is already open (toggle shows −), close it
            if (thisToggle && thisToggle.textContent === '−') {
                resArea.style.display = 'none';
                thisToggle.textContent = '+';
                return;
            }

            // Ensure chapter body is expanded (topic-resources lives inside it)
            const chapterBody = resArea.parentElement;
            const chapterHeader = chapterBody.previousElementSibling;
            if (chapterBody && chapterBody.style.display === 'none' && chapterHeader) {
                chapterBody.style.display = 'block';
                const chToggle = chapterHeader.querySelector('.ch-toggle');
                if (chToggle) chToggle.textContent = '▲';
            }

            // Collapse other topics in same chapter
            resArea.parentElement.querySelectorAll('.topic-resources').forEach(r => { r.style.display = 'none'; });
            tip.parentElement.querySelectorAll('.topic-toggle').forEach(t => { if (t !== thisToggle) t.textContent = '+'; });

            resArea.innerHTML = generateTopicResourceHTML(key, chapter, ti, topicStr, ti, board);
            resArea.style.display = 'block';
            thisToggle.textContent = '−';

            // Attach quiz handlers
            resArea.querySelectorAll('.quiz-q').forEach(qq => {
                const correctAns = parseInt(qq.getAttribute('data-ans'));
                qq.querySelectorAll('.quiz-opt').forEach(opt => {
                    opt.addEventListener('click', () => {
                        const chosen = parseInt(opt.getAttribute('data-oi'));
                        qq.querySelectorAll('.quiz-opt').forEach(o => o.classList.remove('correct', 'wrong'));
                        if (chosen === correctAns) {
                            opt.classList.add('correct');
                        } else {
                            opt.classList.add('wrong');
                            qq.querySelector('.quiz-opt[data-oi="' + correctAns + '"]').classList.add('correct');
                        }
                        const ansDiv = qq.querySelector('.quiz-answer');
                        if (ansDiv) ansDiv.style.display = 'block';
                    });
                });
            });

            // Attach skill map handlers (toggle + quiz)
            attachSkillHandlers(resArea);
        });
    });
}

// ===== Attach Skill Map Event Handlers =====
function attachSkillHandlers(container) {
    // Toggle skill quiz visibility
    container.querySelectorAll('.skill-quiz-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const skillId = btn.getAttribute('data-skill-id');
            const body = document.getElementById('skill-quiz-' + skillId);
            if (body) {
                const isOpen = body.style.display === 'block';
                body.style.display = isOpen ? 'none' : 'block';
                btn.textContent = isOpen ? '🧠 Practice Questions' : '🧠 Hide Practice Questions';
            }
        });
    });

    // Skill quiz answer checking
    container.querySelectorAll('.skill-quiz-q').forEach(qq => {
        const correctAns = parseInt(qq.getAttribute('data-ans'));
        qq.querySelectorAll('.skill-quiz-opt').forEach(opt => {
            opt.addEventListener('click', () => {
                const chosen = parseInt(opt.getAttribute('data-oi'));
                qq.querySelectorAll('.skill-quiz-opt').forEach(o => o.classList.remove('correct', 'wrong'));
                if (chosen === correctAns) {
                    opt.classList.add('correct');
                } else {
                    opt.classList.add('wrong');
                    qq.querySelector('.skill-quiz-opt[data-oi="' + correctAns + '"]').classList.add('correct');
                }
                const ansDiv = qq.querySelector('.skill-quiz-answer');
                if (ansDiv) ansDiv.style.display = 'block';
            });
        });
    });
}

// ===== Generate Topic Resource HTML =====
function generateTopicResourceHTML(key, chapter, ti, topicStr, topicIndex, board) {
    const resources = generateTopicResources(topicStr, chapter, key, topicIndex);
    const resList = [
        { icon: '📚', title: resources.textbook.title, type: 'text', content: resources.textbook.content, pdfUrl: resources.textbook.pdfUrl || null, cls: 'res-textbook' },
        { icon: '✍️', title: resources.practiceQuestions.title, type: 'list', items: resources.practiceQuestions.questions, cls: 'res-practice' },
        { icon: '✅', title: 'Practice Question Solutions', type: 'list', items: resources.practiceSolutions.solutions, cls: 'res-sol' },
        { icon: '📝', title: resources.worksheet.title, type: 'list', items: resources.worksheet.questions, cls: 'res-worksheet' },
        { icon: '🔑', title: 'Worksheet Solutions', type: 'list', items: resources.worksheetSolutions.solutions, cls: 'res-wsol' },
        { icon: '🧠', title: resources.quiz.title, type: 'quiz', items: resources.quiz.questions, cls: 'res-quiz' },
        { icon: '📄', title: resources.test.title, type: 'text', content: resources.test.content, cls: 'res-test' }
    ];

    // Get IXL-style skills for this topic from the skill map
    const skills = (typeof getSkillsForTopic === 'function') ? getSkillsForTopic(board, key, chapter.no, ti) : [];
    const skillsHTML = skills.length > 0 ? renderSkillSection(skills, board, key, chapter.no, ti) : '';

    return `
        <div class="topic-resources-inner">
            ${skillsHTML}
            ${resList.map(r => renderResourceSection(r)).join('')}
        </div>
    `;
}

// ===== Render IXL-Style Skill Section =====
function renderSkillSection(skills, board, subjectKey, chNo, ti) {
    if (!skills || !skills.length) return '';
    let html = `<div class="skill-map-section">
        <h5 class="res-title">🎯 Skill Map (Adaptive Learning)</h5>
        <p class="skill-map-intro">Master each skill to unlock the next. Skills are linked to prerequisites for a personalized learning path.</p>`;

    skills.forEach(skill => {
        const prereqNames = (skill.prerequisites || []).map(pid => {
            const ps = (typeof getSkillById === 'function') ? getSkillById(pid) : null;
            return ps ? ps.name : pid;
        });
        const learningPath = (typeof getLearningPath === 'function') ? getLearningPath(skill.id) : [];
        const pathNames = learningPath.map(s => s.name);

        html += `<div class="skill-card" data-skill-id="${skill.id}">
            <div class="skill-header">
                <span class="skill-badge">${skill.id}</span>
                <span class="skill-name">${skill.name}</span>
            </div>
            <div class="skill-concepts">
                <strong>Concepts:</strong> ${skill.concepts.map(c => `<span class="skill-concept-tag">${c}</span>`).join(' ')}
            </div>
            ${prereqNames.length ? `<div class="skill-prereq"><strong>Prerequisites:</strong> ${prereqNames.join(' → ')}</div>` : '<div class="skill-prereq skill-prereq-none">✅ No prerequisites — start here!</div>'}
            ${pathNames.length > 1 ? `<div class="skill-path"><strong>Learning Path:</strong> ${pathNames.join(' → ')}</div>` : ''}
            <div class="skill-questions">
                <button class="skill-quiz-toggle" data-skill-id="${skill.id}">🧠 Practice Questions (${(skill.questions?.easy?.length||0)+(skill.questions?.medium?.length||0)+(skill.questions?.hard?.length||0)})</button>
                <div class="skill-quiz-body" id="skill-quiz-${skill.id}" style="display:none;">
                    ${renderSkillQuestions(skill)}
                </div>
            </div>
        </div>`;
    });

    html += `</div>`;
    return html;
}

// ===== Render Questions for a Skill (easy/medium/hard) =====
function renderSkillQuestions(skill) {
    const q = skill.questions || {};
    let html = '';
    ['easy', 'medium', 'hard'].forEach(level => {
        const items = q[level] || [];
        if (!items.length) return;
        const label = level === 'easy' ? '🟢 Easy' : level === 'medium' ? '🟡 Medium' : '🔴 Hard';
        html += `<div class="skill-level">
            <h6 class="skill-level-title">${label} (${items.length})</h6>
            <div class="skill-quiz-list">
                ${items.map((item, i) => `
                    <div class="skill-quiz-q" data-ans="${item.ans}">
                        <p class="skill-quiz-qtext"><strong>${level === 'easy' ? 'E' : level === 'medium' ? 'M' : 'H'}${i + 1}.</strong> ${item.q}</p>
                        <div class="skill-quiz-opts">
                            ${item.opts.map((o, oi) => `<button class="skill-quiz-opt" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${o}</button>`).join('')}
                        </div>
                        <div class="skill-quiz-answer" style="display:none;">✓ Correct: ${String.fromCharCode(65 + item.ans)}. ${item.opts[item.ans]}</div>
                    </div>
                `).join('')}
            </div>
        </div>`;
    });
    return html || '<p>No practice questions available for this skill yet.</p>';
}

function renderResourceSection(r) {
    if (r.type === 'text') {
        // For Textbook resource: show topic-wise content + PDF link (opens in internal viewer)
        if (r.cls === 'res-textbook') {
            const pdfBtn = r.pdfUrl
                ? `<button class="pdf-download-btn" onclick="openPdfViewer('${r.pdfUrl}', '${r.title.replace(/'/g, "\\'")}')">📖 View Textbook PDF (in website)</button>`
                : '';
            return `
                <div class="resource-section ${r.cls}">
                    <h5 class="res-title">${r.icon} ${r.title}</h5>
                    <div class="res-content">${r.content.replace(/\n/g, '<br>')}</div>
                    ${pdfBtn}
                </div>
            `;
        }
        // For other text resources (e.g., Test): show content + optional PDF
        const pdfBtn = r.pdfUrl
            ? `<a href="${r.pdfUrl}" target="_blank" rel="noopener noreferrer" class="pdf-download-btn">📖 Download/Open Textbook PDF</a>`
            : '';
        return `
            <div class="resource-section ${r.cls}">
                <h5 class="res-title">${r.icon} ${r.title}</h5>
                <div class="res-content">${r.content.replace(/\n/g, '<br>')}</div>
                ${pdfBtn}
            </div>
        `;
    }
    if (r.type === 'list') {
        return `
            <div class="resource-section ${r.cls}">
                <h5 class="res-title">${r.icon} ${r.title}</h5>
                <ol class="res-list">
                    ${r.items.map((it, i) => `<li><span class="q-num">${i + 1}.</span> ${it}</li>`).join('')}
                </ol>
            </div>
        `;
    }
    if (r.type === 'quiz') {
        return `
            <div class="resource-section ${r.cls}">
                <h5 class="res-title">${r.icon} ${r.title}</h5>
                <div class="quiz-list">
                    ${r.items.map((q, i) => `
                        <div class="quiz-q" data-ans="${q.ans}">
                            <p class="quiz-qtext"><strong>Q${i + 1}.</strong> ${q.q}</p>
                            <div class="quiz-opts">
                                ${q.opts.map((o, oi) => `<button class="quiz-opt" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${o}</button>`).join('')}
                            </div>
                            <div class="quiz-answer" style="display:none;">✓ Correct answer: ${String.fromCharCode(65 + q.ans)}. ${q.opts[q.ans]}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    return '';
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

// ===== PDF Viewer (displays PDF inside the website via Google Docs Viewer) =====
// NCERT and many PDF hosts block direct iframe embedding (X-Frame-Options/CORS).
// Google Docs Viewer fetches the PDF server-side and renders it in an embeddable frame,
// so the PDF displays inside the website itself.
function openPdfViewer(pdfUrl, title) {
    const modal = document.getElementById('pdfViewerModal');
    const frame = document.getElementById('pdfViewerFrame');
    const titleEl = document.getElementById('pdfViewerTitle');
    const downloadEl = document.getElementById('pdfViewerDownload');
    const fallbackEl = document.getElementById('pdfViewerFallback');
    if (!modal || !frame || !pdfUrl) return;

    // Set title and direct links (download/fallback open the raw PDF)
    if (titleEl) titleEl.textContent = '📖 ' + (title || 'Textbook PDF');
    if (downloadEl) downloadEl.href = pdfUrl;
    if (fallbackEl) fallbackEl.href = pdfUrl;

    // Use Google Docs Viewer to render the PDF inside the website
    const viewerUrl = 'https://docs.google.com/viewer?url=' + encodeURIComponent(pdfUrl) + '&embedded=true';
    frame.src = viewerUrl;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePdfViewer() {
    const modal = document.getElementById('pdfViewerModal');
    const frame = document.getElementById('pdfViewerFrame');
    if (frame) frame.src = ''; // stop loading
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modals on Escape (existing handler closes all .modal.active including pdfViewerModal)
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


// ===== Activity Section Rendering =====
(function() {
    if (typeof ACTIVITY === 'undefined') {
        console.warn('Activity data not loaded');
        return;
    }

    let currentBoard = 'cbse';
    let currentSubject = null;

    // Board labels
    const boardLabels = { cbse: 'CBSE', icse: 'ICSE', ib: 'IB', olympiad: 'Olympiad' };

    // Initialize Activity section
    function initActivity() {
        renderBoardTabs();
        renderSubjectTabs(currentBoard);
        renderClassGrid(currentBoard, currentSubject);

        // Board tab clicks
        document.querySelectorAll('.activity-board-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                document.querySelectorAll('.activity-board-tab').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                currentBoard = this.dataset.activityBoard;
                currentSubject = null;
                renderSubjectTabs(currentBoard);
                renderClassGrid(currentBoard, currentSubject);
                closeActivityTopic();
            });
        });
    }

    // Render board tabs
    function renderBoardTabs() {
        const boards = ACTIVITY_STATS.boards || Object.keys(ACTIVITY);
        const container = document.querySelector('.activity-board-tabs');
        if (!container) return;
        container.innerHTML = boards.map(b =>
            `<button class="activity-board-tab ${b === currentBoard ? 'active' : ''}" data-activity-board="${b}">${boardLabels[b] || b}</button>`
        ).join('');
    }

    // Render subject tabs for a board
    function renderSubjectTabs(board) {
        const boardData = ACTIVITY[board];
        if (!boardData) return;
        const subjects = Object.keys(boardData);
        const container = document.getElementById('activitySubjectTabs');
        if (!container) return;

        // Group by type: show Math first, then English
        const mathSubs = subjects.filter(s => boardData[s].type === 'math');
        const engSubs = subjects.filter(s => boardData[s].type === 'english');
        const ordered = [...mathSubs, ...engSubs];

        container.innerHTML = ordered.map(s => {
            const subj = boardData[s];
            const badge = subj.type === 'math' ? 'badge-math' : 'badge-english';
            const typeLabel = subj.type === 'math' ? 'MATH' : 'ENG';
            return `<button class="activity-subject-tab" data-activity-subject="${s}">
                <span class="subject-type-badge ${badge}">${typeLabel}</span>${subj.title}
            </button>`;
        }).join('');

        // Subject tab clicks
        container.querySelectorAll('.activity-subject-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                container.querySelectorAll('.activity-subject-tab').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                currentSubject = this.dataset.activitySubject;
                renderClassGrid(board, currentSubject);
                closeActivityTopic();
            });
        });
    }

    // Render class grid for a board + subject
    function renderClassGrid(board, subject) {
        const container = document.getElementById('activityClassGrid');
        if (!container) return;

        let subjects = subject ? [subject] : Object.keys(ACTIVITY[board] || {});
        let html = '';

        subjects.forEach(s => {
            const subj = ACTIVITY[board][s];
            if (!subj || !subj.topics || subj.topics.length === 0) return;

            html += `<div class="activity-class-card" data-activity-subject="${s}">
                <span class="class-num">Class ${subj.class}</span>
                <span class="class-name">${subj.title}</span>
                <div class="class-topic-count">${subj.topics.length} topics</div>
            </div>`;
        });

        container.innerHTML = html || '<p style="text-align:center;color:var(--text-light);padding:20px;">Select a subject to view classes</p>';

        // Class card clicks
        container.querySelectorAll('.activity-class-card').forEach(card => {
            card.addEventListener('click', function() {
                const s = this.dataset.activitySubject;
                renderTopicList(board, s);
            });
        });
    }

    // Render topic list for a subject
    function renderTopicList(board, subjectKey) {
        const subj = ACTIVITY[board][subjectKey];
        if (!subj) return;

        const container = document.getElementById('activityClassGrid');
        if (!container) return;

        let html = `<div style="grid-column: 1/-1; margin-bottom: 16px;">
            <button class="btn-back" onclick="backToClasses('${board}')">← Back to Classes</button>
            <h3 style="margin: 0 0 4px; color: var(--text);">${subj.title} — Class ${subj.class} (${boardLabels[board]})</h3>
            <p style="margin: 0; color: var(--text-light); font-size: 0.9rem;">${subj.topics.length} topics available</p>
        </div>`;

        subj.topics.forEach((topic, idx) => {
            html += `<div class="activity-class-card" data-activity-topic="${idx}">
                <span class="class-num" style="font-size: 1.2rem;">${idx + 1}</span>
                <span class="class-name" style="display: block; font-size: 0.82rem; margin-top: 6px; line-height: 1.3;">${topic.topic}</span>
            </div>`;
        });

        container.innerHTML = html;

        // Topic card clicks
        container.querySelectorAll('[data-activity-topic]').forEach(card => {
            card.addEventListener('click', function() {
                const idx = parseInt(this.dataset.activityTopic);
                openActivityTopic(board, subjectKey, idx);
            });
        });
    }

    // Make backToClasses available globally
    window.backToClasses = function(board) {
        renderClassGrid(board, currentSubject);
        closeActivityTopic();
    };

    // Open a topic lesson
    function openActivityTopic(board, subjectKey, topicIndex) {
        const lesson = getActivityForTopic(board, subjectKey, topicIndex);
        if (!lesson) return;

        document.getElementById('activityClassGrid').style.display = 'none';
        document.getElementById('activitySubjectTabs').style.display = 'none';

        const viewer = document.getElementById('activityTopicViewer');
        viewer.style.display = 'block';

        document.getElementById('activityTopicTitle').textContent = lesson.topic;
        document.getElementById('activityTopicChapter').textContent = `Chapter: ${lesson.chapter} | Class ${lesson.class} | ${boardLabels[board]}`;

        // Build lesson HTML
        let html = '';

        // Concept box
        html += `<div class="activity-concept-box"><strong>💡 Concept:</strong> ${lesson.concept}</div>`;

        // Examples
        if (lesson.examples && lesson.examples.length > 0) {
            html += `<div class="activity-examples-section">
                <h4 class="activity-section-title">📝 Worked Examples</h4>`;
            lesson.examples.forEach((ex, i) => {
                html += `<div class="activity-example-card">
                    <p class="activity-example-q"><strong>Example ${i + 1}:</strong> ${ex.q}</p>
                    <ul class="activity-example-steps">
                        ${ex.steps.map(s => `<li>${s}</li>`).join('')}
                    </ul>
                    ${ex.ans ? `<div class="activity-example-ans">Answer: ${ex.ans}</div>` : ''}
                </div>`;
            });
            html += `</div>`;
        }

        // Practice
        if (lesson.practice && lesson.practice.length > 0) {
            html += `<div class="activity-practice-section">
                <h4 class="activity-section-title">✍️ Practice Questions</h4>`;
            lesson.practice.forEach((p, i) => {
                const typeLabel = p.type === 'open' ? 'Open-ended' : p.type;
                html += `<div class="activity-practice-card">
                    <span class="practice-type">${typeLabel}</span>
                    ${p.q}
                </div>`;
            });
            html += `</div>`;
        }

        document.getElementById('activityTopicBody').innerHTML = html;

        // Scroll to viewer
        viewer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Close topic viewer
    window.closeActivityTopic = function() {
        document.getElementById('activityTopicViewer').style.display = 'none';
        document.getElementById('activityClassGrid').style.display = 'grid';
        if (currentSubject) {
            document.getElementById('activitySubjectTabs').style.display = 'flex';
        }
        document.getElementById('activityTopicBody').innerHTML = '';
    };

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initActivity);
    } else {
        initActivity();
    }
})();
