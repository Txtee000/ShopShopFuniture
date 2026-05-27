"use client"
import { Prompt } from 'next/font/google'


type room = {
    roomName: string;
    navigate: string;
}
const prompt = Prompt({
  weight: ['400','700'],
  subsets: ['latin'],
})

export function TypeRoomButton({roomName, navigate} : room) {
    return (
        <a href={navigate}>
            <button className="bg-white h-[70px] min-[816px]:h-[88px] w-[164px] min-[816px]:w-[240px] shadow-[4px_4px_4px_rgb(0_0_0/_0.3)] rounded-[8px] hover:h-[104px] hover:w-[256px] min-[816px]:duration-300 items-end flex justify-end">
                <div className={`p-2 ${prompt.className} text-(--font)`}>{roomName}</div>
            </button>
        </a>
    );
}