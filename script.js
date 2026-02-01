// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navMenu.classList.remove('active');
        }
    });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
    }
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 23, 42, 0.98)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
    }
});

// Animate skill bars on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-category').forEach(category => {
    observer.observe(category);
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const subject = contactForm.querySelectorAll('input[type="text"]')[1].value;
        const message = contactForm.querySelector('textarea').value;
        
        // Here you would typically send the data to a server
        // For now, we'll just show an alert
        alert(`Thank you for your message, ${name}! I'll get back to you soon.`);
        
        // Reset form
        contactForm.reset();
    });
}

// Add animation to project cards on scroll
const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            projectObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    projectObserver.observe(card);
});

// Add typing effect to hero title (optional enhancement)
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    const highlightText = heroTitle.querySelector('.highlight')?.textContent || '';
    // This is a simple implementation - you can enhance it further
}

// Active navigation link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Photo Upload Functionality
const photoUpload = document.getElementById('photo-upload');
const profilePhoto = document.getElementById('profile-photo');
const profilePlaceholder = document.getElementById('profile-placeholder');
const profileEditOverlay = document.getElementById('profile-edit-overlay');

if (photoUpload && profilePhoto && profilePlaceholder) {
    // Load saved photo from localStorage
    const savedPhoto = localStorage.getItem('profilePhoto');
    if (savedPhoto) {
        profilePhoto.src = savedPhoto;
        profilePhoto.style.display = 'block';
        profilePlaceholder.style.display = 'none';
        if (profileEditOverlay) {
            profileEditOverlay.style.display = 'block';
        }
    }

    photoUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                profilePhoto.src = event.target.result;
                profilePhoto.style.display = 'block';
                profilePlaceholder.style.display = 'none';
                if (profileEditOverlay) {
                    profileEditOverlay.style.display = 'block';
                }
                // Save to localStorage
                localStorage.setItem('profilePhoto', event.target.result);
            };
            reader.readAsDataURL(file);
        }
    });
}

// Remove Profile Photo Function
function removeProfilePhoto() {
    if (confirm('Are you sure you want to remove your profile photo?')) {
        // Remove from localStorage
        localStorage.removeItem('profilePhoto');
        
        // Reset UI
        const profilePhoto = document.getElementById('profile-photo');
        const profilePlaceholder = document.getElementById('profile-placeholder');
        const profileEditOverlay = document.getElementById('profile-edit-overlay');
        const photoUpload = document.getElementById('photo-upload');
        
        if (profilePhoto) {
            profilePhoto.src = '';
            profilePhoto.style.display = 'none';
        }
        
        if (profilePlaceholder) {
            profilePlaceholder.style.display = 'flex';
        }
        
        if (profileEditOverlay) {
            profileEditOverlay.style.display = 'none';
        }
        
        if (photoUpload) {
            photoUpload.value = '';
        }
        
        alert('Profile photo removed successfully!');
    }
}

// Video Upload Functionality
const videoUpload = document.getElementById('video-upload');
const introVideo = document.getElementById('intro-video');
const videoPlaceholder = document.getElementById('video-placeholder');

if (videoUpload && introVideo && videoPlaceholder) {
    // Load saved video from localStorage
    const savedVideo = localStorage.getItem('introVideo');
    if (savedVideo) {
        introVideo.src = savedVideo;
        introVideo.style.display = 'block';
        videoPlaceholder.style.display = 'none';
    }

    videoUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                introVideo.src = event.target.result;
                introVideo.style.display = 'block';
                videoPlaceholder.style.display = 'none';
                // Save to localStorage
                localStorage.setItem('introVideo', event.target.result);
            };
            reader.readAsDataURL(file);
        }
    });
}

// Assignment Upload Functionality
const assignmentForm = document.getElementById('assignment-upload-form');
const assignmentFile = document.getElementById('assignment-file');
const fileName = document.getElementById('file-name');
const assignmentsGrid = document.getElementById('assignments-grid');

