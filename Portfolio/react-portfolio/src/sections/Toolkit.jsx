export default function Toolkit() {
    return (
        <>
            <div className="toolkit-container flex flex-col pt-5 lg:pt-5 mx-4 md:mx-8 lg:mx-16 my-8" id="toolkit-container">
                <div className="toolkit-top flex flex-col lg:flex-row justify-between">
                    <div className="toolkit-left flex-1 border-r-0 lg:border-r-2 border-gray-300 pr-0 lg:pr-5 mb-6 lg:mb-0">
                        <div className="productivity pb-5 lg:pb-5">
                            <h2 className="text-xl lg:text-xl pb-5 lg:pb-5 font-semibold text-gray-800">
                                {" Productivity "}
                            </h2>
                            <div className="p-tag-group grid grid-rows-3 gap-5 lg:gap-5">
                                <span className="p-tag flex gap-4 lg:gap-4 items-center p-4 lg:p-4 rounded-2xl transition-all duration-300">
                                    <span className="p-img-wrapper p-2 lg:p-2 rounded-full">
                                        <img src="images/toolkit/MSOffices.png" alt="MS Office" className="w-12 h-12 lg:w-12 lg:h-12 object-cover" loading="lazy" />
                                    </span>
                                    <span className="flex flex-col">
                                        <h3 className="font-bold text-gray-800">
                                            {"Microsoft Office"}
                                        </h3>
                                        <p className="text-sm lg:text-sm text-gray-600">
                                            {" Documentation & Presentation "}
                                        </p>
                                    </span>
                                </span>
                                <span className="p-tag flex gap-4 lg:gap-4 items-center p-4 lg:p-4 rounded-2xl transition-all duration-300">
                                    <span className="p-img-wrapper p-2 lg:p-2 rounded-full">
                                        <img src="images/toolkit/sublimes.png" alt="Sublime" className="w-12 h-12 lg:w-12 lg:h-12 object-cover" loading="lazy" />
                                    </span>
                                    <span className="flex flex-col">
                                        <h3 className="font-bold text-gray-800">
                                            {"Sublime"}
                                        </h3>
                                        <p className="text-sm lg:text-sm text-gray-600">
                                            {" For quick notes & code snippets "}
                                        </p>
                                    </span>
                                </span>
                                <span className="p-tag flex gap-4 lg:gap-4 items-center p-4 lg:p-4 rounded-2xl transition-all duration-300">
                                    <span className="p-img-wrapper p-2 lg:p-2 rounded-full">
                                        <img src="images/toolkit/chatgpt.png" alt="ChatGPT" className="w-12 h-12 lg:w-12 lg:h-12 object-cover" loading="lazy" />
                                    </span>
                                    <span className="flex flex-col">
                                        <h3 className="font-bold text-gray-800">
                                            {"Chatgpt"}
                                        </h3>
                                        <p className="text-sm lg:text-sm text-gray-600">
                                            {"AI Assistant"}
                                        </p>
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="toolkit-right flex-1 lg:flex-2 flex flex-col gap-6 lg:gap-6">
                        <div className="version px-0 lg:px-5 pb-5 lg:pb-5">
                            <h2 className="text-xl lg:text-xl pb-5 lg:pb-5 font-semibold text-gray-800">
                                {" Version Control "}
                            </h2>
                            <div className="v-tag-group grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-5">
                                <span className="v-tag rounded-2xl p-6 lg:p-6 text-center relative transition-all duration-300 overflow-hidden">
                                    <img src="images/toolkit/github.png" alt="Github" className="w-10 lg:w-10 mb-2 lg:mb-2 mx-auto" loading="lazy" />
                                    <span className="block">
                                        <h3 className="mb-1 lg:mb-1 font-semibold text-gray-800">
                                            {" Github "}
                                        </h3>
                                        <p className="text-sm lg:text-sm text-gray-600">
                                            {" Repository hosting for project collaboration. "}
                                        </p>
                                    </span>
                                </span>
                                <span className="v-tag rounded-2xl p-6 lg:p-6 text-center relative transition-all duration-300 overflow-hidden">
                                    <img src="images/toolkit/gdrive.png" alt="GDrive" className="w-10 lg:w-10 mb-2 lg:mb-2 mx-auto" loading="lazy" />
                                    <span className="block">
                                        <h3 className="mb-1 lg:mb-1 font-semibold text-gray-800">
                                            {" GDrive "}
                                        </h3>
                                        <p className="text-sm lg:text-sm text-gray-600">
                                            {" Cloud storage for sharing and organizing files. "}
                                        </p>
                                    </span>
                                </span>
                                <span className="v-tag rounded-2xl p-6 lg:p-6 text-center relative transition-all duration-300 overflow-hidden">
                                    <img src="images/toolkit/terabox.png" alt="Terabox" className="w-10 lg:w-10 mb-2 lg:mb-2 mx-auto" loading="lazy" />
                                    <span className="block">
                                        <h3 className="mb-1 lg:mb-1 font-semibold text-gray-800">
                                            {" Terabox "}
                                        </h3>
                                        <p className="text-sm lg:text-sm text-gray-600">
                                            {" Additional cloud storage option for file backups. "}
                                        </p>
                                    </span>
                                </span>
                            </div>
                        </div>
                        <div className="toolkit-group mt-auto flex flex-col sm:flex-row justify-between items-center gap-4 px-2 py-4 border-t-2 border-gray-300">
                            <h1 className="timeline-title m-0 text-[5rem] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase text-left tracking-widest text-gray-200 pl-5 leading-none">
                                {" TOOLKIT "}
                            </h1>
                            <div className="development flex gap-4 lg:gap-4 justify-between items-center">
                                <span className="dt-tag p-2 lg:p-2 rounded-full flex justify-center items-center transition-all duration-300">
                                    <img src="images/toolkit/vscode.svg" alt="VSCode" className="w-10 lg:w-10 h-auto" loading="lazy" />
                                </span>
                                <span className="dt-tag p-2 lg:p-2 rounded-full flex justify-center items-center transition-all duration-300">
                                    <img src="images/toolkit/codepen.png" alt="CodePen" className="w-10 lg:w-10 h-auto" loading="lazy" />
                                </span>
                                <span className="dt-tag p-2 lg:p-2 rounded-full flex justify-center items-center transition-all duration-300">
                                    <img src="images/toolkit/XAMPP_Logo.png" alt="XAMPP" className="w-10 lg:w-10 h-auto" loading="lazy" />
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="toolkit-bottom border-t-2 border-gray-300 flex flex-col lg:flex-row">
                    <div className="toolkit-bottom-left flex-1 lg:flex-2 border-r-0 lg:border-r-2 border-gray-300">
                        <div className="design flex flex-col px-0 lg:px-5 pb-5 lg:pb-5">
                            <h2 className="text-xl lg:text-xl pt-2 lg:pt-2 pb-5 lg:pb-5 font-semibold text-gray-800">
                                {" Design & Creativity "}
                            </h2>
                            <div className="d-tag-group flex flex-col sm:flex-row gap-5 lg:gap-5">
                                <span className="d-tag grow flex gap-5 lg:gap-5 items-center transition-all duration-300 p-3 rounded-lg">
                                    <span className="d-img-wrapper p-2 lg:p-2">
                                        <img src="images/toolkit/canva.png" alt="Canva" className="h-12 lg:h-12 w-auto rounded-xl object-cover" loading="lazy" />
                                    </span>
                                    <span className="flex flex-col">
                                        <h3 className="font-semibold text-gray-800">
                                            {"Canva"}
                                        </h3>
                                        <p className="text-sm lg:text-sm text-gray-600">
                                            {"Visual design"}
                                        </p>
                                    </span>
                                </span>
                                <span className="d-tag grow flex gap-5 lg:gap-5 items-center transition-all duration-300 p-3 rounded-lg">
                                    <span className="d-img-wrapper p-2 lg:p-2">
                                        <img src="images/toolkit/figma.png" alt="Figma" className="h-12 lg:h-12 w-auto rounded-xl object-cover" loading="lazy" />
                                    </span>
                                    <span className="flex flex-col">
                                        <h3 className="font-semibold text-gray-800">
                                            {"Figma"}
                                        </h3>
                                        <p className="text-sm lg:text-sm text-gray-600">
                                            {"Wireframe"}
                                        </p>
                                    </span>
                                </span>
                                <span className="d-tag grow flex gap-5 lg:gap-5 items-center transition-all duration-300 p-3 rounded-lg">
                                    <span className="d-img-wrapper p-2 lg:p-2">
                                        <img src="images/toolkit/lucidchart.png" alt="Lucidchart" className="h-12 lg:h-12 w-auto rounded-xl object-cover" loading="lazy" />
                                    </span>
                                    <span className="flex flex-col">
                                        <h3 className="font-semibold text-gray-800">
                                            {"Lucidchart"}
                                        </h3>
                                        <p className="text-sm lg:text-sm text-gray-600">
                                            {" Process Planning "}
                                        </p>
                                    </span>
                                </span>
                            </div>
                        </div>
                        <div className="inspirations flex justify-center flex-col px-0 lg:px-5 pb-5 lg:pb-5 border-t-2 border-gray-300 pt-2 lg:pt-2">
                            <h2 className="text-xl lg:text-xl pt-2 lg:pt-2 pb-5 lg:pb-5 font-semibold text-gray-800">
                                {" Inspirations "}
                            </h2>
                            <div className="i-tag-group flex flex-wrap sm:flex-row gap-3 sm:gap-4">
                                <span className="i-tag-outer pinterest flex items-center rounded-full p-2 sm:p-3 relative overflow-hidden transition-all duration-300 flex-1 min-w-35">
                                    <span className="i-tag flex items-center rounded-full px-2 sm:px-3 relative flex-1 z-10">
                                        <span className="flex items-center justify-center rounded-full mr-3 sm:mr-4">
                                            <img src="images/toolkit/pinterest.png" alt="Pinterest" className="h-8 w-8 sm:h-10 sm:w-10 object-cover rounded-full" loading="lazy" />
                                        </span>
                                        <p className="text-sm sm:text-base font-medium text-gray-800">
                                            {"Pinterest"}
                                        </p>
                                    </span>
                                </span>
                                <span className="i-tag-outer dribbble flex items-center rounded-full p-2 sm:p-3 relative overflow-hidden transition-all duration-300 flex-1 min-w-35">
                                    <span className="i-tag flex items-center rounded-full px-2 sm:px-3 relative flex-1 z-10">
                                        <span className="flex items-center justify-center rounded-full mr-3 sm:mr-4">
                                            <img src="images/toolkit/dribbble.jpg" alt="Dribbble" className="h-8 w-8 sm:h-10 sm:w-10 object-cover rounded-full" loading="lazy" />
                                        </span>
                                        <p className="text-sm sm:text-base font-medium text-gray-800">
                                            {"Dribbble"}
                                        </p>
                                    </span>
                                </span>
                                <span className="i-tag-outer awwwards flex items-center rounded-full p-2 sm:p-3 relative overflow-hidden transition-all duration-300 flex-1 min-w-35">
                                    <span className="i-tag flex items-center rounded-full px-2 sm:px-3 relative flex-1 z-10">
                                        <span className="flex items-center justify-center rounded-full mr-3 sm:mr-4 bg-black">
                                            <img src="images/toolkit/w.png" alt="Awwwards" className="h-8 w-8 sm:h-10 sm:w-10 object-cover rounded-full" loading="lazy" />
                                        </span>
                                        <p className="text-sm sm:text-base font-medium text-gray-800">
                                            {"Awwwards"}
                                        </p>
                                    </span>
                                </span>
                                <span className="i-tag-outer wix flex items-center rounded-full p-2 sm:p-3 relative overflow-hidden transition-all duration-300 flex-1 min-w-35">
                                    <span className="i-tag flex items-center rounded-full px-2 sm:px-3 relative flex-1 z-10">
                                        <span className="flex items-center justify-center rounded-full mr-3 sm:mr-4">
                                            <img src="images/toolkit/wix.png" alt="Wix" className="h-8 w-8 sm:h-10 sm:w-10 object-cover rounded-full" loading="lazy" />
                                        </span>
                                        <p className="text-sm sm:text-base font-medium text-gray-800">
                                            {"Wix"}
                                        </p>
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="toolkit-bottom-right flex-1">
                        <div className="learning flex flex-col px-0 lg:px-5 pb-5 lg:pb-5">
                            <h2 className="text-xl lg:text-xl pt-2 lg:pt-2 pb-5 lg:pb-5 font-semibold text-gray-800">
                                {" Learning & Research "}
                            </h2>
                            <div className="lr-tag-group flex flex-col gap-2 lg:gap-2 grow p-2 lg:p-2">
                                <span className="lr-tag flex grow items-center justify-evenly bg-gray-200 p-2 lg:p-2 transition-all duration-300">
                                    <img src="images/toolkit/mdn.png" alt="MDN Web Docs" className="w-10 lg:w-10 h-auto" loading="lazy" />
                                    <h3 className="font-semibold text-gray-800">
                                        {"Mdn Web Docs"}
                                    </h3>
                                </span>
                                <span className="lr-tag flex grow items-center justify-evenly bg-gray-200 p-2 lg:p-2 transition-all duration-300">
                                    <img src="images/toolkit/w3schools.png" alt="W3Schools" className="w-10 lg:w-10 h-auto" loading="lazy" />
                                    <h3 className="font-semibold text-gray-800">
                                        {"W3Schools"}
                                    </h3>
                                </span>
                                <span className="lr-tag flex grow items-center justify-evenly bg-gray-200 p-2 lg:p-2 transition-all duration-300">
                                    <img src="images/toolkit/css-tricks.png" alt="CSS-Tricks" className="w-10 lg:w-10 h-auto" loading="lazy" />
                                    <h3 className="font-semibold text-gray-800">
                                        {"CSS-Tricks"}
                                    </h3>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
}
