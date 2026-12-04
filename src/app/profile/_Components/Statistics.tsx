import { Timer } from "lucide-react"

function Statistics() {
    const statistics = [
        {
            id: 1,
            icon: <Timer className="text-purple-500" />,
            span: "Practice Time",
            h1: "2h 35m",
            title: "Total typing time",
            color: "#ad46ff"
        },
        {
            id: 2,
            icon: <Timer className="text-purple-500" />,
            span: "Practice Time",
            h1: "2h 35m",
            title: "Total typing time",
            color: "#ad46ff"
        },
        {
            id: 3,
            icon: <Timer className="text-purple-500" />,
            span: "Practice Time",
            h1: "2h 35m",
            title: "Total typing time",
            color: "#ad46ff"
        },
        {
            id: 4,
            icon: <Timer className="text-purple-500" />,
            span: "Practice Time",
            h1: "2h 35m",
            title: "Total typing time",
            color: "#ad46ff"
        },
    ]

    return (
    <div className="w-full grid gap-4 grid-cols-2 max-[550px]:grid-cols-1">
        {
            statistics.map(x => (
                <div className="bg-background border border-gray-400 py-3 px-5 rounded-md w-full" key={x.id}>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">{x.span}</span>
                        {x.icon}
                    </div>
                    <h1 className="text-main font-black text-right text-2xl">{x.h1}</h1>
                    <span className="text-right text-sm text-gray-400 block w-full">{x.title}</span>
                </div>
            ))
        }

    </div>
    )
}

export default Statistics