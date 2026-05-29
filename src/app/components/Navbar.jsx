'use client';
import { signOut, useSession } from "@/lib/auth-client";
import Link from "next/link";



const Navbar = () => {

  const { data, isPending } = useSession();
  if (isPending) { 
    return<div>Loading...</div>
  }
  console.log("Session data in Navbar:", data);
  const user = data?.user;
  return (
    <div className="flex justify-around items-center h-16 bg-gray-800 text-white">
      <ul>
        <li><Link href="/" className="text-2xl font-bold">
      Home
      </Link>
      </li>
    </ul>
      <ul>
        <li><Link href="/auth/signin" className="text-2xl font-bold">
     signin
      </Link>
      </li>
    </ul>
      <ul>
        <li><Link href="/auth/signup" className="text-2xl font-bold">
      Login
      </Link>
      </li>
      </ul>
      <div>
        {user ? <>
          <p>Welcome, {user.name}!</p>
          <button onClick={() => signOut()}>Sign Out</button>
        </> : <Link href="/auth/signin">SignIn</Link>}
      </div>
   </div>
  );
};

export default Navbar;