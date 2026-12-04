
export const validateName = (name: { trim: () => { (): unknown; new(): unknown; length: number; }; }) => {
  if (!name.trim()) return "Name is required";
  if (name.trim().length < 3)
    return "Name must be at least 3 characters";

  return "";
};

export const validateEmail = (email: string) => {
  if (!email.trim()) return "Email is required";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email))
    return "Please enter a valid email";

  return "";
};
  
export const validatePassword = (password: string) => {
  if (!password) return "Password is required";

  if (password.length < 8)
    return "Password must be at least 8 characters";

  if (!/[A-Z]/.test(password))
    return "At least one uppercase letter is required";

  if (!/[a-z]/.test(password))
    return "At least one lowercase letter is required";

  if (!/[0-9]/.test(password))
    return "At least one number is required";

  return "";
};

export const validateConfirmPassword = (
  password: unknown,
  confirmPassword: unknown
) => {
  if (!confirmPassword)
    return "Please confirm your password";

  if (password !== confirmPassword)
    return "Passwords do not match";

  return "";
};
