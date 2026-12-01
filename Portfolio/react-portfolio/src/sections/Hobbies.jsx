import Icon from "../components/Icon";

export default function Hobbies() {
    return (
        <>
            <div className="mx-4 sm:mx-6 lg:mx-16 my-8 space-y-6" id="hobbies-container">
                <div className="flex flex-col lg:flex-row border-b-2 border-gray-300 pb-6">
                    <div className="flex-1 flex flex-col justify-evenly order-1 lg:order-2">
                        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end border-b-2 border-gray-300 pb-4 lg:pb-5 space-y-4 lg:space-y-0">
                            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight text-center lg:text-left tracking-widest text-gray-200">
                                <span className="hobbies-title text-gray-800 text-embossed">
                                    {"HOBBIES"}
                                </span>
                                <span className="amp-title mx-1 sm:mx-2 text-outlined">
                                    {"&"}
                                </span>
                                <span className="interests-title text-gray-200 text-embossed">
                                    {"INTERESTS"}
                                </span>
                            </h1>
                            <div className="grid grid-cols-3 gap-2 sm:gap-3 items-center px-2 sm:px-4">
                                <span className="h-tag1 px-3 py-1 text-white font-bold text-center rounded-2xl text-xs sm:text-sm md:text-base">
                                    {"Life"}
                                </span>
                                <span className="h-tag1 px-3 py-1 text-white font-bold text-center rounded-2xl text-xs sm:text-sm md:text-base">
                                    {"Beyond"}
                                </span>
                                <span className="h-tag1 px-3 py-1 text-white font-bold text-center rounded-2xl text-xs sm:text-sm md:text-base">
                                    {"Design"}
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-6 pl-2 sm:pl-5 pt-5 lg:pt-6">
                            <div className="lg:shrink-0">
                                <div className="flex flex-row lg:flex-col flex-wrap lg:flex-nowrap justify-start gap-3 lg:gap-4">
                                    <div className="floating-tag px-4 py-2 rounded-3xl text-gray-800 font-bold transition-all duration-300 text-sm sm:text-base neu-surface">
                                        <Icon name="Music" className="" />
                                        {" Listening to Music\n                                "}
                                    </div>
                                    <div className="floating-tag px-4 py-2 rounded-3xl text-gray-800 font-bold transition-all duration-300 text-sm sm:text-base neu-surface">
                                        <Icon name="Leaf" className="" />
                                        {" Nature\n                                "}
                                    </div>
                                    <div className="floating-tag px-4 py-2 rounded-3xl text-gray-800 font-bold transition-all duration-300 text-sm sm:text-base neu-surface">
                                        <Icon name="Cpu" className="" />
                                        {" Technology\n                                "}
                                    </div>
                                    <div className="floating-tag px-4 py-2 rounded-3xl text-gray-800 font-bold transition-all duration-300 text-sm sm:text-base neu-surface">
                                        <Icon name="ShoppingCart" className="" />
                                        {" E-Commerce\n                                "}
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
                                <div className="icon-module flex flex-col sm:flex-row justify-center items-center p-3 sm:p-4 rounded-lg transition-all duration-200 hover:text-blue-400">
                                    <img src="images/hobby_interest/drums.png" alt="Drums" className="icon-img w-10 sm:w-12 h-auto rounded-full" loading="lazy" />
                                    <span className="icon-label mt-2 sm:mt-0 sm:ml-2 text-sm sm:text-base text-center font-bold">
                                        {"Playing Drums"}
                                    </span>
                                </div>
                                <div className="icon-module flex flex-col sm:flex-row justify-center items-center p-3 sm:p-4 rounded-lg transition-all duration-200 hover:text-blue-400">
                                    <img src="images/hobby_interest/scifi.png" alt="Sci-Fi" className="icon-img w-10 sm:w-12 h-auto rounded-full" loading="lazy" />
                                    <span className="icon-label mt-2 sm:mt-0 sm:ml-2 text-sm sm:text-base text-center font-bold">
                                        {"Science Fiction"}
                                    </span>
                                </div>
                                <div className="icon-module flex flex-col sm:flex-row justify-center items-center p-3 sm:p-4 rounded-lg transition-all duration-200 hover:text-blue-400">
                                    <img src="images/hobby_interest/browse.png" alt="Browse" className="icon-img w-10 sm:w-12 h-auto rounded-full" loading="lazy" />
                                    <span className="icon-label mt-2 sm:mt-0 sm:ml-2 text-sm sm:text-base text-center font-bold">
                                        {"Browsing Internet"}
                                    </span>
                                </div>
                                <div className="icon-module flex flex-col sm:flex-row justify-center items-center p-3 sm:p-4 rounded-lg transition-all duration-200 hover:text-blue-400">
                                    <img src="images/hobby_interest/watch.png" alt="Movies" className="icon-img w-10 sm:w-12 h-auto rounded-full" loading="lazy" />
                                    <span className="icon-label mt-2 sm:mt-0 sm:ml-2 text-sm sm:text-base text-center font-bold">
                                        {"Watching Movies"}
                                    </span>
                                </div>
                                <div className="icon-module flex flex-col sm:flex-row justify-center items-center p-3 sm:p-4 rounded-lg transition-all duration-200 hover:text-blue-400">
                                    <img src="images/hobby_interest/games.png" alt="Games" className="icon-img w-10 sm:w-12 h-auto rounded-full" loading="lazy" />
                                    <span className="icon-label mt-2 sm:mt-0 sm:ml-2 text-sm sm:text-base text-center font-bold">
                                        {"Online Games"}
                                    </span>
                                </div>
                                <div className="icon-logo">
                                    <div className="logo-tags grid grid-cols-3 gap-2">
                                        <img src="images/hobby_interest/supercell.jpg" alt="Supercell" className="w-10 sm:w-12 h-auto transition-all duration-200 hover:scale-110 rounded-full" loading="lazy" />
                                        <img src="images/hobby_interest/cs.png" alt="CS" className="w-10 sm:w-12 h-auto transition-all duration-200 hover:scale-110 rounded-full" loading="lazy" />
                                        <img src="images/hobby_interest/ea.png" alt="EA" className="w-10 sm:w-12 h-auto transition-all duration-200 hover:scale-110 rounded-full" loading="lazy" />
                                        <img src="images/hobby_interest/ac.png" alt="AC" className="w-10 sm:w-12 h-auto transition-all duration-200 hover:scale-110 rounded-full" loading="lazy" />
                                        <img src="images/hobby_interest/lol-logo.png" alt="LOL" className="w-10 sm:w-12 h-auto transition-all duration-200 hover:scale-110 rounded-full" loading="lazy" />
                                        <img src="images/hobby_interest/cod.svg" alt="COD" className="w-10 sm:w-12 h-auto transition-all duration-200 hover:scale-110 rounded-full" loading="lazy" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-b-2 border-gray-300 mt-4 pb-4">
                    <div className="hobbies-tags flex justify-center flex-wrap gap-3 sm:gap-6 md:gap-10">
                        <span className="h-tag px-3 py-1 text-white font-bold rounded-2xl text-xs sm:text-sm md:text-base">
                            {"Gadgets"}
                        </span>
                        <span className="h-tag px-3 py-1 text-white font-bold rounded-2xl text-xs sm:text-sm md:text-base">
                            {"Stationery"}
                        </span>
                        <span className="h-tag px-3 py-1 text-white font-bold rounded-2xl text-xs sm:text-sm md:text-base">
                            {"Marvel"}
                        </span>
                        <span className="h-tag px-3 py-1 text-white font-bold rounded-2xl text-xs sm:text-sm md:text-base">
                            {"Neumorphism"}
                        </span>
                        <span className="h-tag px-3 py-1 text-white font-bold rounded-2xl text-xs sm:text-sm md:text-base">
                            {"K-Drama"}
                        </span>
                        <span className="h-tag px-3 py-1 text-white font-bold rounded-2xl text-xs sm:text-sm md:text-base">
                            {"Animation"}
                        </span>
                        <span className="h-tag px-3 py-1 text-white font-bold rounded-2xl text-xs sm:text-sm md:text-base">
                            {"Technology"}
                        </span>
                        <span className="h-tag px-3 py-1 text-white font-bold rounded-2xl text-xs sm:text-sm md:text-base">
                            {"Model Kits"}
                        </span>
                        <span className="h-tag px-3 py-1 text-white font-bold rounded-2xl text-xs sm:text-sm md:text-base">
                            {"Building Bricks"}
                        </span>
                    </div>
                </div>
            </div>

        </>
    );
}
