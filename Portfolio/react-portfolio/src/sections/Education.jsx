import EducationItem from "../components/EducationItem";
import { education } from "../data/education";

export default function Education() {
    return (
        <>
            <div id="education-container" className="education-container">
                <h1 className="neu-text text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8">
                    {" Educational Background "}
                </h1>
                <div className="timeline grid grid-cols-1 gap-6 lg:gap-8">
                    <div className="timeline-left flex flex-col gap-8">
                        <div className="timeline-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                            {education.map(entry => <EducationItem key={entry.id} entry={entry} />)}
                        </div>
                    </div>
                </div>
                <div className="timeline-bottom flex flex-col lg:flex-row justify-between mt-12 gap-6 lg:gap-0 items-center">
                    <div className="timeline-img flex justify-center items-center gap-5">
                        <img src="images/education/CLSU.png" alt="CLSU" className="w-20 h-20 rounded-full shadow-lg transition-transform duration-300 hover:scale-110 hover:shadow-xl" loading="lazy" />
                        <img src="images/education/SHS.png" alt="SHS" className="w-20 h-20 rounded-full shadow-lg transition-transform duration-300 hover:scale-110 hover:shadow-xl" loading="lazy" />
                        <img src="images/education/JHS.png" alt="JHS" className="w-20 h-20 rounded-full shadow-lg transition-transform duration-300 hover:scale-110 hover:shadow-xl" loading="lazy" />
                        <img src="images/education/Bantug.jpg" alt="Bantug" className="w-20 h-20 rounded-full shadow-lg transition-transform duration-300 hover:scale-110 hover:shadow-xl" loading="lazy" />
                    </div>
                    <h1 className="timeline-title text-[5rem] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase text-gray-200 tracking-[10px] text-center mt-6 lg:mt-0 text-embossed">
                        {" EDUCATION "}
                    </h1>
                </div>
            </div>

        </>
    );
}
