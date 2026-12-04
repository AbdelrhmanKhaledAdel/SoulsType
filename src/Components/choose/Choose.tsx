import { Bebas_Neue } from "next/font/google";
import { ReactNode } from "react";


const bebas = Bebas_Neue({
    weight: "400",
    subsets: ["latin"],
});

function Choose({ data, title, text }
    :
    { data: { id: string | number; icon: ReactNode; title: string; description: string }[], title: string, text: string }) {

    return (
        <div className="css flex-col gap-2">
            <h2 className={`text-main text-center text-3xl font-extrabold ${bebas.className}`}>{title}</h2>
            <p className="text-gray-500 max-[700px]:text-[16px] text-center">{text}</p>
            <div className="grid grid-cols-4 max-[700px]:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 pt-12 gap-4 mt-3">
                {data.map((item) => (
                    <div className="bg-white dark:bg-[#161B22] py-3 px-4 rounded-md" key={item.id}>
                        <h3 className={`text-[18px] font-bold flex items-center text-main ${bebas.className}`}>{item.icon} {item.title}</h3>
                        <p className="text-gray-500 mt-2">{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Choose;
