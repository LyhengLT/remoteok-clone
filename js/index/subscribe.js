export function displaySubscribe(data, container) {
    container.innerHTML = `
        <div class="lh-subscribe">
            <span>${data.text}</span>
            <input type="email" class="lh-subscribe-input" placeholder="${data.placeholder}">
            <a href="${data.href}" class="lh-btn lh-btn-blue">${data.btnLabel}</a>
            <img src="images/x.svg" alt="remove" class="lh-tag-remover">
        </div>
    `;
}