export function displaySortBy(data, container) {
    let options = "";

    data.forEach(option => {
        options += `
            <option value="${option.value}" ${option.selected ? "selected" : ""}>
                ${option.label}
            </option>
        `;
    });

    container.innerHTML = `<select class="lh-sort-by">${options}</select>`;
}