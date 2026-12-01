import { useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
    const [selectedId, setSelectedId] = useState(null);
    const selected = projects.find(project => project.id === selectedId);
    return <div className="w-full">
        <h1 className="timeline-title m-0 text-[5rem] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase text-left tracking-widest text-gray-200 pl-5 leading-none text-embossed">
            Projects
        </h1>
        <div className="projects-container flex flex-col xl:flex-row w-full rounded-2xl">

            <div className="project-list p-6 flex flex-col gap-4 border-gray-300" aria-label="Choose a project">
                {projects.map(project => (
                    <button key={project.id} type="button" aria-pressed={project.id === selectedId}
                        aria-controls="project-content" onClick={() => setSelectedId(project.id)}
                        className={`project-item neu-raised hover-lift text-left p-4 rounded-lg ${project.id === selectedId ? "active" : ""}`}>
                        <h3 className="text-gray-800 text-lg font-medium">{project.name}</h3>
                    </button>
                ))}
            </div>
            <div id="project-content" className="flex-1 min-w-0 p-6">
                {selected ? <ProjectCard project={selected} /> : <div className="project-details text-center md:text-left">
                    <h2 className="text-3xl font-semibold mb-4">Select a Project</h2>
                    <p className="text-gray-600 text-lg">Click on a project from the list to view its details.</p>
                </div>}
            </div>
        </div>
    </div>;
}
