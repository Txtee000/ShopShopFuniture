"use client"
import { TypeRoomButton } from "@/features/homepage/components/type_room_button";


export function TypeRoom() {
    return(
        <div className={`bg-[url('/images/homepage/bg-sec2.png')] w-screen h-[300px] bg-cover bg-center flex justify-center items-center`}>
            <div className="grid grid-cols-3 gap-4 min-[816px]:gap-8 place-items-center">
                <TypeRoomButton navigate="bedroom" roomName="ห้องนอน"/>
                <TypeRoomButton navigate="dining-room" roomName="ห้องอาหาร"/>
                <TypeRoomButton navigate="bathroom" roomName="ห้องน้ำ"/>
                <TypeRoomButton navigate="living-room" roomName="ห้องนั่งเล่น"/>
                <TypeRoomButton navigate="office-room" roomName="ห้องทำงาน"/>
                <TypeRoomButton navigate="garden" roomName="สวนต้นไม้"/>
            </div>
        </div>
    );
}
