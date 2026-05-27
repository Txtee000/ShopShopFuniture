'use client'
import { Inter } from 'next/font/google'
import Input from '@/features/auth/components/Input'
import PasswordInput from '@/features/auth/components/passwordInput'
import { useState } from 'react'
import {submitForm} from './submitLoginForm'
import Link from "next/link";
import { useRouter } from 'next/dist/client/components/navigation'


const inter = Inter({
  weight: ['400','700'],
  subsets: ['latin'],
})

export default function LoginForm(){

    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);


    async function onClickSubmit(event: React.FormEvent<HTMLFormElement>) {
        setIsLoading(true);
        try {
            const status = await submitForm({
                event,
                email,
                password,
                setEmail,
                setPassword,
            });
            if (status) {
                router.push("/homepage");
            } else {
                alert("Login failed. Please try again.");
            }

        } catch (error) {
            console.error("Error occurred:", error);
            alert("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }

    return(
        <div className="w-full h-full flex flex-col justify-center items-center ">
            <form 
                className="w-[60%]"
                onSubmit={(event) => onClickSubmit(event)}
            >   
                <div className={`${inter.className} text-center text-[clamp(24px,4vw,48px)] font-[700] text-[var(--foreground)] text-shadow-[4px_4px_4px_rgb(0_0_0/_0.3)]`}>
                    LOGIN
                </div>
                <div className='w-full flex flex-col justify-center mt-[20px]'>
                    <Input label='Email' type='email' value={email} setValue={setEmail} placeholder='Enter your email'  />
                </div>
                <div className='w-full flex flex-col justify-center mt-[20px]'>
                    <PasswordInput label='Password' value={password} setValue={setPassword} placeholder='Enter your password' />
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
                            /> : "Login"
                        }
                    </button>
                </div>
            </form>
            <div className='relative top-4 '>
                <div>--<Link href="/register"><button className='text-[#464646] ml-2 mr-2 hover:underline'>Register</button></Link>--</div>

            </div>
        </div>
    );
}
