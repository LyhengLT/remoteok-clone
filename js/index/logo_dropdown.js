export function displayLogoDropdown(data, container) {
    let html = "";

    // Top links
    html += `<div class="logo-dd-top">`;
    data.top.forEach(link => {
        html += `<a href="${link.href}">${link.label}</a>`;
    });
    html += `</div>`;

    // Sections
    data.sections.forEach(section => {
        html += `
            <div class="divider">
                <div class="logo-dd-section">${section.title}</div>
                <div class="logo-dd-grid">
                    ${section.links.map(link => `
                        <a href="${link.href}">${link.label}</a>
                    `).join("")}
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}