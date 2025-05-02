const ui = document.querySelector('.ui'); 
const code = document.querySelector('.code');
const course = document.querySelector('.course');

const uiHeader = document.querySelector('.ui-header');
const codingHeader = document.querySelector('.projects-coding h3');
const coursesHeader = document.querySelector('.projects-courses h3');

const projectUI = document.querySelector('.projects-ui');
const projectCoding = document.querySelector('.projects-coding');
const projectCourses = document.querySelector('.projects-courses');

// Helper function to reset all sections
function resetProjects() {
    ui.style.display = 'none';
    code.style.display = 'none';
    course.style.display = 'none';

    projectUI.style.width = '80px';
    projectCoding.style.width = '80px';
    projectCourses.style.width = '80px';

    uiHeader.classList.add('vertical');
    codingHeader.classList.add('vertical');
    coursesHeader.classList.add('vertical');
}

// Expand UI
uiHeader.addEventListener('click', () => {
    const isOpen = ui.style.display === 'inline-flex';
    resetProjects();
    if (!isOpen) {
        ui.style.display = 'inline-flex';
        projectUI.style.width = '100%';
        uiHeader.classList.remove('vertical');
    }
});

// Expand Coding
codingHeader.addEventListener('click', () => {
    const isOpen = code.style.display === 'flex';
    resetProjects();
    if (!isOpen) {
        code.style.display = 'flex';
        projectCoding.style.width = '100%';
        codingHeader.classList.remove('vertical');
    }
});

// Expand Courses
coursesHeader.addEventListener('click', () => {
    const isOpen = course.style.display === 'flex';
    resetProjects();
    if (!isOpen) {
        course.style.display = 'flex';
        projectCourses.style.width = '100%';
        coursesHeader.classList.remove('vertical');
    }
});
