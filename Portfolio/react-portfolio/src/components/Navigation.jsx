const sections = [
    ["hobbies", "Hobbies"], ["experience", "Experience"], ["education", "Education"],
    ["services", "Services"], ["toolkit", "Toolkit"], ["projects", "Projects"]
];

export default function Navigation() {
    return <nav className="section-navigation" aria-label="Portfolio sections">
        {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
    </nav>;
}
