import { useState } from "react";
import { validation } from "@/utils/validation";
import { useRouter } from "next/navigation";

export const useForm = () => {
    const [state, setState] = useState({
        name: "",
        password: "",
        confirmPassword: "",
        email: ""
    });

    const [error, setError] = useState({
        name: "",
        password: "",
        confirmPassword: "",
        email: ""
    });

    const router = useRouter();

    const handleSubmit = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        const vlaidate = validation(state);
        setError(vlaidate);
        if(state) localStorage.setItem("user", JSON.stringify(state));
        if(vlaidate) router.push("/profile")
    }
    
    const handleChange = (e: {
        persist(): unknown; target: { name: string; value: string; }; 
    }) => {
        e.persist()
        setState(state => ({ ...state, [e.target.name]: e.target.value }));
    }

    return [state, handleChange, handleSubmit, error]
}