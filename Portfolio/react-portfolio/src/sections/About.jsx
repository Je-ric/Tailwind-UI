import { useState } from "react";
import Icon from "../components/Icon";
import SocialLink from "../components/SocialLink";
import { socialLinks } from "../data/social-links";

export default function About() {
    const [isExpanded, setIsExpanded] = useState(false);
    return (
        <>
            <div className="profile-card mx-auto flex w-full max-w-xl flex-col rounded-xl p-4 sm:p-6 shadow-lg" data-expanded={isExpanded}>
                <div className="profile-top">
                    <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-gray-800">
                        {"About Me"}
                    </h3>
                    <div className="profile mx-auto">
                        <div className="neumorphism-circle">
                            <div className="circle-image">
                                <div className="circle-again">
                                    <img src="images/profile/Baymax.jpeg" alt="Profile Picture" className="w-full h-full object-cover" loading="eager" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <h2 className="hi text-base sm:text-lg font-medium text-gray-800 leading-relaxed mt-2 sm:mt-4">
                        {"\n          Hi, I'm "}
                        <span className="highlight">
                            {"Jeric"}
                        </span>
                        {" a\n          "}
                        <span className="highlight">
                            {"Developer"}
                        </span>
                    </h2>
                </div>
                <button type="button" className="profile-toggle" aria-expanded={isExpanded}
                    aria-controls="profile-details" onClick={() => setIsExpanded(expanded => !expanded)}>
                    <span>{isExpanded ? "Hide profile details" : "Show profile details"}</span>
                    <Icon name="ChevronDown" />
                </button>
                <div id="profile-details" className="profile-details">
                    <div className="profile-mid mt-4 sm:mt-6">
                        <div className="profile-bullet-text">
                            <ul id="custom-list" className="space-y-2">
                                <li className="flex items-center text-xs sm:text-sm">
                                    <Icon name="Cake" className="text-base sm:text-lg mr-2 sm:mr-3" />
                                    <span className="info">
                                        {"09/22/2004"}
                                    </span>
                                </li>
                                <li className="flex items-center text-xs sm:text-sm">
                                    <Icon name="House" className="text-base sm:text-lg mr-2 sm:mr-3" />
                                    <span className="info">
                                        {"Science City of Munoz, Nueva Ecija, 3119"}
                                    </span>
                                </li>
                                <li className="flex items-center text-xs sm:text-sm">
                                    <Icon name="Phone" className="text-base sm:text-lg mr-2 sm:mr-3" />
                                    <span className="info">
                                        {"+63 975-880-6128"}
                                    </span>
                                </li>
                            </ul>
                        </div>
                        <div className="motto mt-2 sm:mt-4">
                            <p className="text-xs sm:text-sm text-center font-light text-gray-600 px-2">
                                {"\n            \"If I have something to do today, I will do it now. To do something else tomorrow.\"\n          "}
                            </p>
                        </div>
                    </div>
                    <div className="profile-bottom mt-4">
                        <p className="text-sm sm:text-base font-semibold mb-2">
                            {"Reach Me"}
                        </p>
                        <div className="profile-buttons flex flex-wrap justify-center gap-2">
                            {socialLinks.map(link => <SocialLink key={link.id} link={link} />)}
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
}
