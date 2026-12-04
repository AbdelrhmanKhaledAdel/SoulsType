"use client";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "@/hooks/useForm";
import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
} from "../../../utils/validation";

type value = {name: string; email: string; password: string}

const Form = () => {
    const [values, handleChange, handleSubmit] = useForm() as [value, () => void, () => void];
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);


    return (
        <form className="flex flex-col gap-5 justify-between" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1.5">
                <h3 className="font-medium">User Name :</h3>
                <input type="text" name="name" value={values.name || ""} onChange={handleChange} className="bg-background pt-2 pb-2 pl-3 pr-3 font-medium rounded-md border-none outline-none" />
                {/* <p className="text-red-600">{errors.name}</p> */}
            </div>
            <div className="flex flex-col gap-1.5">
                <h3 className="font-medium">Email :</h3>
                <input type="email" name="email" value={values.email || ""} onChange={handleChange} className="bg-background pt-2 pb-2 pl-3 pr-3 font-medium rounded-md border-none outline-none" />
            </div>
            <div className="flex flex-col gap-1.5 relative">
                <h3 className="font-medium">Password :</h3>
                <input type={showPassword ? "text" : "password"} name="password" value={values.password || ""} onChange={handleChange} className="bg-background pt-2 pb-2 pl-3 pr-3 font-medium rounded-md border-none outline-none" />
                <div className="absolute top-[54%] right-1.75 cursor-pointer" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff /> : <Eye />}
                </div>
            </div>
            <div className="flex flex-col gap-1.5 relative">
                <h3 className="font-medium">Confirm Password :</h3>
                <input type={showConfirmPassword ? "text" : "password"} className="bg-background pt-2 pb-2 pl-3 pr-3 font-medium rounded-md border-none outline-none" />
                <div className="absolute top-[54%] right-1.75 cursor-pointer" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? <EyeOff /> : <Eye />}
                </div>
            </div>
            <div className="text-center">
                <button className="p-1.5 font-semibold w-full rounded-md border-none outline-none text-white bg-main hover:shadow-md hover:bg-main/80 duration-300 cursor-pointer">Rigester</button>
                <p className="mt-2">Already have an account? <Link href="/login" className="font-medium text-[#192060] hover:underline duration-300">Login</Link></p>
            </div>
        </form>
    )
}

export default Form;