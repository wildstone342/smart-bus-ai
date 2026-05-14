import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      _id: "1",
      route: "State Bank → Surathkal",
      passengers: 54,
      capacity: 60,
    },
    {
      _id: "2",
      route: "Mangalore → Udupi",
      passengers: 31,
      capacity: 60,
    },
    {
      _id: "3",
      route: "Kankanady → Mulki",
      passengers: 18,
      capacity: 60,
    },
    {
      _id: "4",
      route: "Pumpwell → Moodbidri",
      passengers: 47,
      capacity: 60,
    },
    {
      _id: "5",
      route: "Lalbagh → Kuloor",
      passengers: 58,
      capacity: 60,
    },
  ]);
}