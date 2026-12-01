import { useRef } from "react";
import useActiveSection from "../hooks/useActiveSection";

const sections = [
    ["hobbies", "Hobbies"], ["experience", "Experience"], ["education", "Education"],
    ["services", "Services"], ["toolkit", "Toolkit"], ["projects", "Projects"]
];

export default function Navigation() {
    const navigationRef = useRef(null);
    const activeId = useActiveSection(sections, navigationRef);

    return <nav ref={navigationRef} className="section-navigation" aria-label="Portfolio sections">
        {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={activeId === id ? "location" : undefined}>
                <span className="tab-label">{label}</span>
            </a>
        ))}
    </nav>;
}
