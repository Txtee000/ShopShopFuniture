"use client"
import { Prompt } from 'next/font/google'


const prompt = Prompt({
  weight: ['400','700'],
  subsets: ['latin'],
})


type category = {
    name: string;
    navigate: string;
}

export function CategoryButton({name, navigate} : category){
    return(
        <a href={navigate} className='w-[160px] h-[160px] min-[1025px]:w-[200px] min-[1025px]:h-[200px]'>
            <button className=" bg-white h-[160px] w-[160px] min-[1025px]:h-[200px] min-[1025px]:w-[200px] border border-(--font) rounded-[4px] shadow-[4px_4px_8px_rgb(0_0_0/_0.2)] hover:border-[2px] duration-100">
                <div className={`h-full w-full text-(--font) text-[14px]  min-[1025px]:text-[18px] ${prompt.className} flex justify-center items-end pb-[10px] `}>{name}</div>
            </button>
        </a>

        
    );
}