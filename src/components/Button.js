
export function Button({
    label,
    href = "#",
    variant = "primary"
}) {
    const className = variant === "secondary"
        ? "button-secondary"
        : "button-primary";

    return `
        <a class="${className}" href="${href}">
            ${label}
        </a>
    `;
}
