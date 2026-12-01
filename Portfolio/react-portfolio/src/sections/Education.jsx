export default function Education() {
    return (
        <>
            <div id="education-container" className="education-container px-4 md:px-8 lg:px-16 py-8">
                <h1 className="neu-text text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8">
                    {" Educational Background "}
                </h1>
                <div className="timeline grid grid-cols-1 gap-6 lg:gap-8">
                    <div className="timeline-left flex flex-col gap-8">
                        <div className="timeline-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                            <div className="timeline-item flex flex-col justify-between text-center h-95">
                                <div className="circle-div flex justify-center items-center">
                                    <div className="circle c1 w-37.5 h-37.5 rounded-full flex justify-center items-center relative transition-all duration-200 ease-in-out">
                                        <div className="inner-circle w-27.5 h-27.5 rounded-full flex justify-center items-center relative z-10 border border-white">
                                            <span className="font-bold text-center">
                                                {" College "}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="date border-t-2 border-b-2 border-[rgb(62,62,62)] text-sm text-[#666] mt-4 mb-5 leading-[1.6]">
                                        {" 2022 - 2026 "}
                                    </p>
                                    <ul className="list-inside text-left text-sm">
                                        <li>
                                            {"Senior - BSIT"}
                                        </li>
                                        <li>
                                            {"Junior - BSIT"}
                                        </li>
                                        <li>
                                            {"Sophomore - BSIT"}
                                        </li>
                                        <li>
                                            {"Freshman - BSIT"}
                                        </li>
                                    </ul>
                                </div>
                                <p className="school-name text-center rounded-[20px] p-1 mb-1 mt-auto text-sm">
                                    {" Central Luzon State University "}
                                </p>
                            </div>
                            <div className="timeline-item flex flex-col justify-between text-center h-95">
                                <div className="circle-div flex justify-center items-center">
                                    <div className="circle c2 w-37.5 h-37.5 rounded-full flex justify-center items-center relative transition-all duration-200 ease-in-out">
                                        <div className="inner-circle w-27.5 h-27.5 rounded-full flex justify-center items-center relative z-10 border border-white">
                                            <span className="font-bold text-center">
                                                {" SHS "}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="date border-t-2 border-b-2 border-[rgb(62,62,62)] text-sm text-[#666] mt-4 mb-5 leading-[1.6]">
                                        {" 2020 - 2022 "}
                                    </p>
                                    <ul className="list-inside text-left text-sm">
                                        <li>
                                            {"Grade 12 - STEM B"}
                                        </li>
                                        <li>
                                            {"Grade 11 - STEM B"}
                                        </li>
                                    </ul>
                                </div>
                                <p className="school-name text-center rounded-[20px] p-1 mb-1 mt-auto text-sm">
                                    {" Munoz National High School "}
                                </p>
                            </div>
                            <div className="timeline-item flex flex-col justify-between text-center h-95">
                                <div className="circle-div flex justify-center items-center">
                                    <div className="circle c3 w-37.5 h-37.5 rounded-full flex justify-center items-center relative transition-all duration-200 ease-in-out">
                                        <div className="inner-circle w-27.5 h-27.5 rounded-full flex justify-center items-center relative z-10 border border-white">
                                            <span className="font-bold text-center">
                                                {" JHS "}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="date border-t-2 border-b-2 border-[rgb(62,62,62)] text-sm text-[#666] mt-4 mb-5 leading-[1.6]">
                                        {" 2016 - 2020 "}
                                    </p>
                                    <ul className="list-inside text-left text-sm">
                                        <li>
                                            {"Grade 10 - Balite"}
                                        </li>
                                        <li>
                                            {"Grade 9 - Ruby"}
                                        </li>
                                        <li>
                                            {"Grade 8 - Chico"}
                                        </li>
                                        <li>
                                            {"Grade 7 - Lavender"}
                                        </li>
                                    </ul>
                                </div>
                                <p className="school-name text-center rounded-[20px] p-1 mb-1 mt-auto text-sm">
                                    {" Munoz National High School "}
                                </p>
                            </div>
                            <div className="timeline-item flex flex-col justify-between text-center h-95">
                                <div className="circle-div flex justify-center items-center">
                                    <div className="circle c4 w-37.5 h-37.5 rounded-full flex justify-center items-center relative transition-all duration-200 ease-in-out">
                                        <div className="inner-circle w-27.5 h-27.5 rounded-full flex justify-center items-center relative z-10 border border-white">
                                            <span className="font-bold text-center">
                                                {" Elementary "}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="date border-t-2 border-b-2 border-[rgb(62,62,62)] text-sm text-[#666] mt-4 mb-5 leading-[1.6]">
                                        {" 2010 - 2016 "}
                                    </p>
                                    <ul className="list-inside text-left text-sm">
                                        <li>
                                            {"Grade 1-6 : Section A"}
                                        </li>
                                        <li>
                                            {"Kindergarten"}
                                        </li>
                                    </ul>
                                </div>
                                <p className="school-name text-center rounded-[20px] p-1 mb-1 mt-auto text-sm">
                                    {" Bantug Elementary School "}
                                </p>
                            </div>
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
                    <h1 className="timeline-title text-[5rem] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase text-[#e8e8e8] tracking-[10px] text-center mt-6 lg:mt-0 text-embossed">
                        {" EDUCATION "}
                    </h1>
                </div>
            </div>

        </>
    );
}
