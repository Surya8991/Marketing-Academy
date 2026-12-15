import Signup from "@/app/digest/Signup";
import { guestDigestEnabled } from "@/lib/env";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {guestDigestEnabled() && <Signup />}
    </>
  );
}
