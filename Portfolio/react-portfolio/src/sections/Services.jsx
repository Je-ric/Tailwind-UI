import Icon from "../components/Icon";

export default function Services() {
    return (
        <>
            <div id="service-container" className="mx-4 md:mx-8 lg:mx-16 my-8 flex flex-col lg:flex-row gap-8">
                <div className="service-left flex-3 border-r-0 lg:border-r-2 border-gray-300 flex flex-col justify-between">
                    <p className="text-base p-8">
                        {" These services reflect my growing abilities in web development, as I continue to refine and expand my skills. I am dedicated to delivering thoughtful and functional web solutions. "}
                    </p>
                    <div className="whatido flex flex-wrap justify-center sm:justify-between items-center border-y-2 border-gray-300 py-4 px-4 lg:px-6 ext-center sm:text-left">
                        <span className="font-bold text-2xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight text-gray-800 tracking-widest">
                            {"WHAT I DO?"}
                        </span>
                        <span className="v1 font-bold text-2xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight text-gray-200 tracking-widest">
                            {"WHAT I DO?"}
                        </span>
                    </div>
                    <div className="space-y-6 m-6">
                        <div className="service-group flex items-center p-4 rounded-lg transition-all duration-300">
                            <Icon name="Network" className="w-12 h-12 mr-4 rounded-full text-white text-2xl bg-gray-800 border-2 border-white" />
                            <div className="flex flex-col">
                                <h3 className="text-lg font-semibold mb-2 text-gray-800">
                                    {"User Research & Analysis"}
                                </h3>
                                <p className="text-sm text-gray-800">
                                    {"Analyzing user needs to guide design decisions and improve user experience."}
                                </p>
                            </div>
                        </div>
                        <div className="service-group flex items-center p-4 rounded-lg transition-all duration-300">
                            <Icon name="Paintbrush" className="w-12 h-12 mr-4 rounded-full text-white text-2xl bg-gray-800 border-2 border-white" />
                            <div className="flex flex-col">
                                <h3 className="text-lg font-semibold mb-2 text-gray-800">
                                    {"UI/UX & Visual Design"}
                                </h3>
                                <p className="text-sm text-gray-800">
                                    {"Crafting engaging, user-centric interfaces and visually compelling designs."}
                                </p>
                            </div>
                        </div>
                        <div className="service-group flex items-center p-4 rounded-lg transition-all duration-300">
                            <Icon name="Box" className="w-12 h-12 mr-4 rounded-full text-white text-2xl bg-gray-800 border-2 border-white" />
                            <div className="flex flex-col">
                                <h3 className="text-lg font-semibold mb-2 text-gray-800">
                                    {"Responsive Design"}
                                </h3>
                                <p className="text-sm text-gray-800">
                                    {" Ensuring designs are adaptable across all devices and screen sizes for seamless user experience.."}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="middle-right flex items-start lg:items-stretch flex-2 w-full">
                    <div className="service-middle flex justify-center items-center w-auto py-4 mr-6">
                        <div className="services-title v2 rotate text-gray-300 text-center font-extrabold uppercase tracking-[0.4em] text-4xl md:text-5xl lg:text-6xl">
                            {" SERVICES "}
                        </div>
                    </div>
                    <div className="service-right flex-1">
                        <div className="space-y-6">
                            <div className="service-item flex items-start p-4 mb-6 rounded-lg transition-all duration-300">
                                <Icon name="Network" className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mr-4 text-gray-800" />
                                <div className="service-content flex-1">
                                    <h3 className="text-lg font-semibold mb-2">
                                        {"Code Architecture"}
                                    </h3>
                                    <p className="text-sm">
                                        {"Structuring projects with organized directories for scalability and maintainability."}
                                    </p>
                                </div>
                            </div>
                            <div className="service-item flex items-start p-4 mb-6 rounded-lg transition-all duration-300">
                                <Icon name="Code" className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mr-4 text-gray-800" />
                                <div className="service-content flex-1">
                                    <h3 className="text-lg font-semibold mb-2">
                                        {"Clean Code"}
                                    </h3>
                                    <p className="text-sm">
                                        {"Focusing on writing clean, readable, and efficient code for long-term maintainability."}
                                    </p>
                                </div>
                            </div>
                            <div className="service-item flex items-start p-4 mb-6 rounded-lg transition-all duration-300">
                                <Icon name="Box" className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mr-4 text-gray-800" />
                                <div className="service-content flex-1">
                                    <h3 className="text-lg font-semibold mb-2">
                                        {"Component-Based"}
                                    </h3>
                                    <p className="text-sm">
                                        {"Emphasizing modular, reusable components to enhance code flexibility and scalability."}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
}
