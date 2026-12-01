import Icon from "./Icon";

export default function SocialLink({ link }) {
    return (
        <a href={link.href} target="_blank" rel="noopener noreferrer"
            aria-label={link.label} title={link.title} className={`social-icon social-${link.id}`}>
            <Icon name={link.icon} />
        </a>
    );
}
