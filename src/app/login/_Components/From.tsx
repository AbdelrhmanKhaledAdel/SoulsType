"use client";
import { useForm } from "@/hooks/useForm";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type value = {name: string; email: string; password: string; confirmPassword: string}
type error = {name: string; email: string; password: string; confirmPassword: string};

const Form = () => {
    const [values, handleChange, handleSubmit, error] = useForm() as unknown as [value, () => void, () => void, error];
    const [showPassword, setShowPassword] = useState(false)

    return (
        <form className="flex flex-col gap-5 justify-between" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1.5">
                <h3 className=" font-medium">Email :</h3>
                <input type="email" name="email" value={values.email} onChange={handleChange} className={`bg-background pt-2 pb-2 pl-3 pr-3 font-medium rounded-md border border-transparent outline-none ${error.email !== "" ? "border-red-700!":""}`} />
                {error.email !== "" ? <p className="text-red-600">{error.email}</p> : ""}
            </div>
            <div className="flex flex-col gap-1.5">
                <div className="flex flex-col gap-1.5 relative">
                    <h3 className=" font-medium">Password :</h3>
                    <input type={showPassword ? "text" : "password"} name="password" value={values.password} onChange={handleChange} className={`bg-background pt-2 pb-2 pl-3 pr-3 font-medium rounded-md border border-transparent outline-none ${error.password !== "" ? "border-red-700!":""}`} />
                    <div className="absolute top-[54%] right-1.75 cursor-pointer" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <EyeOff /> : <Eye />}
                    </div>
                </div>
                {error.password !== "" ? <p className="text-red-600">{error.password}</p> : ""}
            </div>
            <div className="text-center">
                <button className="p-1.5 font-semibold w-full rounded-md border-none outline-none text-white bg-main hover:shadow-md hover:bg-main/80 duration-300 cursor-pointer">Login</button>
                <p className="mt-2">Don&apos;t have an account? <Link href="/rigester" className="font-medium text-[#192060] hover:underline duration-300">Register</Link></p>
            </div>
        </form>
    )
}

export default Form;