// Load saved assignments from localStorage
let assignments = JSON.parse(localStorage.getItem('assignments')) || [];

if (assignments.length === 0) {
    assignmentsGrid.innerHTML = `
        <div class="empty-assignments">
            <i class="fas fa-folder-open"></i>
            <p>No assignments uploaded yet. Upload your first assignment above!</p>
        </div>
    `;
} else {
    renderAssignments();
}

// File name display
if (assignmentFile && fileName) {
    assignmentFile.addEventListener('change', (e) => {
        if (e.target.files[0]) {
            fileName.textContent = e.target.files[0].name;
        } else {
            fileName.textContent = 'Choose File';
        }
    });
}

// Assignment form submission
if (assignmentForm) {
    assignmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('assignment-title').value;
        const subject = document.getElementById('assignment-subject').value;
        const date = document.getElementById('assignment-date').value;
        const description = document.getElementById('assignment-description').value;
        const file = assignmentFile.files[0];
        
        if (!file) {
            alert('Please select a file to upload');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (event) => {
            const assignment = {
                id: Date.now(),
                title,
                subject,
                date,
                description,
                fileName: file.name,
                fileData: event.target.result,
                fileType: file.type
            };
            
            assignments.push(assignment);
            localStorage.setItem('assignments', JSON.stringify(assignments));
            renderAssignments();
            assignmentForm.reset();
            fileName.textContent = 'Choose File';
            alert('Assignment uploaded successfully!');
        };
        reader.readAsDataURL(file);
    });
}

function renderAssignments() {
    if (assignments.length === 0) {
        assignmentsGrid.innerHTML = `
            <div class="empty-assignments">
                <i class="fas fa-folder-open"></i>
                <p>No assignments uploaded yet. Upload your first assignment above!</p>
            </div>
        `;
        return;
    }
    
    assignmentsGrid.innerHTML = assignments.map(assignment => `
        <div class="assignment-card">
            <button class="edit-assignment-btn" onclick="editAssignment(${assignment.id})" title="Edit Assignment">
                <i class="fas fa-edit"></i>
            </button>
            <div class="assignment-header">
                <div>
                    <h4 class="assignment-title">${assignment.title}</h4>
                    <p class="assignment-subject">${assignment.subject}</p>
                </div>
            </div>
            <p class="assignment-date"><i class="fas fa-calendar"></i> ${new Date(assignment.date).toLocaleDateString()}</p>
            ${assignment.description ? `<p class="assignment-description">${assignment.description}</p>` : ''}
            <div class="assignment-actions">
                <a href="${assignment.fileData}" download="${assignment.fileName}" class="assignment-download">
                    <i class="fas fa-download"></i> Download
                </a>
                <button onclick="deleteAssignment(${assignment.id})" class="assignment-delete">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `).join('');
}

function deleteAssignment(id) {
    if (confirm('Are you sure you want to delete this assignment?')) {
        assignments = assignments.filter(a => a.id !== id);
        localStorage.setItem('assignments', JSON.stringify(assignments));
        renderAssignments();
    }
}

// Edit Assignment Functionality
let currentEditingAssignmentId = null;

function editAssignment(id) {
    const assignment = assignments.find(a => a.id === id);
    if (!assignment) return;
    
    currentEditingAssignmentId = id;
    
    document.getElementById('edit-assignment-title').value = assignment.title;
    document.getElementById('edit-assignment-subject').value = assignment.subject;
    document.getElementById('edit-assignment-date').value = assignment.date;
    document.getElementById('edit-assignment-description').value = assignment.description || '';
    document.getElementById('edit-file-name').textContent = 'Change File (optional)';
    
    openModal('assignment-edit-modal');
}

