export function displayAnnouncement(data, container) {
    container.innerHTML = `
        <div class="announcement">
            <span>${data.text}</span>
            <div class="announcement-btn">
                ${data.buttons.map(btn => `
                    <a href="${btn.href || '#'}" 
                       class="${btn.class}"
                       ${btn.id ? `id="${btn.id}"` : ""}>
                        ${btn.label}
                    </a>
                `).join("")}
            </div>
        </div>
    `;
}