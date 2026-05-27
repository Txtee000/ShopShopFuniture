"use client"
import { Prompt } from 'next/font/google';
import { TopSellButton } from "@/features/homepage/components/top_sell_button";

import { useEffect, useState } from 'react';
import { getTopSellingProducts } from '@/services/productService';
import { getFavorites, isFavorite } from '@/services/favoriteService';




const prompt = Prompt({
  weight: ['400','700'],
  subsets: ['latin'],
})

type TopSellingProduct = {
    product_id: string;
    product_name: string;
    product_slug: string;
    product_rating: number;
    product_status: string;
    product_var_id: string;
    color: string;
    product_var_price: number;
    isFavorite?: boolean; // จะนำข้อมูล data from table favorite มาใส่ที่หลัง
    
};
type Favorite = {
  product_id: string;
};


export function TopSell(){
    const [topSellingProducts, setTopSellingProducts] = useState<TopSellingProduct[]>([]);

    
    

    useEffect(() => {
        async function fetchTopSellingProducts(){
            const products = await getTopSellingProducts();
            const favorites: Favorite[] = await getFavorites();

            // change to set เพื่อง่ายต่อการเช็ก (.has)
            const favoriteSet = new Set(
                favorites.map((favorite) => favorite.product_id)
            );

            const productsWithFavorite = products.map((product: TopSellingProduct) => ({
                ...product,
                isFavorite: favoriteSet.has(product.product_id),
            }));

            setTopSellingProducts(productsWithFavorite);
        }
        fetchTopSellingProducts();
    }, []);

    

    return(
        <div className="w-full ">
            <div className="mx-auto my-10 flex w-full max-w-[1400px] items-center gap-6 px-4">
                <div className="h-[2px] flex-1 bg-gray-400"></div>

                    <h2 className={`shrink-0 text-[clamp(28px,4vw,40px)] font-bold text-(--foreground) ${prompt.className}`}>
                        สินค้าขายดี
                    </h2>

                <div className="h-[2px] flex-1 bg-gray-400"></div>
            </div>
            <div className='w-full h-full flex justify-center'>
                <div className=' grid grid-cols-2 min-[900px]:grid-cols-3 min-[1040px]:grid-cols-4 min-[1240px]:grid-cols-5 gap-x-8 gap-y-8 '>

                    {topSellingProducts.map((topSellingProduct) => {

                        return(
                            <TopSellButton
                                key={topSellingProduct.product_id}
                                productId={topSellingProduct.product_id}
                                name={topSellingProduct.product_name}
                                color={topSellingProduct.color}
                                navigate=""
                                price={topSellingProduct.product_var_price}
                                favorite={topSellingProduct.isFavorite ?? false}
                                rate={topSellingProduct.product_rating}
                            />
                        );
                    })}

                </div>
            </div>
        </div>
    );
}
