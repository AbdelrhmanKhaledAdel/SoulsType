export const validation = (valuse : { name:  string; password: string; email: string; confirmPassword: string }) => {
  const vlaidate = {
    name: "",
    password: "",
    confirmPassword: "",
    email: ""
  };
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!(valuse.name ?? "").trim()) vlaidate.name = "Name is required";
  if (!valuse.password) vlaidate.password = "Password is required";
  if (!(valuse.email ?? "").trim()) vlaidate.email = "Email is required";
  if (!valuse.confirmPassword) vlaidate.confirmPassword = "Please confirm your password";

  if ((valuse.name ?? "").trim().length < 3) vlaidate.name = "Name must be at least 3 characters";
  if (!emailRegex.test(valuse.email ?? "")) vlaidate.email = "Please enter a valid email";

  if ((valuse.password ?? "").length < 8) vlaidate.password = "Password must be at least 8 characters";
  if (!/[A-Z]/.test(valuse.password)) vlaidate.password = "At least one uppercase letter is required";
  if (!/[a-z]/.test(valuse.password)) vlaidate.password = "At least one lowercase letter is required";
  if (!/[0-9]/.test(valuse.password)) vlaidate.password = "At least one number is required";

  if (valuse.password !== valuse.confirmPassword) vlaidate.confirmPassword = "Passwords do not match";

  return vlaidate
}
