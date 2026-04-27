export function displayPremium(data, container) {
    container.innerHTML = `
        <div class="ads-premium">
            <div class="lh-premium-banner">
                <img src="${data.img}" alt="premium" class="lh-premium-img">
                <div class="lh-premium-info">
                    <h2 class="lh-premium-title">${data.title}</h2>
                    <p class="lh-premium-desc">${data.description}</p>
                    <div class="lh-premium-stars">${data.stars} <span>${data.rating}</span></div>
                    <a href="${data.href}" class="lh-btn lh-btn-blue1 lh-premium-btn">${data.btnLabel}</a>
                </div>
            </div>
        </div>
    `;
}