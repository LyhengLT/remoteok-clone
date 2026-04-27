export function displaySalary(data, container) {
    container.innerHTML = `
        <div class="lh-salary-dropdown">
            <div class="lh-salary-range-header">
                <span>${data.label}</span>
                <span id="salary-value">${data.currency}${data.default}${data.unit}</span>
            </div>
            <input type="range" 
                id="salary-slider" 
                min="${data.min}" 
                max="${data.max}" 
                step="${data.step}" 
                value="${data.default}">
        </div>
    `;
}