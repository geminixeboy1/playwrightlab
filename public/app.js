const courseLessons = window.PLAYWRIGHT_COURSE || [];
let activeLessonIndex = 0;

const loginDialog = document.querySelector('#loginDialog');
const loginForm = document.querySelector('#loginForm');
const loginStatus = document.querySelector('#loginStatus');
const appSidebar = document.querySelector('#appSidebar');
const sidebarToggle = document.querySelector('#sidebarToggle');
const sidebarResizer = document.querySelector('#sidebarResizer');
const courseRailResizer = document.querySelector('#courseRailResizer');
const methodInfoButton = document.querySelector('#methodInfoButton');
const methodInfoPanel = document.querySelector('#methodInfoPanel');
const expectedResultButton = document.querySelector('#expectedResultButton');
const expectedResultPanel = document.querySelector('#expectedResultPanel');
const toggleCode = document.querySelector('#toggleCode');
const codePanel = document.querySelector('#codePanel');
const methodSearch = document.querySelector('#methodSearch');

async function jsonFetch(url, options) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options && options.headers) },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Request failed');
  return data;
}

customElements.define('lab-badge', class extends HTMLElement {
  connectedCallback() {
    const root = this.attachShadow({ mode: 'open' });
    const label = this.getAttribute('label') || 'Shadow badge';
    root.innerHTML = `<button type="button" aria-label="${label}">${label}</button>`;
  }
});

function lessonUrl(lesson) {
  return `#course/${lesson.id}`;
}

function setCourseHash(index) {
  const lesson = courseLessons[index];
  if (lesson) window.location.hash = `course/${lesson.id}`;
}

