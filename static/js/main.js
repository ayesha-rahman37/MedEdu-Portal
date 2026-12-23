/* Phase navigation: mouse hover, keyboard and touch use the same controls. */
(() => {
    const course = document.querySelector('.course-select');
    if (!course) return;
    const trigger = course.querySelector('.course-trigger');
    const phases = Array.from(course.querySelectorAll('.phase'));
    const setPhase = (phase, open) => {
        phase.classList.toggle('phase-open', open);
        phase.querySelector('.phase-trigger').setAttribute('aria-expanded', String(open));
    };
    const showPhase = phase => phases.forEach(p => setPhase(p, p === phase));
    const setCourse = open => {
        course.classList.toggle('course-open', open);
        trigger.setAttribute('aria-expanded', String(open));
        if (!open) showPhase(null);
    };
    course.classList.add('enhanced');
    course.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setCourse(true); });
    course.addEventListener('pointerleave', e => {
        if (e.pointerType === 'mouse' && !course.contains(document.activeElement)) setCourse(false);
    });
    trigger.addEventListener('click', () => setCourse(true));
    trigger.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') {
            e.preventDefault(); setCourse(true); phases[0].querySelector('.phase-trigger').focus();
        }
    });
    phases.forEach(phase => {
        const button = phase.querySelector('.phase-trigger');
        phase.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') showPhase(phase); });
        phase.addEventListener('pointerleave', e => {
            if (e.pointerType === 'mouse' && !phase.contains(document.activeElement)) setPhase(phase, false);
        });
        button.addEventListener('click', () => { setCourse(true); showPhase(phase); });
        button.addEventListener('keydown', e => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault(); showPhase(phase); phase.querySelector('.submenu a').focus();
            }
        });
    });
    course.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        e.preventDefault();
        const phase = e.target.closest('.phase.phase-open');
        if (phase) { setPhase(phase, false); phase.querySelector('.phase-trigger').focus(); }
        else { setCourse(false); trigger.focus(); }
    });
    course.addEventListener('focusout', e => { if (!course.contains(e.relatedTarget) && !course.matches(':hover')) setCourse(false); });
    document.addEventListener('click', e => { if (!course.contains(e.target)) setCourse(false); });
})();

/* ================= DROPDOWN ================= */

function toggleSelect(event, id) {
    event.stopPropagation();

    const dropdown = document.getElementById(id);

    // Close other dropdowns
    document.querySelectorAll(".select-options").forEach(el => {
        if (el.id !== id) {
            el.classList.remove("show");
        }
    });

    // Toggle current dropdown
    dropdown.classList.toggle("show");
}


// /* ================= SUBMENU ================= */

// function toggleSubmenu(id) {
//     let menu = document.getElementById(id);

//     if (menu.style.display === "block") {
//         menu.style.display = "none";
//     } else {
//         menu.style.display = "block";
//     }
// }


/* ================= SELECT OPTION ================= */

function selectOption(event, type, text) {
    event.stopPropagation();

    loadContent(type);

    // Close dropdown after click
    document.querySelectorAll(".select-options").forEach(el => {
        el.classList.remove("show");
    });
}


/* ================= OUTSIDE CLICK CLOSE ================= */

document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-select")) {
        document.querySelectorAll(".select-options").forEach(el => {
            el.classList.remove("show");
        });
    }
});


/* ================= LOAD CONTENT ================= */

function loadContent(type) {

    let c = document.getElementById("content-area");
    if (!c) return;

    // ===== STUDENT (EXAM) =====
    if (type === "exam_item") {
        c.innerHTML = "<h3>Exam - Item</h3>";
    }
    else if (type === "exam_card") {
        c.innerHTML = "<h3>Exam - Card</h3>";
    }
    else if (type === "exam_term") {
        c.innerHTML = "<h3>Exam - Term</h3>";
    }

    // ===== STUDENT (RESULT) =====
    else if (type === "result_item") {
        c.innerHTML = "<h3>Item Result</h3>";
    }
    else if (type === "result_card") {
        c.innerHTML = "<h3>Card Result</h3>";
    }
    else if (type === "result_term") {
        c.innerHTML = "<h3>Term Result</h3>";
    }

    // ===== INTERN =====
    else if (type === "duty_department") {
        c.innerHTML = "<h3>Department Duty</h3>";
    }
    else if (type === "duty_ward") {
        c.innerHTML = "<h3>Ward Duty</h3>";
    }
    else if (type === "duty_ot") {
        c.innerHTML = "<h3>OT Duty</h3>";
    }

    // ===== WARD =====
    else if (type === "attendance_ward") {
        c.innerHTML = "<h3>Ward Attendance</h3>";
    }
    else if (type === "attendance_ot") {
        c.innerHTML = "<h3>OT Attendance</h3>";
    }

    // ===== DEFAULT =====
    else {
        c.innerHTML = `<h3>${type}</h3>`;
    }
}

const ctx = document.getElementById('progressChart');

if (ctx) {

    new Chart(ctx, {

        type: 'line',

        data: {

            labels: chartLabels,

            datasets: [{

                label: 'Marks Progress',

                data: chartMarks,

                borderColor: '#d4b4b4',

                backgroundColor: 'rgba(212,180,180,0.2)',

                tension: 0.4,

                fill: true

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {
                    display: true
                }

            },

            scales: {

                y: {
                    beginAtZero: true
                }

            }

        }

    });

}