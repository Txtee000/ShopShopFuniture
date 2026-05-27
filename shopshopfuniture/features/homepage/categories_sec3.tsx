"use client"
import { Prompt } from 'next/font/google';
import { CategoryButton } from "@/features/homepage/components/category_button";




const prompt = Prompt({
  weight: ['400','700'],
  subsets: ['latin'],
})



export function Categories(){
    return(
        <div className="w-full ">
            <div className="mx-auto my-10 flex w-full max-w-[1400px] items-center gap-6 px-4">
                <div className="h-[2px] flex-1 bg-gray-400"></div>

                    <h2 className={`shrink-0 text-[clamp(28px,4vw,40px)] font-bold text-(--foreground) ${prompt.className}`}>
                        หมวดหมู่สินค้า
                    </h2>

                <div className="h-[2px] flex-1 bg-gray-400"></div>
            </div>
            <div className="mx-auto w-full max-w-[1200px] px-4 flex justify-center">
            {/* <div className='w-full flex justify-center '> */}

                <div className=' grid grid-cols-3 min-[750px]:grid-cols-4 min-[1240px]:grid-cols-5 gap-4 min-[1025px]:gap-8'>
                    <CategoryButton name="ตู้เสื้อผ้า" navigate="" />
                    <CategoryButton name="ของตกแต่งบ้าน" navigate="" />
                    <CategoryButton name="โต๊ะ" navigate="" />
                    <CategoryButton name="เก้าอี้" navigate="" />
                    <CategoryButton name="โซฟา" navigate="" />
                    <CategoryButton name="เฟอร์นิเจอร์ห้องครัว" navigate="" />
                    <CategoryButton name="โคมไฟ" navigate="" />
                    <CategoryButton name="ตู้และชั้นวางของ" navigate="" />
                    <CategoryButton name="เตียงนอน" navigate="" />
                </div>
            </div>
        </div>
    );
}