function findLessonIndex() {
  const match = window.location.hash.match(/^#course\/(.+)$/);
  if (!match) return 0;
  const index = courseLessons.findIndex((lesson) => lesson.id === match[1]);
  return index >= 0 ? index : 0;
}

function renderCourseNav() {
  const nav = document.querySelector('#courseNav');
  const filter = methodSearch.value.trim().toLowerCase();
  const groups = [];
  courseLessons.forEach((lesson, index) => {
    const haystack = `${lesson.group} ${lesson.method} ${lesson.title}`.toLowerCase();
    if (filter && !haystack.includes(filter)) return;
    let group = groups.find((item) => item.name === lesson.group);
    if (!group) {
      group = { name: lesson.group, lessons: [] };
      groups.push(group);
    }
    group.lessons.push({ lesson, index });
  });
  nav.innerHTML = groups.length ? groups.map((group) => `
    <details class="course-group" open>
      <summary>${group.name}</summary>
      <div class="course-group-items">
        ${group.lessons.map(({ lesson, index }) => `
          <a href="${lessonUrl(lesson)}" class="${index === activeLessonIndex ? 'active' : ''}">
            <span>${String(index + 1).padStart(2, '0')}</span>
            <strong>${lesson.method}</strong>
          </a>
        `).join('')}
      </div>
    </details>
  `).join('') : '<p class="empty-search">No methods found</p>';
}

function renderLesson() {
  if (!courseLessons.length) return;
  activeLessonIndex = findLessonIndex();
  const lesson = courseLessons[activeLessonIndex];
  document.title = `${lesson.title} | Playwright Feature Course`;
  document.querySelector('#lessonLevel').textContent = lesson.level;
  document.querySelector('#lessonMethod').textContent = lesson.method;
  document.querySelector('#lessonTitle').textContent = lesson.title;
  document.querySelector('#lessonCounter').textContent = `${activeLessonIndex + 1} / ${courseLessons.length}`;
  document.querySelector('#lessonGoal').textContent = lesson.goal;
  document.querySelector('#lessonSteps').innerHTML = lesson.steps.map((step) => `<li>${step}</li>`).join('');
  document.querySelector('#lessonTarget').innerHTML = lesson.target;
  document.querySelector('#lessonCode').textContent = lesson.code;
  document.querySelector('#lessonInfo').textContent = lesson.info || `${lesson.method} is practiced on this page with a focused target and a matching assertion or action.`;
  document.querySelector('#lessonExpectedResult').textContent = lesson.expectedResult || `The ${lesson.method} practice should complete successfully and the matching assertion should pass.`;
  methodInfoPanel.hidden = true;
  methodInfoButton.setAttribute('aria-expanded', 'false');
  expectedResultPanel.hidden = true;
  expectedResultButton.setAttribute('aria-expanded', 'false');
  codePanel.hidden = true;
  toggleCode.textContent = 'Show code';
  toggleCode.setAttribute('aria-expanded', 'false');
  document.querySelector('#previousLesson').disabled = activeLessonIndex === 0;
  document.querySelector('#nextLesson').textContent = activeLessonIndex === courseLessons.length - 1 ? 'Finish' : 'Next';
  document.querySelector('#courseProgress').textContent = `${courseLessons.length} lessons`;
  renderCourseNav();
}

document.querySelector('#previousLesson').addEventListener('click', () => {
  setCourseHash(Math.max(0, activeLessonIndex - 1));
});

document.querySelector('#nextLesson').addEventListener('click', () => {
  setCourseHash(Math.min(courseLessons.length - 1, activeLessonIndex + 1));
});

document.querySelector('#lessonTarget').addEventListener('click', async (event) => {
  const action = event.target.dataset.action;
  if (action === 'create-workspace') {
    document.querySelector('#courseRoleStatus').textContent = 'Workspace created';
  }
  if (action === 'toggle-hidden') {
    document.querySelector('#hiddenTarget').hidden = !document.querySelector('#hiddenTarget').hidden;
  }
  if (action === 'disable-target') {
    document.querySelector('#disabledTarget').disabled = true;
  }
  if (action === 'enable-target') {
    document.querySelector('#enabledTarget').disabled = false;
  }
  if (action === 'empty-target') {
    document.querySelector('#emptyTarget').textContent = '';
  }
  if (action === 'attach-target') {
    document.querySelector('#attachmentHost').innerHTML = '<span data-testid="attached-target">Attached target</span>';
  }
  if (action === 'delayed-valid') {
    document.querySelector('#courseDelayedStatus').textContent = 'Validating...';
    setTimeout(() => { document.querySelector('#courseDelayedStatus').textContent = 'Validation complete'; }, 600);
  }
  if (action === 'reveal-panel') {
    setTimeout(() => { document.querySelector('#courseHiddenPanel').hidden = false; }, 500);
  }
  if (action === 'course-alert') {
    alert('Course dialog target');
  }
  if (action === 'load-course-api') {
    try {
      const data = await jsonFetch('/api/labs');
      document.querySelector('#courseApiResult').textContent = `${data.labs.length} labs loaded`;
    } catch (error) {
      document.querySelector('#courseApiResult').textContent = 'API request failed';
    }
  }
  if (action === 'read-location') {
    navigator.geolocation.getCurrentPosition(
      (position) => { document.querySelector('#courseLocationStatus').textContent = `${position.coords.latitude.toFixed(2)}, ${position.coords.longitude.toFixed(2)}`; },
      () => { document.querySelector('#courseLocationStatus').textContent = 'Location unavailable'; }
    );
  }
  if (action === 'course-console') {
    console.info('Course console event');
  }
  if (action === 'course-page-error') {
    setTimeout(() => { throw new Error('Course page error'); }, 0);
  }
  if (action === 'open-login') {
    loginDialog.showModal();
  }
  if (event.target.id === 'mousePad') {
    document.querySelector('#mouseStatus').textContent = `Mouse click at ${Math.round(event.offsetX)}, ${Math.round(event.offsetY)}`;
  }
});

document.querySelector('#lessonTarget').addEventListener('submit', (event) => {
  if (event.target.dataset.action === 'settings-form') {
    event.preventDefault();
    document.querySelector('#courseFormStatus').textContent = 'Settings saved';
  }
});

document.querySelector('#lessonTarget').addEventListener('mouseenter', (event) => {
  if (event.target.dataset.action === 'hover-details') {
    document.querySelector('#courseActionStatus').textContent = 'Hover received';
  }
}, true);

document.querySelector('#lessonTarget').addEventListener('keydown', (event) => {
  if (event.target.getAttribute('aria-label') === 'Command input') {
    document.querySelector('#courseActionStatus').textContent = `Key pressed: ${event.key}`;
  }
  if (event.target.id === 'keyboardInput') {
    document.querySelector('#keyboardStatus').textContent = `Keyboard event: ${event.key}`;
  }
});

document.querySelector('#lessonTarget').addEventListener('mousedown', (event) => {
  if (event.target.id === 'mousePad') {
    document.querySelector('#mouseStatus').textContent = 'Mouse down';
  }
});

document.querySelector('#lessonTarget').addEventListener('mouseup', (event) => {
  if (event.target.id === 'mousePad') {
    document.querySelector('#mouseStatus').textContent = 'Mouse up';
  }
});

document.querySelector('#lessonTarget').addEventListener('mousemove', (event) => {
  if (event.target.id === 'mousePad' && event.buttons === 1) {
    document.querySelector('#mouseStatus').textContent = `Mouse drag ${Math.round(event.offsetX)}, ${Math.round(event.offsetY)}`;
  }
});

document.querySelector('#lessonTarget').addEventListener('dblclick', (event) => {
  if (event.target.id === 'mousePad') {
    document.querySelector('#mouseStatus').textContent = 'Mouse double click';
  }
});

document.querySelector('#lessonTarget').addEventListener('wheel', (event) => {
  if (event.target.id === 'mousePad') {
    event.preventDefault();
    document.querySelector('#mouseStatus').textContent = `Mouse wheel ${Math.sign(event.deltaY)}`;
  }
}, { passive: false });

document.querySelector('#lessonTarget').addEventListener('touchstart', (event) => {
  if (event.target.id === 'touchPad') {
    document.querySelector('#touchStatus').textContent = 'Touch tap received';
  }
});

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = new FormData(loginForm);
  try {
    const result = await jsonFetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email: form.get('email'), password: form.get('password') })
    });
    localStorage.setItem('lab_user', result.user.email);
    loginStatus.textContent = 'Signed in';
    setTimeout(() => loginDialog.close(), 350);
  } catch (error) {
    loginStatus.textContent = error.message;
  }
});

