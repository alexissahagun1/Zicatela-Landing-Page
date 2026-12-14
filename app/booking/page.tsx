import { redirect } from "next/navigation";
import { BOOKING_URL } from "@/lib/site";

export default function BookingPage() {
  redirect(BOOKING_URL);
}
