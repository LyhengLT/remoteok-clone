export function displayJobsBoard1(data, container) {
    let html = "";

    data.forEach(item => {

        if (item.type === "featured") {
            // Build tags
            let tagsHtml = "";
            item.tags.forEach(tag => {
                tagsHtml += `<span class="lh-job-tag">${tag}</span>`;
            });

            // Build categories
            let catsHtml = "";
            item.categories.forEach(cat => {
                catsHtml += `<span class="lh-job-cat1" data-tooltip="Add to filter">${cat}</span>`;
            });

            // Build workOn list
            let workOnHtml = "";
            item.detail.workOn.forEach(i => {
                workOnHtml += `<li>${i}</li>`;
            });

            // Build whoYouAre list
            let whoHtml = "";
            item.detail.whoYouAre.forEach(i => {
                whoHtml += `<li>${i}</li>`;
            });

            // Build whyWant list
            let whyWantHtml = "";
            item.detail.whyWant.forEach(i => {
                whyWantHtml += `<li>${i}</li>`;
            });

            // Build whyNot list
            let whyNotHtml = "";
            item.detail.whyNot.forEach(i => {
                whyNotHtml += `<li>${i}</li>`;
            });

            // Build benefits list
            let benefitsHtml = "";
            item.detail.benefits.forEach(i => {
                benefitsHtml += `<li>${i}</li>`;
            });

            html += `
                <div class="lh-job lh-job-featured">
                    <img src="${item.logo}" alt="company" class="lh-job-logo2">
                    <div class="lh-job-info">
                        <div class="lh-job-top">
                            <h2 class="lh-job-title">${item.title}</h2>
                            ${item.verified ? '<span class="lh-job-verified">VERIFIED</span>' : ""}
                        </div>
                        <div class="jobtitle">
                            <span class="lh-job-company">${item.company}</span>
                            ${item.isNew ? '<img src="images/new.gif" class="new" alt="new">' : ""}
                        </div>
                        <div class="lh-job-tags">${tagsHtml}</div>
                    </div>
                    <div class="lh-job-categories">${catsHtml}</div>
                    <span class="lh-job-time">
                        <img src="images/paper-clip.svg" alt="paper-clip">${item.time}
                    </span>
                    <a href="#" class="lh-btn lh-job-apply1">Apply</a>
                </div>

                <div class="lh-job-detail" id="detail-1">
                    <div class="lh-detail-body">
                        <div class="lh-detail-left">
                            <h3>${item.detail.hiring}</h3>
                            <h2>${item.detail.role}</h2>
                            <p>${item.detail.intro}</p>
                            <h3>What you'll work on</h3>
                            <ul>${workOnHtml}</ul>
                            <h3>Who you are</h3>
                            <ul>${whoHtml}</ul>
                            <h3>Why you might want this job</h3>
                            <ul>${whyWantHtml}</ul>
                            <h3>Why you might not</h3>
                            <ul>${whyNotHtml}</ul>
                            <h3>Salary and compensation</h3>
                            <p>${item.detail.salary}</p>
                            <h3>Benefits</h3>
                            <ul>${benefitsHtml}</ul>
                        </div>
                        <div class="lh-detail-right">
                            <img src="${item.logo}" alt="company" class="lh-detail-logo">
                            <p class="lh-detail-title">${item.title}</p>
                            <p class="lh-detail-company">${item.company}</p>
                            <a href="#" class="lh-detail-website">${item.website}</a>
                            <a href="#" class="lh-detail-apply">Apply now</a>
                            <p class="lh-detail-share"><strong>Share this job:</strong></p>
                            <input type="text" readonly class="lh-detail-share-input" value="remoteok.com/jobs/elemental-terra-crypto-analyst">
                        </div>
                    </div>
                    <div class="lh-expand-detail">
                        <div class="lh-expand-apply">
                            <h1>How do you apply?</h1>
                            <p>Apply at <b><u>${item.applyUrl}</u></b></p>
                            <a href="#" class="lh-btn lh-btn-blue lh-detail-apply-btn">Apply for this job</a>
                        </div>
                    </div>
                </div>
            `;

        } else if (item.type === "ad") {
            html += `
                <div class="lh-job-ad ${item.adClass}">
                    <img src="${item.logo}" alt="ad-logo" class="lh-job-logo1">
                    <div class="lh-ad-info">
                        <span class="lh-ad-title">${item.title}</span>
                        <span class="lh-ad-description">${item.description}</span>
                    </div>
                    <span class="lh-ad-label">Ad</span>
                    <a href="${item.href}" class="lh-btn lh-signup-btn">${item.btnLabel}</a>
                </div>
            `;

        } else {
            // Build categories
            let catsHtml = "";
            item.categories.forEach(cat => {
                catsHtml += `<span class="lh-job-cat" data-tooltip="Add to filter" data-tooltip-no-arrow>${cat}</span>`;
            });

            // Build time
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
        }
    });

    container.innerHTML = html;
}