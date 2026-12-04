import { Bebas_Neue } from "next/font/google";
import Hero from "./_Components/Hero";
import Image from "next/image";
import Works from "@/Components/Works/Works";
import Choose from "@/Components/choose/Choose";
import { chooseAbout } from "@/data/data";

const bebas = Bebas_Neue({
    weight: "400",
    subsets: ["latin"],
});


function Profile() {
    return (
        <main>
            <Hero />
            <div className="css flex items-center justify-between py-12 max-[900px]:flex-col-reverse gap-4">
                <div>
                    <Image src="/about_2.webp" alt="" width={400} height={400} className="rounded-lg max-[500px]:w-full" />
                </div>
                <div className="flex flex-col gap-2">
                    <h1 className={`text-[#192060] font-bold text-4xl text-center ${bebas.className}`}>Our Story</h1>
                    <p className="text-gray-500 text-[16px] w-full max-w-100">
                        SoulsType was created to provide a modern and simple typing platform for students, developers, writers, and anyone looking to improve their typing skills. We focus on speed, accuracy, and continuous improvement.
                    </p>
                </div>
            </div>
            <div className="css flex items-center justify-between py-12 max-[900px]:flex-col-reverse bg-background-two">
                <div className="flex flex-col gap-2">
                    <h1 className={`text-main font-bold text-4xl text-center ${bebas.className}`}>Our Mission</h1>
                    <p className="text-gray-400 text-[16px] text-center w-full max-w-100">
                        Our mission is to make typing practice simple, enjoyable, and effective by providing real-time feedback and detailed statistics.
                    </p>
                </div>
                <div>
                    <Image src="/about_3.png" alt="" width={400} height={400} className="rounded-lg max-[500px]:w-full" />
                </div>
            </div>
            <Choose
                data={chooseAbout}
                title={"Our Values"}
                text={"The principles that guide everything we build"}
            />
            <Works />
        </main>
    );
}

export default Profile;