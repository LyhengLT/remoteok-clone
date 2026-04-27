export function displayFilterTags(data, container) {
    let html = "";

    data.forEach(tag => {
        html += `
            <div class="lh-filter-tag" data-tooltip="Suggested filter, tap to add">
                ${tag.label}
                <img src="images/x.svg" alt="remove" class="lh-tag-remover">
            </div>
        `;
    });

    container.innerHTML = html;
}