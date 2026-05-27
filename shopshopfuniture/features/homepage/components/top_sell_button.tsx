"use client"
import { addFavorite, removeFavorite } from '@/services/favoriteService';
import { Prompt } from 'next/font/google' 
import { useEffect, useState } from 'react';


const prompt = Prompt({
  weight: ['400','700'],
  subsets: ['latin'],
})


type Item = {
    productId: string;
    name: string;
    navigate: string;
    rate: number;
    price: number;
    favorite: boolean
    color: string;

}

export function TopSellButton({productId, name, navigate, price, rate, favorite, color} : Item){
    const [isFavorite, setIsFavorite] = useState(favorite);
    const [isLoading, setIsLoading] = useState(false);

    async function onClickFavorite() {
    if (isLoading) return;

        try {
        setIsLoading(true);

        if (isFavorite) {
            await removeFavorite(productId);
            setIsFavorite(false);
        } else {
            await addFavorite(productId);
            setIsFavorite(true);
        }
        } catch (error) {
            console.error("Favorite error:", error);
        } finally {
            setIsLoading(false);
        }
    }
    
    return(
        
        <div className='relative w-[220px]'>
            <button onClick={onClickFavorite} disabled={isLoading} className='absolute top-4 left-44 '>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={`size-7 ${isFavorite ? "fill-red-500" : "fill-gray-500"}`}>
                    <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
                </svg>

            </button>
            <div className=" w-[220px] shadow-[4px_4px_8px_rgb(0_0_0/_0.2)] rounded-[16px] hover:border-[2px] hover:rounded-[17px] hover:border-gray-500  duration-100">
                <div className='bg-gray-300 w-full h-[220px] rounded-[16px]'></div>
                <div className='p-4 w-[90%]'>
                    <div className={`text-(--font) text-[16px] text-left mb-1  ${prompt.className}`}>{name}</div>
                    <div className={`text-[14px] text-gray-400 ${prompt.className}`}>{color}</div>
                    <div className='text-left mb-1 '>star</div>
                    <div className={` text-(--font) text-left mb-1 ${prompt.className} `}>{price} ฿</div>
                </div>
            </div>
        </div> 
    );
}