// Assignment Edit Form Submission
const assignmentEditForm = document.getElementById('assignment-edit-form');
if (assignmentEditForm) {
    assignmentEditForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('edit-assignment-title').value;
        const subject = document.getElementById('edit-assignment-subject').value;
        const date = document.getElementById('edit-assignment-date').value;
        const description = document.getElementById('edit-assignment-description').value;
        const fileInput = document.getElementById('edit-assignment-file');
        const file = fileInput.files[0];
        
        const assignmentIndex = assignments.findIndex(a => a.id === currentEditingAssignmentId);
        if (assignmentIndex === -1) return;
        
        const updatedAssignment = {
            ...assignments[assignmentIndex],
            title,
            subject,
            date,
            description
        };
        
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                updatedAssignment.fileName = file.name;
                updatedAssignment.fileData = event.target.result;
                updatedAssignment.fileType = file.type;
                
                assignments[assignmentIndex] = updatedAssignment;
                localStorage.setItem('assignments', JSON.stringify(assignments));
                renderAssignments();
                closeModal('assignment-edit-modal');
                alert('Assignment updated successfully!');
            };
            reader.readAsDataURL(file);
        } else {
            assignments[assignmentIndex] = updatedAssignment;
            localStorage.setItem('assignments', JSON.stringify(assignments));
            renderAssignments();
            closeModal('assignment-edit-modal');
            alert('Assignment updated successfully!');
        }
    });
}

// File name display for edit form
const editAssignmentFile = document.getElementById('edit-assignment-file');
const editFileName = document.getElementById('edit-file-name');
if (editAssignmentFile && editFileName) {
    editAssignmentFile.addEventListener('change', (e) => {
        if (e.target.files[0]) {
            editFileName.textContent = e.target.files[0].name;
        } else {
            editFileName.textContent = 'Change File (optional)';
        }
    });
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        currentEditingAssignmentId = null;
        currentEditingProjectId = null;
        currentEditingEducationId = null;
    }
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
        currentEditingAssignmentId = null;
        currentEditingProjectId = null;
        currentEditingEducationId = null;
    }
});

// Learning Items Functionality
let learningItems = {
    course: JSON.parse(localStorage.getItem('learningCourses')) || [],
    achievement: JSON.parse(localStorage.getItem('learningAchievements')) || [],
    skill: JSON.parse(localStorage.getItem('learningSkills')) || []
};

