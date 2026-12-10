
"use client"
import { Bebas_Neue } from "next/font/google";
import { Keyboard, User } from "lucide-react";
import Link from "next/link";
import ThemeButton from "@/Components/Header/_Components/ThemeButton";
import { useEffect, useState } from "react";
import Image from "next/image";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
});



function Header() {
  const [isFixed, setIsFixed] = useState(false);
  const [user, setUser] = useState("{}");

  useEffect(() => {
    const storedUser = window.localStorage.getItem("user");

    if (storedUser) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const links = [
    {
      id: crypto.randomUUID(),
      title: "Home",
      link: "/"
    },
    {
      id: crypto.randomUUID(),
      title: "About Us",
      link: "/about"
    },
  ]
  
  useEffect(() => {
    const handleScroll = () => setIsFixed(window.scrollY > 240);
    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    return() => {
      window.removeEventListener("scroll", handleScroll)
    }
  },[])

  return (
    <header className={`bg-main flex justify-between w-full z-20 ${isFixed ? "fixed top-0 left-0 ":""}`}>
      <div className="css items-center justify-between flex pt-2! pb-2!">
        <div className="flex items-center gap-2">
          <div className="text-white text-2xl font-bold">
            <Link href="/"><h1 className={`${bebas.className} flex items-center gap-1`}><Keyboard />Souls <span className="text-[#f7b722]">Type</span></h1></Link>
          </div>
          <ul className="text-white flex items-center max-[500px]:hidden">
            {
              links.map(x => (
                <li key={x.id} className="hover:underline duration-300 px-3 py-2">
                  <Link href={x.link}>{x.title}</Link>
                </li>
              ))
            }
          </ul>
        </div>
        <div className="flex items-center gap-2 text-white">
          <ThemeButton />
          {
            user === "{}" ?
            <div className="flex gap-1 border-l border-l-gray-700">
              <div className="w-9 h-9 rounded-full border-2 border-[#f7b722] ml-2">
                <Link href="/profile">  
                  <Image src="/avatar.png" alt="" width={2000} height={2000} />
                </Link>
              </div>
              <button className="p-1.5 font-semibold rounded-md border-none outline-none ml-2 text-white bg-red-700 hover:shadow-md hover:bg-red-700/80 duration-300 cursor-pointer" >Logout</button>
            </div>
            :
            <div className="flex gap-1 border-l border-l-gray-700">
              <User />
              <Link className="hover:underline duration-300" href="/login">Login</Link>
              |
              <Link className="hover:underline duration-300" href="/rigester" >Rigester</Link>
            </div>
          }
        </div>
      </div>
    </header>
  )
}

export default Header