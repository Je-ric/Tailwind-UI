export function filterSkills(skills, category) {
    return category ? skills.filter(skill => skill.categories.includes(category)) : skills;
}
