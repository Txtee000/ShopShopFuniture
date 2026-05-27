
import type { FormEvent } from "react";
import {registerAccount} from "@/services/authService";



type SubmitFormParams = {
  event: FormEvent<HTMLFormElement>;
  username: string;
  firstname: string;
  lastname: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  setPassword: React.Dispatch<React.SetStateAction<string>>;
  setUsername: React.Dispatch<React.SetStateAction<string>>;
  setFirstname: React.Dispatch<React.SetStateAction<string>>;
  setLastname: React.Dispatch<React.SetStateAction<string>>;
  setPhone: React.Dispatch<React.SetStateAction<string>>;
  setConfirmPassword: React.Dispatch<React.SetStateAction<string>>;
};

export async function submitForm({
  event,
  email,
  password,
  username,
  firstname,
  lastname,
  phone,
  confirmPassword,
  setEmail,
  setPassword,
  setUsername,
  setFirstname,
  setLastname,
  setPhone,
  setConfirmPassword,
}: SubmitFormParams) {
  event.preventDefault();
  
  
  // validate
  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return false;
  }
  if (!email || !password || !username || !firstname || !lastname || !phone) {
    alert("Please fill in all fields");
    return false;
  }


  const user = await registerAccount({
    email,
    password,
    confirmPassword,
    username,
    firstname,
    lastname,
    phone,
  });



  if (!user) {
    console.error("Registration failed");
    return false;
  }
  
  clearData(setEmail, setPassword, setUsername, setFirstname, setLastname, setPhone, setConfirmPassword);
  return true;
  
}

function clearData(
  setEmail: React.Dispatch<React.SetStateAction<string>>, 
  setPassword: React.Dispatch<React.SetStateAction<string>>,
  setUsername: React.Dispatch<React.SetStateAction<string>>,
  setFirstname: React.Dispatch<React.SetStateAction<string>>,
  setLastname: React.Dispatch<React.SetStateAction<string>>,
  setPhone: React.Dispatch<React.SetStateAction<string>>,
  setConfirmPassword: React.Dispatch<React.SetStateAction<string>>,
) {
    
    setEmail("");
    setPassword("");  
    setUsername("");
    setFirstname("");
    setLastname("");
    setPhone("");
    setConfirmPassword("");
    
}