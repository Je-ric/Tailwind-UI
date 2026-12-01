export default function SectionHeading({ children, className = "" }) {
    return <h2 className={`text-xl pb-5 font-semibold text-gray-800 ${className}`}>{children}</h2>;
}
