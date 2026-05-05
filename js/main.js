document.addEventListener("DOMContentLoaded", function () {
    let theme = localStorage.getItem("site-theme");
    if (theme) {
        document.documentElement.setAttribute("data-theme", theme);
        updateIcon(theme);
    }
    let btn = document.getElementById("themeSwitchBtn");
    if (btn) {
        btn.addEventListener("click", function () {
            let cur = document.documentElement.getAttribute("data-theme");
            let next = (cur === "dark") ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            localStorage.setItem("site-theme", next);
            updateIcon(next);
        });
    }
    let user = sessionStorage.getItem("loggedInUser");
    let welcome = document.getElementById("userWelcome");
    if (user && welcome) {
        welcome.innerHTML = '<i class="fas fa-user-check"></i> مرحباً، ' + user.split('@')[0];
    }
});

function updateIcon(t) {
    let b = document.getElementById("themeSwitchBtn");
    if (!b) return;
    let i = b.querySelector("i");
    if (!i) return;
    if (t === "dark") {
        i.className = "fas fa-sun";
        b.title = "الوضع الفاتح";
    } else {
        i.className = "fas fa-moon";
        b.title = "الوضع الداكن";
    }
}

function filterMenu() {
    let val = document.getElementById('menuSearch').value.toLowerCase();
    let cards = document.querySelectorAll('.food-card');
    let sections = document.querySelectorAll('.food-section');

    for (let i = 0; i < cards.length; i++) {
        let card = cards[i];
        let title = card.querySelector('.food-card-title').innerText.toLowerCase();
        let desc = card.querySelector('.food-card-desc').innerText.toLowerCase();
        if (title.indexOf(val) > -1 || desc.indexOf(val) > -1) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    }

    for (let j = 0; j < sections.length; j++) {
        let sec = sections[j];
        let visible = false;
        let sCards = sec.querySelectorAll('.food-card');
        for (let k = 0; k < sCards.length; k++) {
            if (sCards[k].style.display !== "none") visible = true;
        }
        sec.style.display = visible ? "" : "none";
    }
}

function scrollToSection(id) {
    let el = document.getElementById(id);
    if (el) {
        let top = el.getBoundingClientRect().top + window.pageYOffset - 130;
        window.scrollTo({ top: top, behavior: "smooth" });
        let btns = document.querySelectorAll('.shortcut-btn');
        for (let i = 0; i < btns.length; i++) btns[i].classList.remove('active');
        event.currentTarget.classList.add('active');
    }
}

function clearErrors() {
    let errs = document.querySelectorAll('.error-msg');
    for (let i = 0; i < errs.length; i++) {
        errs[i].style.display = 'none';
        errs[i].innerText = '';
    }
}

function showError(id, msg) {
    let e = document.getElementById(id + '-error');
    if (e) {
        e.innerText = '⚠ ' + msg;
        e.style.display = 'block';
    }
}

function validateForm(e, fId) {
    e.preventDefault();
    clearErrors();
    let f = document.getElementById(fId);
    let ok = true;

    if (fId === 'reservationForm') {
        let n = document.getElementById('resName').value.trim();
        let d = document.getElementById('resDate').value.trim();
        let p = document.getElementById('resPeople').value.trim();
        if (n.length < 3) {
            showError('resName', 'الاسم يجب أن يكون 3 أحرف على الأقل.');
            ok = false;
        }
        if (d === '') {
            showError('resDate', 'يرجى اختيار تاريخ الحجز.');
            ok = false;
        }
        if (p === '' || isNaN(p) || parseInt(p) < 1 || parseInt(p) > 20) {
            showError('resPeople', 'يرجى إدخال عدد أشخاص صحيح (1 إلى 20).');
            ok = false;
        }
        if (ok) {
            alert('حجزك اتأكد يا ' + n + '، تشرفنا في أي وقت.');
            f.reset();
        }
    } else if (fId === 'loginForm') {
        let em = document.getElementById('loginEmail').value.trim();
        let ps = document.getElementById('loginPass').value;
        if (em === '' || em.indexOf('@') === -1) {
            showError('loginEmail', 'يرجى إدخال بريد إلكتروني صحيح.');
            ok = false;
        }
        if (ps.length < 6) {
            showError('loginPass', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.');
            ok = false;
        }
        if (ok) {
            sessionStorage.setItem('loggedInUser', em);
            alert('تم تسجيل الدخول بنجاح.');
            window.location.href = 'index.html';
        }
    } else if (fId === 'contactForm') {
        let nm = document.getElementById('contName').value.trim();
        let ph = document.getElementById('contPhone').value.trim();
        let ms = document.getElementById('contMsg').value.trim();
        if (nm.length < 3 || ph.length < 8 || ms.length < 10) {
            alert('يرجى التأكد من ملء جميع الحقول بشكل صحيح.');
            ok = false;
        }
        if (ok) {
            alert('شكراً لرسالتك، هنرد عليك في أقرب وقت.');
            f.reset();
        }
    } else if (fId === 'registerForm') {
        let rn = document.getElementById('regName').value.trim();
        let re = document.getElementById('regEmail').value.trim();
        let rp = document.getElementById('regPass').value;
        let rc = document.getElementById('regPassConfirm').value;
        if (rn.length < 3 || re.indexOf('@') === -1 || rp.length < 6 || rp !== rc) {
            alert('يرجى التأكد من صحة البيانات وتطابق كلمة المرور.');
            ok = false;
        }
        if (ok) {
            sessionStorage.setItem('loggedInUser', re);
            alert('تم إنشاء الحساب بنجاح.');
            window.location.href = 'index.html';
        }
    }
}

function switchTab(b) {
    let ts = document.querySelectorAll('.search-tab');
    for (let i = 0; i < ts.length; i++) ts[i].classList.remove('active');
    b.classList.add('active');
}
