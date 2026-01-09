"use client";


import  { TextInput } from "@repo/ui/text-input";
import { useRouter } from "next/navigation";


export default function Home() {

  const router = useRouter();




  return (
    <div style={{
      height: "100vh",
      width: "100vw",
      background: "black",
      display: "flex",
      justifyContent: "center",
      justifyItems: "center"

    }}>
      <div style={{
        display: "flex",
        justifyContent: "center",
        flexDirection: "column"
      }}>
        <h1> Welcome to my chat App </h1>

        <TextInput  onChange={() => {
          alert("message sent");
        }}
        placeholder="Enter your message" size="small" />

        <button onClick ={() => {
          router.push("/chat/123")

        }}> join room</button>
      </div>
      



    </div>
  );
}
