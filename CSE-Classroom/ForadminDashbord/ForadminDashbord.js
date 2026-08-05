
const Dashboard = {
   
    elements: {},

    currentCalendarDate: new Date(),

   
    init() {
        this.cacheElements();
        this.bindEvents();
        this.loadProfile();
        this.renderCalendar();
        this.updateDateDisplay();
        this.animateEntrance();
        this.showWelcomeToast();
    },

   
    cacheElements() {
        this.elements = {
            menu: document.getElementById("menu"),
            nav2: document.getElementById("nav2"),
            calendarIcon: document.getElementById("cal"),
            calendarBox: document.getElementById("calendar-box"),
            profile: document.getElementById("profile"),
            upload: document.getElementById("upload"),
            profileDropdown: document.getElementById("profileDropdown"),
            searchInput: document.getElementById("searchInput"),
            currentDate: document.getElementById("currentDate"),
            prevMonth: document.getElementById("prevMonth"),
            nextMonth: document.getElementById("nextMonth"),
            calendarMonth: document.getElementById("calendarMonth"),
            calendarGrid: document.getElementById("calendarGrid"),
            addNewCard: document.getElementById("addNewCard"),
            toastContainer: document.getElementById("toastContainer")
        };
    },

  
    bindEvents() {
        
        this.elements.menu.addEventListener("click", () => this.toggleSidebar());

      
        this.elements.calendarIcon.addEventListener("click", (e) => {
            e.stopPropagation();
            this.toggleCalendar();
        });

       
        this.elements.prevMonth.addEventListener("click", (e) => {
            e.stopPropagation();
            this.changeMonth(-1);
        });
        this.elements.nextMonth.addEventListener("click", (e) => {
            e.stopPropagation();
            this.changeMonth(1);
        });

        
        document.addEventListener("click", (e) => {
            if (!this.elements.calendarBox.contains(e.target) && 
                e.target !== this.elements.calendarIcon) {
                this.elements.calendarBox.style.display = "none";
            }
        });

        /
        this.elements.profile.addEventListener("click", (e) => {
            e.stopPropagation();
            this.toggleProfileDropdown();
        });

        document.addEventListener("click", (e) => {
            if (!this.elements.profileDropdown.contains(e.target)) {
                this.elements.profileDropdown.classList.remove("show");
            }
        });

        this.elements.profile.addEventListener("click", (e) => {
            if (e.target === this.elements.profile) {
                this.elements.upload.click();
            }
        });

        this.elements.upload.addEventListener("change", (e) => this.handleProfileUpload(e));

        this.elements.searchInput.addEventListener("input", (e) => this.handleSearch(e.target.value));

        
        this.elements.addNewCard.addEventListener("click", () => {
            this.showToast("Coming soon: Add new resource feature!", "warning");
        });

       
        document.addEventListener("keydown", (e) => this.handleKeyboard(e));

        
        document.querySelectorAll(".feature-card").forEach(card => {
            card.addEventListener("click", function() {
                this.style.transform = "scale(0.97)";
                setTimeout(() => {
                    this.style.transform = "";
                }, 150);
            });
        });
    },

   
    toggleSidebar() {
        const isCollapsed = this.elements.nav2.classList.toggle("collapsed");

        if (window.innerWidth <= 768) {
            this.elements.nav2.classList.remove("collapsed");
            this.elements.nav2.classList.toggle("show");
        }

        this.showToast(isCollapsed ? "Sidebar hidden" : "Sidebar shown", "success");
    },

  
    toggleCalendar() {
        const isVisible = this.elements.calendarBox.style.display === "block";
        this.elements.calendarBox.style.display = isVisible ? "none" : "block";
    },

    changeMonth(delta) {
        this.currentCalendarDate.setMonth(this.currentCalendarDate.getMonth() + delta);
        this.renderCalendar();
    },

    renderCalendar() {
        const year = this.currentCalendarDate.getFullYear();
        const month = this.currentCalendarDate.getMonth();

        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"];
        this.elements.calendarMonth.textContent = `${monthNames[month]} ${year}`;

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysInPrevMonth = new Date(year, month, 0).getDate();
        const today = new Date();

        let html = '';

       
        const dayLabels = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
        dayLabels.forEach(label => {
            html += `<div class="day-label">${label}</div>`;
        });

       
        for (let i = firstDay - 1; i >= 0; i--) {
            html += `<div class="day other-month">${daysInPrevMonth - i}</div>`;
        }

     
        for (let day = 1; day <= daysInMonth; day++) {
            const isToday = day === today.getDate() && 
                           month === today.getMonth() && 
                           year === today.getFullYear();
            html += `<div class="day ${isToday ? 'today' : ''}">${day}</div>`;
        }

        /
        const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;
        const remainingCells = totalCells - (firstDay + daysInMonth);
        for (let day = 1; day <= remainingCells; day++) {
            html += `<div class="day other-month">${day}</div>`;
        }

        this.elements.calendarGrid.innerHTML = html;
    },

    toggleProfileDropdown() {
        this.elements.profileDropdown.classList.toggle("show");
    },

    loadProfile() {
        const savedProfile = localStorage.getItem("adminProfile");
        if (savedProfile) {
            this.elements.profile.src = savedProfile;
            
            const dropdownImg = this.elements.profileDropdown.querySelector('.dropdown-header img');
            if (dropdownImg) dropdownImg.src = savedProfile;
        }
    },

    handleProfileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            this.showToast("Please select an image file", "error");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            this.showToast("Image must be under 2MB", "error");
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            this.elements.profile.src = e.target.result;
            const dropdownImg = this.elements.profileDropdown.querySelector('.dropdown-header img');
            if (dropdownImg) dropdownImg.src = e.target.result;
            localStorage.setItem("adminProfile", e.target.result);
            this.showToast("Profile picture updated!", "success");
        };
        reader.readAsDataURL(file);
    },

    
    handleSearch(query) {
        const cards = document.querySelectorAll('.feature-card');
        const lowerQuery = query.toLowerCase().trim();

        cards.forEach(card => {
            const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const desc = card.querySelector('p')?.textContent.toLowerCase() || '';

            if (title.includes(lowerQuery) || desc.includes(lowerQuery)) {
                card.style.display = 'block';
                card.style.opacity = '1';
            } else {
                if (lowerQuery === '') {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                } else {
                    card.style.opacity = '0.3';
                }
            }
        });
    },

    updateDateDisplay() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        this.elements.currentDate.textContent = now.toLocaleDateString('en-US', options);
    },

    
    animateEntrance() {
        const elements = document.querySelectorAll('.stat-card, .feature-card, .activity-item');
        elements.forEach((el, i) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            setTimeout(() => {
                el.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, i * 80);
        });
    },


    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️'
        };

        toast.innerHTML = `${icons[type] || 'ℹ️'} ${message}`;
        this.elements.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    showWelcomeToast() {
        const hour = new Date().getHours();
        let greeting = "Good morning";
        if (hour >= 12) greeting = "Good afternoon";
        if (hour >= 17) greeting = "Good evening";

        setTimeout(() => {
            this.showToast(`${greeting}, Admin! Welcome to SCE Classroom.`, "success");
        }, 800);
    },

  
    handleKeyboard(e) {
        
        if (e.key === "Escape") {
            this.elements.calendarBox.style.display = "none";
            this.elements.profileDropdown.classList.remove("show");
        }

       
        if ((e.ctrlKey || e.metaKey) && e.key === "k") {
            e.preventDefault();
            this.elements.searchInput.focus();
        }

        
        if ((e.ctrlKey || e.metaKey) && e.key === "b") {
            e.preventDefault();
            this.toggleSidebar();
        }
    }
};


function checkAuth() {
    const session = localStorage.getItem('sce_session');
    if (!session) {
       
        return;
    }

    try {
        const data = JSON.parse(session);
        if (data.role !== 'admin') {
            
        }
    } catch (e) {
        console.error('Invalid session');
    }
}

document.addEventListener("DOMContentLoaded", () => {
    checkAuth();
    Dashboard.init();
});