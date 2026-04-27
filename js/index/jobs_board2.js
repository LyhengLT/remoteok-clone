export function displayJobsBoard2(data, container) {
    let html = "";

    data.forEach(item => {
        let catsHtml = "";
        item.categories.forEach(cat => {
            catsHtml += `<span class="lh-job-cat" data-tooltip="Add to filter" data-tooltip-no-arrow>${cat}</span>`;
        });

        let timeHtml = item.paperclip
            ? `<img src="images/paper-clip.svg" alt="paper-clip">${item.time}`
            : item.time;

        html += `
            <div class="lh-job" ${item.featured ? 'style="background-color: #fff38f;"' : ''}>
                <img src="${item.logo}" alt="company" class="lh-job-logo">
                <div class="lh-job-info">
                    <h2 class="lh-job-title">${item.title}</h2>
                    <div class="jobtitle">
                        <span class="lh-job-company">${item.company}</span>
                        ${item.isNew ? '<img src="images/new.gif" class="new" alt="new">' : ""}
                    </div>
                    <div class="lh-job-tags">
                        <span class="lh-job-tag">${item.location}</span>
                        <span class="lh-job-tag">${item.salary}</span>
                    </div>
                </div>
                <div class="lh-job-categories">${catsHtml}</div>
                <span class="lh-job-time">${timeHtml}</span>
                <a href="#" class="lh-btn ${item.btnClass}">Apply</a>
            </div>
        `;
    });

    container.innerHTML = html;
}