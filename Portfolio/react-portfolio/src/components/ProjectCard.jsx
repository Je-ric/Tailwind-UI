export default function ProjectCard({ project }) {
    return <article className="tabProjectContent" aria-live="polite">
        <h2 className="text-3xl font-semibold mb-4">{project.name}</h2>
        <img src={project.image} alt={`${project.name} screenshot`} className="w-full max-w-md rounded-lg mb-4 shadow-md" loading="lazy" />
        <p className="text-gray-700 text-base leading-relaxed mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2">
            {project.tags.map(tag => <span key={tag} className="tag text-gray-700 px-4 py-1 rounded-full text-sm">{tag}</span>)}
        </div>
    </article>;
}
