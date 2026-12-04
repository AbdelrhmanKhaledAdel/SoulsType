import Image from "next/image";
import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({
    weight: "400",
    subsets: ["latin"],
});

function Hero() {
    return (
        <div className="css flex items-center justify-between py-12 max-[900px]:flex-col-reverse bg-background-two">
            <div className="flex flex-col gap-2">
                <h1 className={`text-main font-bold text-4xl max-[500px]:text-center ${bebas.className}`}>About SoulsType</h1>
                <p className="text-gray-500 text-[16px] max-w-90 max-[500px]:text-center">SoulsType helps you improve your typing speed and accuracy through clean, distraction-free practice and detailed performance tracking.</p>
            </div>
            <div>
                <Image src="/about_1.svg" alt="" width={400} height={400} className="rounded-lg max-[800px]:w-full" />
            </div>
        </div>
    );
}

export default Hero;
