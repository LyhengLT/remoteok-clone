export function displayBenefitsOptions(data, container) {
    let html = "";

    data.forEach(option => {
        html += `<div class="lh-filter-option">${option.label}</div>`;
    });

    container.innerHTML = html;
}