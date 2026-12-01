import Icon from "./Icon";
import ServiceIcon from "./ServiceIcon";

export default function ServiceCard({ service, variant }) {
    const isDesign = variant === "design";

    return (
        <div className={isDesign
            ? "service-group flex items-center p-4 rounded-lg transition-all duration-300 hover-lift"
            : "service-item flex items-start p-4 mb-6 rounded-lg transition-all duration-300 neu-raised hover-lift"}>
            {isDesign ? <ServiceIcon name={service.icon} /> : (
                <Icon name={service.icon} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mr-4 text-gray-800 text-shadow-soft" />
            )}
            <div className={isDesign ? "flex flex-col" : "service-content flex-1"}>
                <h3 className={isDesign ? "text-lg font-semibold mb-2 text-gray-800" : "text-lg font-semibold mb-2 text-shadow-soft"}>
                    {service.title}
                </h3>
                <p className={isDesign ? "text-sm text-gray-800 text-shadow-soft" : "text-sm text-shadow-soft"}>{service.description}</p>
            </div>
        </div>
    );
}