function renderLearningItems() {
    // Render courses
    const coursesList = document.getElementById('courses-list');
    if (coursesList) {
        if (learningItems.course.length === 0) {
            coursesList.innerHTML = '<p class="empty-state">No courses added yet. Click to add your learning progress.</p>';
        } else {
            coursesList.innerHTML = learningItems.course.map((item, index) => `
                <div class="learning-item">
                    <div class="learning-item-content">
                        <h4>${item.name}</h4>
                        <p>${item.description || ''}</p>
                    </div>
                    <div class="learning-item-actions">
                        <button onclick="editLearningItem('course', ${index})"><i class="fas fa-edit"></i></button>
                        <button onclick="deleteLearningItem('course', ${index})"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Render achievements
    const achievementsList = document.getElementById('achievements-list');
    if (achievementsList) {
        if (learningItems.achievement.length === 0) {
            achievementsList.innerHTML = '<p class="empty-state">No achievements added yet. Click to add your achievements.</p>';
        } else {
            achievementsList.innerHTML = learningItems.achievement.map((item, index) => `
                <div class="learning-item">
                    <div class="learning-item-content">
                        <h4>${item.name}</h4>
                        <p>${item.description || ''}</p>
                    </div>
                    <div class="learning-item-actions">
                        <button onclick="editLearningItem('achievement', ${index})"><i class="fas fa-edit"></i></button>
                        <button onclick="deleteLearningItem('achievement', ${index})"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Render skills
    const skillsList = document.getElementById('skills-learned-list');
    if (skillsList) {
        if (learningItems.skill.length === 0) {
            skillsList.innerHTML = '<p class="empty-state">No skills added yet. Click to add skills you\'ve learned.</p>';
        } else {
            skillsList.innerHTML = learningItems.skill.map((item, index) => `
                <div class="learning-item">
                    <div class="learning-item-content">
                        <h4>${item.name}</h4>
                        <p>${item.description || ''}</p>
                    </div>
                    <div class="learning-item-actions">
                        <button onclick="editLearningItem('skill', ${index})"><i class="fas fa-edit"></i></button>
                        <button onclick="deleteLearningItem('skill', ${index})"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            `).join('');
        }
    }
}

function addLearningItem(type) {
    const name = prompt(`Enter ${type === 'course' ? 'course' : type === 'achievement' ? 'achievement' : 'skill'} name:`);
    if (!name) return;
    
    const description = prompt(`Enter description (optional):`);
    
    const item = { name, description: description || '' };
    learningItems[type].push(item);
    
    // Save to localStorage
    if (type === 'course') {
        localStorage.setItem('learningCourses', JSON.stringify(learningItems.course));
    } else if (type === 'achievement') {
        localStorage.setItem('learningAchievements', JSON.stringify(learningItems.achievement));
    } else {
        localStorage.setItem('learningSkills', JSON.stringify(learningItems.skill));
    }
    
    renderLearningItems();
}

function editLearningItem(type, index) {
    const item = learningItems[type][index];
    const newName = prompt(`Edit ${type} name:`, item.name);
    if (!newName) return;
    
    const newDescription = prompt(`Edit description:`, item.description || '');
    
    learningItems[type][index] = { name: newName, description: newDescription || '' };
    
    // Save to localStorage
    if (type === 'course') {
        localStorage.setItem('learningCourses', JSON.stringify(learningItems.course));
    } else if (type === 'achievement') {
        localStorage.setItem('learningAchievements', JSON.stringify(learningItems.achievement));
    } else {
        localStorage.setItem('learningSkills', JSON.stringify(learningItems.skill));
    }
    
    renderLearningItems();
}

function deleteLearningItem(type, index) {
    if (confirm('Are you sure you want to delete this item?')) {
        learningItems[type].splice(index, 1);
        
        // Save to localStorage
        if (type === 'course') {
            localStorage.setItem('learningCourses', JSON.stringify(learningItems.course));
        } else if (type === 'achievement') {
            localStorage.setItem('learningAchievements', JSON.stringify(learningItems.achievement));
        } else {
            localStorage.setItem('learningSkills', JSON.stringify(learningItems.skill));
        }
        
        renderLearningItems();
    }
}

// Initialize learning items on page load
renderLearningItems();

// Project Edit Functionality
let currentEditingProjectId = null;
let projects = [
    {
        id: 1,
        title: 'Mini Induction Water Bottle',
        description: 'This mini induction water bottle runs on 12V DC and 4A, useful for traveling. Uses mutual induction technology for efficient heating.',
        tags: ['Electronics', 'Hardware', 'DC Power'],
        github: '#',
        demo: '#'
    },
    {
        id: 2,
        title: 'Ration Distribution System',
        description: 'I\'ve made ration distribution system in which I have used c, c++, python.',
        tags: ['C', 'C++', 'Python'],
        github: '#',
        demo: '#'
    }
];

// Load projects from localStorage if available
const savedProjects = localStorage.getItem('projects');
if (savedProjects) {
    projects = JSON.parse(savedProjects);
    renderProjects();
}

function renderProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid) return;
    
    projectsGrid.innerHTML = projects.map(project => `
        <div class="project-card" data-project-id="${project.id}">
            <button class="edit-project-btn" onclick="editProject(${project.id})" title="Edit Project">
                <i class="fas fa-edit"></i>
            </button>
            <div class="project-image">
                <i class="fas fa-laptop-code"></i>
            </div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.github}" class="project-link"><i class="fab fa-github"></i> Code</a>
                    <a href="${project.demo}" class="project-link"><i class="fas fa-external-link-alt"></i> Demo</a>
                </div>
            </div>
        </div>
    `).join('');
}

function editProject(id) {
    const project = projects.find(p => p.id === id);
    if (!project) return;
    
    currentEditingProjectId = id;
    
    document.getElementById('edit-project-title').value = project.title;
    document.getElementById('edit-project-description').value = project.description;
    document.getElementById('edit-project-tags').value = project.tags.join(', ');
    document.getElementById('edit-project-github').value = project.github || '';
    document.getElementById('edit-project-demo').value = project.demo || '';
    
    document.getElementById('project-modal-title').textContent = 'Edit Project';
    openModal('project-edit-modal');
}

function addNewProject() {
    currentEditingProjectId = null;
    
    document.getElementById('edit-project-title').value = '';
    document.getElementById('edit-project-description').value = '';
    document.getElementById('edit-project-tags').value = '';
    document.getElementById('edit-project-github').value = '';
    document.getElementById('edit-project-demo').value = '';
    
    document.getElementById('project-modal-title').textContent = 'Add New Project';
    openModal('project-edit-modal');
}

// Project Edit Form Submission
const projectEditForm = document.getElementById('project-edit-form');
if (projectEditForm) {
    projectEditForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('edit-project-title').value;
        const description = document.getElementById('edit-project-description').value;
        const tags = document.getElementById('edit-project-tags').value.split(',').map(t => t.trim()).filter(t => t);
        const github = document.getElementById('edit-project-github').value || '#';
        const demo = document.getElementById('edit-project-demo').value || '#';
        
        if (currentEditingProjectId) {
            // Edit existing project
            const projectIndex = projects.findIndex(p => p.id === currentEditingProjectId);
            if (projectIndex !== -1) {
                projects[projectIndex] = {
                    ...projects[projectIndex],
                    title,
                    description,
                    tags,
                    github,
                    demo
                };
            }
        } else {
            // Add new project
            const newId = Math.max(...projects.map(p => p.id), 0) + 1;
            projects.push({
                id: newId,
                title,
                description,
                tags,
                github,
                demo
            });
        }
        
        localStorage.setItem('projects', JSON.stringify(projects));
        renderProjects();
        closeModal('project-edit-modal');
        alert('Project saved successfully!');
    });
}

