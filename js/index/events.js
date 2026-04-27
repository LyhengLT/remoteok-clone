export function initEvents() {

    // Logo dropdown 
    const logoBtn = document.getElementById('login-logo-btn');
    const logoDropdown = document.getElementById('logo-dropdown');

    logoBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        logoDropdown.classList.toggle('open');
    });

    document.addEventListener('click', function(e) {
        if (!logoDropdown.contains(e.target)) {
            logoDropdown.classList.remove('open');
        }
    });

    // Hide announcement 
    const hideBtn = document.getElementById("hide");
    if (hideBtn) {
        hideBtn.addEventListener("click", function() {
            document.querySelector(".announcement").style.display = "none";
        });
    }

    // Search dropdown 
    const searchInput = document.getElementById("search-input");
    const searchDropdown = document.getElementById("search-dropdown");

    searchInput.addEventListener("focus", function() {
        this.placeholder = "Type...";
        searchDropdown.style.display = "block";
    });

    document.addEventListener("click", function(e) {
        if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
            searchDropdown.style.display = "none";
            searchInput.placeholder = "🔍 Search";
        }
    });

    searchInput.addEventListener("input", function() {
        const typed = this.value.toLowerCase();
        document.querySelectorAll("#search-dropdown .lh-filter-option").forEach(function(option) {
            option.style.display = option.textContent.toLowerCase().includes(typed) ? "block" : "none";
        });
    });

    searchDropdown.addEventListener("click", function(e) {
        if (e.target.classList.contains("lh-filter-option")) {
            searchInput.value = e.target.textContent;
            searchDropdown.style.display = "none";
        }
    });

    //  Location dropdown 
    const locationInput = document.getElementById("location-input");
    const locationDropdown = document.getElementById("location-dropdown");

    locationInput.addEventListener("focus", function() {
        this.placeholder = "Type...";
        locationDropdown.style.display = "block";
    });

    document.addEventListener("click", function(e) {
        if (!locationInput.contains(e.target) && !locationDropdown.contains(e.target)) {
            locationDropdown.style.display = "none";
            locationInput.placeholder = "🌍 Location";
        }
    });

    locationInput.addEventListener("input", function() {
        const typed = this.value.toLowerCase();
        document.querySelectorAll("#location-dropdown .lh-filter-option").forEach(function(option) {
            option.style.display = option.textContent.toLowerCase().includes(typed) ? "block" : "none";
        });
    });

    locationDropdown.addEventListener("click", function(e) {
        if (e.target.classList.contains("lh-filter-option")) {
            locationInput.value = e.target.textContent;
            locationDropdown.style.display = "none";
        }
    });

// Salary dropdown 
const salaryInput    = document.getElementById("salary-input");
const salaryContainer = document.getElementById("salary-dropdown");

salaryInput.addEventListener("click", function() {
    const dropdown = salaryContainer.querySelector(".lh-salary-dropdown");
    if (dropdown) {
        dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
    }
});

document.addEventListener("click", function(e) {
    const dropdown = salaryContainer.querySelector(".lh-salary-dropdown");
    if (dropdown && !salaryInput.contains(e.target) && !salaryContainer.contains(e.target)) {
        dropdown.style.display = "none";
    }
});

// Slider
const salarySlider = document.getElementById("salary-slider");
const salaryValue  = document.getElementById("salary-value");

if (salarySlider) {
    salarySlider.addEventListener("input", function() {
        salaryValue.textContent = "$" + this.value + "k/year";
        salaryInput.placeholder = "💵 $" + this.value + "k+";
    });
}

    // Benefits dropdown 
    const benefitsInput = document.getElementById("benefits-input");
    const benefitsDropdown = document.getElementById("benefits-dropdown");

    benefitsInput.addEventListener("focus", function() {
        benefitsDropdown.style.display = "block";
    });

    document.addEventListener("click", function(e) {
        if (!benefitsInput.contains(e.target) && !benefitsDropdown.contains(e.target)) {
            benefitsDropdown.style.display = "none";
            benefitsInput.placeholder = "🎁 Benefits";
        }
    });

    benefitsInput.addEventListener("input", function() {
        const typed = this.value.toLowerCase();
        document.querySelectorAll("#benefits-dropdown .lh-filter-option").forEach(function(option) {
            option.style.display = option.textContent.toLowerCase().includes(typed) ? "block" : "none";
        });
    });

    benefitsDropdown.addEventListener("click", function(e) {
        if (e.target.classList.contains("lh-filter-option")) {
            benefitsInput.value = e.target.textContent;
            benefitsDropdown.style.display = "none";
        }
    });

    // Filter tags 
const filterTagsContainer = document.getElementById("filter-tags");

if (filterTagsContainer) {
    filterTagsContainer.addEventListener("click", function(e) {
        const tag = e.target.closest(".lh-filter-tag");
        if (!tag) return;

        const removeBtn = e.target.closest(".lh-tag-remover");
        const allTags = document.querySelectorAll(".lh-filter-tag");

        if (removeBtn) {
            e.stopPropagation();
            tag.classList.remove("active");
            allTags.forEach(t => t.style.display = "");
        } else {
            const isActive = tag.classList.contains("active");
            tag.classList.toggle("active");

            if (!isActive) {
                allTags.forEach(t => {
                    if (t !== tag) t.style.display = "none";
                });
            } else {
                allTags.forEach(t => t.style.display = "");
            }
        }
    });
}


    // Job expand 
    document.addEventListener("click", function(e) {
        const job = e.target.closest(".lh-job");
        if (!job) return;
        if (e.target.closest(".lh-job-apply")) return;

        const detail = job.nextElementSibling;
        if (!detail || !detail.classList.contains("lh-job-detail")) return;

        const isOpen = detail.classList.contains("open");

        document.querySelectorAll(".lh-job-detail.open").forEach(d => d.classList.remove("open"));
        document.querySelectorAll(".lh-job.expanded").forEach(j => j.classList.remove("expanded"));

        if (!isOpen) {
            detail.classList.add("open");
            job.classList.add("expanded");
            job.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    });

// Tooltips
const tip = document.createElement('div');
tip.id = 'lh-tooltip';
document.body.appendChild(tip);

document.addEventListener("mouseover", function(e) {
    const el = e.target.closest('[data-tooltip]');
    if (!el) {
        tip.style.opacity = '0';
        return;
    }

    tip.textContent = el.dataset.tooltip;
    tip.style.opacity = '1';

    if (el.hasAttribute('data-tooltip-no-arrow')) {
        tip.classList.add('no-arrow');
    } else {
        tip.classList.remove('no-arrow');
    }

    const r = el.getBoundingClientRect();
    const tw = tip.offsetWidth;
    tip.style.left = (r.left + r.width / 2 - tw / 2) + 'px';
    tip.style.top = (r.bottom + 10) + 'px';
});

}
