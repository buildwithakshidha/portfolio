import type { Metadata } from "next";
import PlayHub from "@/components/play/PlayHub";

export const metadata: Metadata = {
  title: "Play | Akshidha RN",
};

export default function PlayPage() {
  return <PlayHub />;
}