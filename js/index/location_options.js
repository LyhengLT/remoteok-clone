export function displayLocationOptions(data, container) {
    let html = "";

    data.forEach(item => {
        if (item.type === "header") {
            html += `<div class="lh-option-header">${item.label}</div>`;
        } else {
            html += `<div class="lh-filter-option">${item.label}</div>`;
        }
    });

    container.innerHTML = html;
}