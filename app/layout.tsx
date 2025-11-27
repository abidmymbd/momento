"use client";

import Navbar from "./Components/navbar";
import "./globals.css";
import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase/firebaseConfig";
import Footer from "./Components/footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Firebase Auth listener
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  return (
    <html>
      <body>
        <div className="max-w-7xl mx-auto">
          {/* Pass user to Navbar */}
          <Navbar user={user} />
          {children}
          <Footer></Footer>
        </div>
      </body>
    </html>
  );
}
