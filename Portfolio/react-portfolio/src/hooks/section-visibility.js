export function selectActiveSection(sections, activationY, atEnd = false) {
    if (!sections.length) return null;
    if (atEnd) return sections[sections.length - 1].id;
    let active = sections[0].id;
    for (const section of sections) {
        if (section.top > activationY) break;
        active = section.id;
    }
    return active;
}