// Education Edit Functionality
let currentEditingEducationId = null;
let educationItems = [
    {
        id: 1,
        degree: "Bachelor's Degree",
        institution: 'Graphic Era Hill University, Dehradun, Uttarakhand',
        date: '2024-2028',
        description: 'Currently pursuing my degree with focus on Computer Science and related fields. Maintaining excellent academic performance while engaging in various projects and activities.'
    },
    {
        id: 2,
        degree: 'High School',
        institution: 'Army Public School, LBS Marg, Lucknow',
        date: '2020',
        description: 'Completed high school education with strong foundation in mathematics, science, and physics'
    }
];

// Load education from localStorage if available
const savedEducation = localStorage.getItem('education');
if (savedEducation) {
    educationItems = JSON.parse(savedEducation);
    renderEducation();
}

function renderEducation() {
    const educationTimeline = document.getElementById('education-timeline');
    if (!educationTimeline) return;
    
    educationTimeline.innerHTML = educationItems.map(edu => `
        <div class="timeline-item" data-education-id="${edu.id}">
            <button class="edit-education-btn" onclick="editEducation(${edu.id})" title="Edit Education">
                <i class="fas fa-edit"></i>
            </button>
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <h3>${edu.degree}</h3>
                <h4>${edu.institution}</h4>
                <span class="timeline-date">${edu.date}</span>
                <p>${edu.description}</p>
            </div>
        </div>
    `).join('');
}

function editEducation(id) {
    const education = educationItems.find(e => e.id === id);
    if (!education) return;
    
    currentEditingEducationId = id;
    
    document.getElementById('edit-education-degree').value = education.degree;
    document.getElementById('edit-education-institution').value = education.institution;
    document.getElementById('edit-education-date').value = education.date;
    document.getElementById('edit-education-description').value = education.description;
    
    document.getElementById('education-modal-title').textContent = 'Edit Education';
    openModal('education-edit-modal');
}

