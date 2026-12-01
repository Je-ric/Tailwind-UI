import { useState } from "react";
import { skills } from "../data/skills";
import { experienceNote } from "../data/experience";
import { filterSkills } from "../data/filter-skills";
import SkillCard from "../components/SkillCard";

const categories = [["", "All"], ["frontend", "Frontend"], ["backend", "Backend"], ["sp", "System Programming"], ["framework", "Framework"]];

export default function Experience() {
    const [category, setCategory] = useState("");
    const visibleSkills = filterSkills(skills, category);
    return (
        <div className="experience-container border-l border-gray-300">
            <h1 className="exp-title section-heading font-bold tracking-widest pl-4 text-gray-800 mb-6 text-embossed">
                EXPERIENCE <span className="text-gray-200 text-outlined">OVERVIEW</span>
            </h1>
            <p className="experience-note text-base text-gray-800 p-5 border-y-2 border-gray-300 mb-6">{experienceNote}</p>
            <div className="flex flex-col xl:flex-row items-start justify-between mb-6 gap-4">
                <h2 className="skill-title text-5xl font-bold tracking-widest text-gray-200 pl-5 text-embossed">SKILLS</h2>
                <div className="filter-buttons flex flex-wrap gap-3 mx-5" aria-label="Filter skills">
                    {categories.map(([value, label]) => (
                        <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}
                            className={`filter-btn rounded-lg px-3 py-3 text-sm text-white ${category === value ? "active" : ""}`}>
                            <span className="tab-label">{label}</span>
                        </button>
                    ))}
                </div>
            </div>
            <p className="sr-only" role="status">{visibleSkills.length} skills shown</p>
            <div className="skills-grid p-5 border-b-2 border-gray-300">
                {visibleSkills.map(skill => <SkillCard key={skill.name} skill={skill} />)}
            </div>
        </div>
    );
}
