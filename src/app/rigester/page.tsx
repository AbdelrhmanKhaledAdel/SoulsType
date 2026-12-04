import { Bebas_Neue } from "next/font/google";
import Form from "../rigester/_Components/Form";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
});

function page() {
  return (
    <main>
      <div className="flex items-center justify-center pt-28 h-fit pb-28">
        <div className="w-[320PX] h-fit flex flex-col justify-between p-6 shadow-md rounded-md bg-background-two">
          <h2 className={`text-center text-main text-4xl mb-5 font-bold ${bebas.className} dark:text-shadow-white `}>Rigester</h2>
          <Form />
        </div>
      </div>
    </main >
  )
}

export default page