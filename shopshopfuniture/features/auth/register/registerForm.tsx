'use client'
import { Inter } from 'next/font/google'
import Input from '@/features/auth/components/Input'
import PasswordInput from '@/features/auth/components/passwordInput'
import { useState } from 'react'
import {submitForm} from './submitRegisterForm'
import Link from "next/link";
import { useRouter } from 'next/navigation';


const inter = Inter({
  weight: ['400','700'],
  subsets: ['latin'],
})

export default function RegisterForm(){

    const router = useRouter();

    const [username, setUsername] = useState("");
    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [isLoading, setIsLoading] = useState(false);


    async function onClickSubmit(event: React.FormEvent<HTMLFormElement>) {
  try {
    setIsLoading(true);

    const status = await submitForm({
      event,
      username,
      firstname,
      lastname,
      email,
      phone,
      password,
      confirmPassword,
      setEmail,
      setPassword,
      setUsername,
      setFirstname,
      setLastname,
      setPhone,
      setConfirmPassword,
    });

    if (status) {
      router.push("/homepage");
    } else {
      alert("Registration failed. Please try again.");
    }

  } catch (error) {
    console.error("Error occurred:", error);
    alert("Something went wrong. Please try again.");
  } finally {
    setIsLoading(false);
  }
}


    return(
        <div className="w-full h-full flex flex-col justify-center items-center">
            <form
                className="w-[60%]"

                onSubmit={(event) => onClickSubmit(event)}
            >
                <div className={`${inter.className} text-center text-[clamp(24px,4vw,48px)] font-[700] text-[var(--foreground)] text-shadow-[4px_4px_4px_rgb(0_0_0/_0.3)]`}>
                    REGISTER
                </div>
                <div className='w-full flex flex-col justify-center mt-[10px]'>
                    <Input label='Username' type='text' minLength={3} maxLength={20} value={username} setValue={setUsername} placeholder='Enter your username'  />
                </div>
                <div className='w-full flex flex-col justify-center mt-[8px]'>
                    <Input label='Firstname' type='text' value={firstname} setValue={setFirstname} placeholder='Enter your Firstname'  />
                </div>
                <div className='w-full flex flex-col justify-center  mt-[8px]'>
                    <Input label='Lastname' type='text' value={lastname} setValue={setLastname} placeholder='Enter your Lastname'  />
                </div>
                <div className='w-full flex flex-col justify-center  mt-[8px]'>
                    <Input label='Email' type='email' value={email} setValue={setEmail} placeholder='Enter your email'  />
                </div>
                <div className='w-full flex flex-col justify-center  mt-[8px]'>
                    <Input label='Phone' type='text' minLength={10} maxLength={10} value={phone} setValue={setPhone} placeholder='Enter your phone'  />
                </div>
                <div className='w-full flex flex-col justify-center  mt-[8px]'>
                    <PasswordInput label='Password' minLength={8} maxLength={20} value={password} setValue={setPassword} placeholder='Enter your password' />
                </div>
                <div className='w-full flex flex-col justify-center  mt-[8px]'>
                    <PasswordInput label='Confirm Password' minLength={8} maxLength={20} value={confirmPassword} setValue={setConfirmPassword} placeholder='Confirm your password' />
                </div>
                <div className={`w-full flex flex-col justify-center mt-[40px] rounded-[8px] active:shadow-none ${isLoading ? "shadow-none" : "shadow-[4px_4px_4px_rgb(0_0_0/_0.3)]"}`}>
                    <button type='submit' className={` w-[100%] h-[48px] rounded-[8px] text-[24px]  hover:bg-red-300 hover:text-white duration-150 ${isLoading ? "cursor-progress bg-red-300" : "cursor-pointer bg-white"}`} disabled={isLoading}>
                        {
                            isLoading ? 
                            <div
                                className="
                                    w-6 h-6
                                    border-3 border-white border-t-transparent
                                    rounded-full
                                    animate-spin
                                    items-center
                                    justify-center
                                    mx-auto
                                "
                            /> : "Register"
                        }
                    </button>
                </div>
            </form>
            <div className='relative top-4 '>
                <div>--<Link href="/login"><button className='text-[#464646] ml-2 mr-2 hover:underline'>Login</button></Link>--</div>

            </div>
        </div>
    );
}