function addEducationItem() {
    currentEditingEducationId = null;
    
    document.getElementById('edit-education-degree').value = '';
    document.getElementById('edit-education-institution').value = '';
    document.getElementById('edit-education-date').value = '';
    document.getElementById('edit-education-description').value = '';
    
    document.getElementById('education-modal-title').textContent = 'Add Education';
    openModal('education-edit-modal');
}

function deleteEducationItem() {
    if (!currentEditingEducationId) return;
    
    if (confirm('Are you sure you want to delete this education item?')) {
        educationItems = educationItems.filter(e => e.id !== currentEditingEducationId);
        localStorage.setItem('education', JSON.stringify(educationItems));
        renderEducation();
        closeModal('education-edit-modal');
    }
}

// Education Edit Form Submission
const educationEditForm = document.getElementById('education-edit-form');
if (educationEditForm) {
    educationEditForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const degree = document.getElementById('edit-education-degree').value;
        const institution = document.getElementById('edit-education-institution').value;
        const date = document.getElementById('edit-education-date').value;
        const description = document.getElementById('edit-education-description').value;
        
        if (currentEditingEducationId) {
            // Edit existing education
            const eduIndex = educationItems.findIndex(e => e.id === currentEditingEducationId);
            if (eduIndex !== -1) {
                educationItems[eduIndex] = {
                    ...educationItems[eduIndex],
                    degree,
                    institution,
                    date,
                    description
                };
            }
        } else {
            // Add new education
            const newId = Math.max(...educationItems.map(e => e.id), 0) + 1;
            educationItems.push({
                id: newId,
                degree,
                institution,
                date,
                description
            });
        }
        
        localStorage.setItem('education', JSON.stringify(educationItems));
        renderEducation();
        closeModal('education-edit-modal');
        alert('Education saved successfully!');
    });
}

// About Section Edit Functionality
function editAboutSection() {
    document.getElementById('edit-about-text-1').value = document.getElementById('about-text-1').textContent;
    document.getElementById('edit-about-text-2').value = document.getElementById('about-text-2').textContent;
    document.getElementById('edit-stat-projects').value = document.getElementById('stat-projects').textContent;
    document.getElementById('edit-stat-years').value = document.getElementById('stat-years').textContent;
    document.getElementById('edit-stat-tech').value = document.getElementById('stat-tech').textContent;
    
    openModal('about-edit-modal');
}

// About Edit Form Submission
const aboutEditForm = document.getElementById('about-edit-form');
if (aboutEditForm) {
    aboutEditForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const text1 = document.getElementById('edit-about-text-1').value;
        const text2 = document.getElementById('edit-about-text-2').value;
        const statProjects = document.getElementById('edit-stat-projects').value;
        const statYears = document.getElementById('edit-stat-years').value;
        const statTech = document.getElementById('edit-stat-tech').value;
        
        document.getElementById('about-text-1').textContent = text1;
        document.getElementById('about-text-2').textContent = text2;
        document.getElementById('stat-projects').textContent = statProjects;
        document.getElementById('stat-years').textContent = statYears;
        document.getElementById('stat-tech').textContent = statTech;
        
        // Save to localStorage
        localStorage.setItem('aboutSection', JSON.stringify({
            text1, text2, statProjects, statYears, statTech
        }));
        
        closeModal('about-edit-modal');
        alert('About section updated successfully!');
    });
}

// Load about section from localStorage on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedAbout = localStorage.getItem('aboutSection');
    if (savedAbout) {
        const about = JSON.parse(savedAbout);
        document.getElementById('about-text-1').textContent = about.text1;
        document.getElementById('about-text-2').textContent = about.text2;
        document.getElementById('stat-projects').textContent = about.statProjects;
        document.getElementById('stat-years').textContent = about.statYears;
        document.getElementById('stat-tech').textContent = about.statTech;
    }
    
    // Render projects and education on load
    renderProjects();
    renderEducation();
});
