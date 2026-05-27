"use client"

import { useEffect, useState } from "react";
import { getAccount } from "@/services/authService";
import Navbar from "@/components/navbar";
import {TypeRoom} from "@/features/homepage/type_room_sec2";
import { Banner } from "@/features/homepage/banner_sec1";
import { Categories } from "@/features/homepage/categories_sec3";
import { TopSell } from "@/features/homepage/top_sell_sec4";



export default function HomePage() {
  return (
    <div className="w-full h-screen">
          <Navbar />
          <Banner />
          <TypeRoom />
          <Categories />
          <TopSell />
    </div>
  );
}