const itemStyles = {
    productivity: {
        card: "p-tag neu-surface hover-lift flex items-center gap-4 rounded-2xl p-4 transition-all duration-300",
        frame: "p-img-wrapper neu-inset rounded-full p-2",
        image: "h-12 w-12 object-cover",
        title: "font-bold text-gray-800"
    },
    design: {
        card: "d-tag neu-surface hover-lift flex grow items-center gap-5 rounded-lg p-3 transition-all duration-300",
        frame: "d-img-wrapper p-2",
        image: "h-12 w-auto rounded-xl object-cover",
        title: "font-semibold text-gray-800"
    }
};

export default function ToolkitItem({ item, variant }) {
    if (variant === "versionControl") {
        return (
            <span className="v-tag neu-surface hover-lift relative overflow-hidden rounded-2xl p-6 text-center transition-all duration-300">
                <img src={item.image} alt={item.alt} className="w-10 mb-2 mx-auto" loading="lazy" />
                <span className="block">
                    <h3 className="mb-1 font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                </span>
            </span>
        );
    }

    const styles = itemStyles[variant];
    if (!styles) throw new Error(`Unknown toolkit item variant: ${variant}`);

    return (
        <span className={styles.card}>
            <span className={styles.frame}>
                <img src={item.image} alt={item.alt} className={styles.image} loading="lazy" />
            </span>
            <span className="flex flex-col">
                <h3 className={styles.title}>{item.name}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
            </span>
        </span>
    );
}
