"use client"

import { Jaro } from 'next/font/google'
import { useEffect, useState, useRef,} from 'react';
import { getAccount, signOut } from '@/services/authService';
import { useRouter } from "next/navigation";

const jaro = Jaro({
  weight: ['400'],
  subsets: ['latin'],
})

type Account = {
  username: string;
  firstname?: string;
  lastname?: string;
  email?: string;
};


export default function Navbar() {
    const [favoriteCount, setFavoriteCount] = useState(0);
    const [cartCount, setCartCount] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const [account, setAccount] = useState<Account | null>(null);
    const [loading, setLoading] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            // ถ้ากล่องนี้มีอยู่ และสิ่งที่เราคลิก "ไม่ได้อยู่ข้างในกล่องนี้"
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                // ปิด dropdown
                setIsOpen(false);
            }
        }

        // ดักจับการคลิกทั้งหน้า
        document.addEventListener("mousedown", handleClickOutside);

        // cleanup ตอน component หายไป
        return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
         // fetch account data
        async function fetchAccount() {
            try {
                setLoading(true);
                const data = await getAccount();
                setAccount(data);
            } catch (error) {
                console.error("Error fetching account data:", error);
            } finally {
                
                setLoading(false);
            }
        }

        fetchAccount();

    },[]);

    async function handleSignout(){
        

        try{
            await signOut();
            setAccount(null);
            setIsOpen(false);
            router.push("/login");
            router.refresh();
        }
        catch (error){
            console.error("Sign out error:", error);
        }
    }

    //  useEffect(() => {
    //     // Fetch favorite count from API or state management
    //     const fetchFavoriteCount = async () => {
    //         // Simulate API call
    //         const count = await new Promise((resolve) => setTimeout(() => resolve(5), 1000));
    //         setFavoriteCount(count);
    //     };

    //     // Fetch cart count from API or state management
    //     const fetchCartCount = async () => {
    //         // Simulate API call
    //         const count = await new Promise((resolve) => setTimeout(() => resolve(3), 1000));
    //         setCartCount(count);
    //     };

    //     fetchFavoriteCount();
    //     fetchCartCount();
    // }, []);

  return (
    <div>
        {loading ? 
            <div className="w-full h-full flex items-center justify-center">
                <div className="w-6 h-6 border-3 border-black border-t-transparent rounded-full animate-spin mx-auto" />
            </div> : 
            <div>
                <div className='h-8 w-full bg-[color-mix(in_srgb,var(--foreground)_80%,black_20%)] '></div>
                <nav className={`w-full h-[104px] bg-(--primary-background) text-white flex items-center justify-between px-[40px]`}>
                    {/* logo */}
                    <div className={`text-lg font-bold leading-none ${jaro.className} flex flex-col`}>
                        <div className='min-[790px]:text-[48px] text-[32px] text-(--foreground) leading-none'>ShopShop</div>
                        <div className='min-[790px]:text-[16px] text-[12px] text-(--foreground)'>Furniture</div>
                    </div>
                    {/* search bar */}
                    <div className='w-[50%] mx-8'>
                        
                        <input
                            type="text"
                            placeholder="Search for products..."
                            className="px-4 py-2 w-full rounded-[100px] bg-white border boder-(--font) text-(--font) focus:outline-none focus:ring-1 focus:ring-(--accent)"
                        />
                    </div>
                    {/* navigation links */}
                    <div className="flex space-x-10 items-center leading-none">
                        <div className=" text-[#FF6060] underline text-[16px]">Home</div>

                        <a href="/promotion" className="hover:text-[#FF6060] hover:font-[600] text-(--foreground) text-[16px]">Promotion</a>
                        
                        <div>
                            <div className='bg-(--foreground) flex items-center justify-center w-4 h-4 rounded-[100px] absolute right-[194px] top-[64px]'>
                                <span className='text-[10px] text-white'>0</span>
                            </div>
                            <a href="/favorite" className="">
                                <span className="material-symbols-outlined !text-[32px] text-(--font)  hover:text-[#FF6060] hover:!text-[34px]">favorite</span>
                            
                            </a>
                        </div>

                        <div className=''>
                            <div className='bg-(--foreground) flex items-center justify-center w-4 h-4 rounded-[100px] absolute right-[122px] top-[64px]'>
                                <span className='text-[10px] text-white'>0</span>
                            </div>
                            <a href="/cart" className="hover:text-[#FF6060] hover:!text-[34px] text-(--font)"><span className="material-symbols-outlined !text-[32px] ">shopping_cart</span></a>

                        </div>

                        {/* Profile dropdown wrapper */}
                        <div ref={dropdownRef} className="relative">
                            {/* ปุ่ม Profile วงกลม */}
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className={`relative flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md hover:shadow-[0px_3px_3px_oklch(70.8%_0_0)] hover:mb-[2px]`}
                            >
                            
                            </button>

                            {/* bg / กล่อง dropdown ที่เด้งขึ้นมา */}
                            {isOpen && (
                                <div
                                className="
                                    absolute right-0 top-8 z-50
                                    w-[240px]
                                    rounded-[60px]
                                    bg-[#ffc5bf]
                                    px-8 py-6
                                    text-white
                                    shadow-[4px_4px_6px_rgba(0,0,0,0.30),inset_4px_4px_20px_rgba(0,0,0,0.2)]                                
                                "
                                >
                                {/* วงกลม icon ที่ทับด้านบนขวาของกล่อง */}
                                <div
                                    className="
                                    absolute -right-2 -top-8
                                    flex h-[64px] w-[64px]
                                    items-center justify-center
                                    rounded-full
                                    bg-[#ffc5bf]
                                    shadow-[inset_1px_0px_4px_rgba(0,0,0,0.25)]                            
                                    "
                                >
                                    <div className="h-[48px] w-[48px] rounded-full bg-white"></div>
                                </div>

                                <div>
                                    <div className="text-[18px] font-bold py-2"> {">"} {account ? account.username : "Guest"} {"<"}</div>

                                </div>

                                {/* เมนู ตั้งค่า */}
                                <button className="flex w-full items-center gap-5 py-4 text-left hover:text-[#ff7a74]">
                                    <span className="material-symbols-outlined !text-[32px]">
                                    settings
                                    </span>
                                    <span className="text-[16px] font-bold">Settings</span>
                                </button>

                                <div className="h-[1px] w-full bg-[#ff8d86]" />

                                {/* เมนู รายการ */}
                                <button className="flex w-full items-center gap-5 py-4 text-left hover:text-[#ff7a74]">
                                    <span className="material-symbols-outlined !text-[32px]">
                                    list_alt
                                    </span>
                                    <span className="text-[16px] font-bold">Orders</span>
                                </button>

                                <div className="h-[1px] w-full bg-[#ff8d86]" />

                                {/* เมนู ออกจากระบบ */}
                                <button onClick={handleSignout} className="flex w-full items-center gap-5 py-4 text-left hover:text-[#ff7a74] ">
                                    <span className="material-symbols-outlined !text-[32px]">
                                    logout
                                    </span>
                                    <span className="text-[16px] font-bold ">Sign out</span>
                                </button>
                                </div>
                            )}
                        </div>
                    </div>
                </nav>
            </div>  
        }
    </div>
    
  );
}