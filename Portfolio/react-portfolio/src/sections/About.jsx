import Icon from "../components/Icon";

export default function About() {
    return (
        <>
            <div className="profile-card mx-auto flex w-full max-w-xl flex-col rounded-xl p-4 sm:p-6 shadow-lg">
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
                        <a href="https://www.facebook.com/jeric.delacruz.18294" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-icon social-facebook">
                            <Icon name="Facebook" className="" />
                        </a>
                        <a href="https://www.instagram.com/hiro.deecee/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-icon social-instagram">
                            <Icon name="Instagram" className="" />
                        </a>
                        <a href="https://github.com/Je-ric" target="_blank" rel="noopener noreferrer" aria-label="Github" className="social-icon social-github">
                            <Icon name="Github" className="" />
                        </a>
                        <a href="mailto:delacruz.jeric.j@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Gmail" className="social-icon social-gmail">
                            <Icon name="Mail" className="" />
                        </a>
                        <a href="https://www.linkedin.com/in/jeric-dela-cruz-34078340b" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="social-icon social-linkedin">
                            <Icon name="LinkedIn" />
                        </a>
                        <a href="https://codepen.io/Je-richiro" target="_blank" rel="noopener noreferrer" aria-label="CodePen" title="CodePen" className="social-icon social-codepen">
                            <Icon name="CodePen" />
                        </a>
                        <a href="https://t.me/H1ROO" target="_blank" rel="noopener noreferrer" aria-label="Telegram" title="Telegram" className="social-icon social-telegram">
                            <Icon name="Telegram" />
                        </a>
                        <a href="https://youtube.com/@Je-richiro" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube" className="social-icon social-youtube">
                            <Icon name="YouTube" />
                        </a>
                        <a href="https://discordapp.com/users/848111406598455317" target="_blank" rel="noopener noreferrer" aria-label="Discord" title="Discord" className="social-icon social-discord">
                            <Icon name="Discord" />
                        </a>
                    </div>
                </div>
            </div>

        </>
    );
}
