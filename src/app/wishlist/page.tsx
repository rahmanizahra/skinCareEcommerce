import type { Metadata } from "next";
import { WishlistPageClient } from "./WishlistPageClient";

export const metadata: Metadata = { title: "My Wishlist", description: "Your saved skincare favorites." };

export default function WishlistPage() { return <WishlistPageClient />; }