window.addEventListener('hashchange', renderLesson);
methodSearch.addEventListener('input', renderCourseNav);

function setSidebarCollapsed(collapsed) {
  document.body.classList.toggle('sidebar-collapsed', collapsed);
  appSidebar.classList.toggle('collapsed', collapsed);
  sidebarToggle.setAttribute('aria-expanded', String(!collapsed));
  sidebarToggle.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
  sidebarToggle.textContent = collapsed ? '›' : '‹';
  localStorage.setItem('sidebar_collapsed', collapsed ? 'true' : 'false');
}

sidebarToggle.addEventListener('click', () => {
  setSidebarCollapsed(!document.body.classList.contains('sidebar-collapsed'));
});

methodInfoButton.addEventListener('click', () => {
  const expanded = methodInfoButton.getAttribute('aria-expanded') === 'true';
  methodInfoPanel.hidden = expanded;
  methodInfoButton.setAttribute('aria-expanded', String(!expanded));
});

expectedResultButton.addEventListener('click', () => {
  const expanded = expectedResultButton.getAttribute('aria-expanded') === 'true';
  expectedResultPanel.hidden = expanded;
  expectedResultButton.setAttribute('aria-expanded', String(!expanded));
});

toggleCode.addEventListener('click', () => {
  const expanded = toggleCode.getAttribute('aria-expanded') === 'true';
  codePanel.hidden = expanded;
  toggleCode.textContent = expanded ? 'Show code' : 'Hide code';
  toggleCode.setAttribute('aria-expanded', String(!expanded));
});

sidebarResizer.addEventListener('pointerdown', (event) => {
  if (document.body.classList.contains('sidebar-collapsed')) return;
  event.preventDefault();
  sidebarResizer.setPointerCapture(event.pointerId);
  document.body.classList.add('sidebar-resizing');
});

sidebarResizer.addEventListener('pointermove', (event) => {
  if (!document.body.classList.contains('sidebar-resizing')) return;
  const width = Math.min(420, Math.max(220, event.clientX));
  document.body.style.setProperty('--sidebar-width', `${width}px`);
  localStorage.setItem('sidebar_width', String(width));
});

function stopSidebarResize(event) {
  if (event.pointerId && sidebarResizer.hasPointerCapture(event.pointerId)) {
    sidebarResizer.releasePointerCapture(event.pointerId);
  }
  document.body.classList.remove('sidebar-resizing');
}

sidebarResizer.addEventListener('pointerup', stopSidebarResize);
sidebarResizer.addEventListener('pointercancel', stopSidebarResize);

courseRailResizer.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  courseRailResizer.setPointerCapture(event.pointerId);
  document.body.classList.add('course-rail-resizing');
});

courseRailResizer.addEventListener('pointermove', (event) => {
  if (!document.body.classList.contains('course-rail-resizing')) return;
  const railLeft = document.querySelector('#course').getBoundingClientRect().left;
  const width = Math.min(560, Math.max(240, event.clientX - railLeft));
  document.body.style.setProperty('--course-rail-width', `${width}px`);
  localStorage.setItem('course_rail_width', String(width));
});

function stopCourseRailResize(event) {
  if (event.pointerId && courseRailResizer.hasPointerCapture(event.pointerId)) {
    courseRailResizer.releasePointerCapture(event.pointerId);
  }
  document.body.classList.remove('course-rail-resizing');
}

courseRailResizer.addEventListener('pointerup', stopCourseRailResize);
courseRailResizer.addEventListener('pointercancel', stopCourseRailResize);

const savedSidebarWidth = Number(localStorage.getItem('sidebar_width'));
if (savedSidebarWidth >= 220 && savedSidebarWidth <= 420) {
  document.body.style.setProperty('--sidebar-width', `${savedSidebarWidth}px`);
}
const savedCourseRailWidth = Number(localStorage.getItem('course_rail_width'));
if (savedCourseRailWidth >= 240 && savedCourseRailWidth <= 560) {
  document.body.style.setProperty('--course-rail-width', `${savedCourseRailWidth}px`);
}
setSidebarCollapsed(localStorage.getItem('sidebar_collapsed') === 'true');

if (!window.location.hash.startsWith('#course/')) {
  window.location.hash = 'course/npx-playwright-test';
} else {
  renderLesson();
}
