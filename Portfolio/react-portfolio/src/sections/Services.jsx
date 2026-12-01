import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";

export default function Services() {
    return (
        <>
            <div id="service-container" className="flex flex-col lg:flex-row gap-8">
                <div className="service-left flex-3 border-r-0 lg:border-r-2 border-gray-300 flex flex-col justify-between">
                    <p className="text-base p-8 text-shadow-soft">
                        {" These services reflect my growing abilities in web development, as I continue to refine and expand my skills. I am dedicated to delivering thoughtful and functional web solutions. "}
                    </p>
                    <div className="whatido flex flex-wrap justify-center sm:justify-between items-center border-y-2 border-gray-300 py-4 px-4 lg:px-6 ext-center sm:text-left text-embossed">
                        <span className="font-bold text-2xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight text-gray-800 tracking-widest">
                            {"WHAT I DO?"}
                        </span>
                        <span className="v1 font-bold text-2xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight tracking-widest text-outlined">
                            {"WHAT I DO?"}
                        </span>
                    </div>
                    <div className="space-y-6 m-6">
                        {services.design.map(service => (
                            <ServiceCard key={service.title} service={service} variant="design" />
                        ))}
                    </div>
                </div>
                <div className="middle-right flex items-start lg:items-stretch flex-2 w-full">
                    <div className="service-middle flex shrink-0 self-stretch justify-center items-center py-4 pr-8">
                        <div className="services-title v2 text-gray-200 text-center font-extrabold uppercase tracking-[0.4em] text-4xl md:text-5xl lg:text-6xl leading-none text-embossed">
                            {" SERVICES "}
                        </div>
                    </div>
                    <div className="service-right flex-1">
                        <div className="space-y-6">
                            {services.development.map(service => (
                            <ServiceCard key={service.title} service={service} variant="development" />
                        ))}
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
}
