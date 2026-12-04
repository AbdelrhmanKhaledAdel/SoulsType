import { useState } from "react";

export const useForm = () => {
    const [state, setState] = useState({});

    const handleSubmit = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        console.log(state);
        
    }
    
    const handleChange = (e: {
        persist(): unknown; target: { name: string; value: string; }; 
    }) => {
        e.persist()
        setState(state => ({ ...state, [e.target.name]: e.target.value }));
    }

    return [state, handleChange, handleSubmit]
}