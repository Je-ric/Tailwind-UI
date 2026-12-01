export default function EducationItem({ entry }) {
    return (
        <div className="timeline-item flex flex-col justify-between text-center h-95">
            <div className="circle-div flex justify-center items-center">
                <div className={`circle ${entry.id} w-37.5 h-37.5 rounded-full flex justify-center items-center relative transition-all duration-200 ease-in-out`}>
                    <div className="inner-circle w-27.5 h-27.5 rounded-full flex justify-center items-center relative z-10 border border-white">
                        <span className="font-bold text-center">{entry.label}</span>
                    </div>
                </div>
            </div>
            <div className="text-center">
                <p className="date border-t-2 border-b-2 border-[rgb(62,62,62)] text-sm text-[#666] mt-4 mb-5 leading-[1.6]">
                    {entry.period}
                </p>
                <ul className="list-inside text-left text-sm">
                    {entry.milestones.map(milestone => <li key={milestone}>{milestone}</li>)}
                </ul>
            </div>
            <p className="school-name text-center rounded-[20px] p-1 mb-1 mt-auto text-sm">{entry.school}</p>
        </div>
    );
}
