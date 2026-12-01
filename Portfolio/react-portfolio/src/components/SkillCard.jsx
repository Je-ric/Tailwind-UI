export default function SkillCard({ skill }) {
    return (
        <article className="language flex items-start gap-5 w-full">
            <div className="content-wrapper flex gap-5 w-full">
                <div className="neumorphism-3 flex justify-center items-center h-20 w-20 rounded-full relative shrink-0">
                    <img src={skill.image} alt={skill.name} className="w-1/2 h-1/2 object-contain" loading="lazy" />
                </div>
                <div className="text-content flex flex-col justify-center grow min-w-0">
                    <h3 className="text-base lg:text-lg text-gray-800">{skill.name}</h3>
                    <p className="mt-1 text-sm text-gray-600">{skill.experience}</p>
                    <div className="progress-bar mt-5 bg-gray-100 rounded-lg overflow-hidden h-4 w-full relative" aria-hidden="true">
                        <div className="neumorphism-layer rounded-lg">
                            <div className="progress h-full absolute left-0 top-0 rounded-lg" style={{ "--final-width": skill.width }} />
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}
