const icons = {
    ChevronDown: "bx-chevron-down",
    LinkedIn: "bxl-linkedin-square",
    CodePen: "bxl-codepen",
    Telegram: "bxl-telegram",
    YouTube: "bxl-youtube",
    Discord: "bxl-discord-alt",
    Box: "bx-cube",
    Cake: "bxs-cake",
    Code: "bx-code-alt",
    Cpu: "bx-chip",
    Facebook: "bxl-facebook-circle",
    Github: "bxl-github",
    House: "bxs-home",
    Instagram: "bxl-instagram-alt",
    Leaf: "bx-leaf",
    Mail: "bxs-envelope",
    Music: "bx-music",
    Network: "bx-network-chart",
    Paintbrush: "bx-paint",
    Phone: "bxs-phone",
    ShoppingCart: "bx-cart"
};

export default function Icon({ name, className = "" }) {
    return <i className={`bx ${icons[name] || icons.Code} ${className}`} aria-hidden="true" />;
}
