import { loginAccount } from "@/services/authService";
import type { FormEvent } from "react";

type SubmitFormParams = {
  event: FormEvent<HTMLFormElement>;
  email: string;
  password: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  setPassword: React.Dispatch<React.SetStateAction<string>>;
};

export async function submitForm({
  event,
  email,
  password,
  setEmail,
  setPassword,  
}: SubmitFormParams) {
  event.preventDefault();

  //validate
  if (!email || !password) {
    alert("Email and password are required");
    return false;
  }

  const user = await loginAccount({
      email,
      password,
    });
  
    if (!user) {
      console.error("Login failed");
      return false;
    }

    clearData(setEmail, setPassword);
    return true;
}

function clearData(setEmail: React.Dispatch<React.SetStateAction<string>>, setPassword: React.Dispatch<React.SetStateAction<string>>) {
    setEmail("");
    setPassword("");    
}
