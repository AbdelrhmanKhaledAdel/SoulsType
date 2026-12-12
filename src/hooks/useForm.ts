/* eslint-disable @typescript-eslint/no-unused-vars */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { validation } from "@/utils/validation";

type FormState = {
  name: string;
  password: string;
  confirmPassword: string;
  email: string;
};

type FormErrors = Record<keyof FormState, string>;

const initialState: FormState = {
  name: "",
  password: "",
  confirmPassword: "",
  email: "",
};

const initialErrors: FormErrors = {
  name: "",
  password: "",
  confirmPassword: "",
  email: "",
};

export const useForm = () => {
  const [state, setState] = useState<FormState>(initialState);
  const [error, setError] = useState<FormErrors>(initialErrors);

  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = validation(state);
    setError(errors);

    const isValid = Object.values(errors).every(
      (message) => message === ""
    );

    if (!isValid) return;
    
    const { password, confirmPassword, ...user } = state;

    localStorage.setItem("user", JSON.stringify(user));

    router.push("/profile");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return {
    state,
    error,
    handleChange,
    handleSubmit,
  };
};
