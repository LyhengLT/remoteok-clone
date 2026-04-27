export function displayHeaderBtns(data, container) {
    let html = "";

    data.forEach(btn => {
        html += `<a href="${btn.href}" class="${btn.class}">${btn.label}</a>`;
    });

    container.innerHTML = html;
}