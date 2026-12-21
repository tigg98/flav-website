"use client";
import { useState } from "react";
export default function Leave(){
    const [done,setDone]=useState(false);
    const [status,setStatus]=useState("");
    return <main className="mx-auto max-w-xl px-6 py-16 flex flex-col gap-5">
        <h1 className="fl-title">Flav email preferences</h1>
        {!done && <button className="fl-btn fl-btn-ink" onClick={async()=>{
            const token=location.hash.slice(1);
            if(!/^[0-9a-f-]{36}$/i.test(token)){setStatus("Open the full unsubscribe link from your email.");return;}
            try {
                const response=await fetch("https://rtvbtwpeafzsxceenelm.supabase.co/functions/v1/flav-e1/leave?t="+token,{method:"POST",referrerPolicy:"no-referrer"});
                if(!response.ok)throw Error();
                setDone(true);
                history.replaceState(null,"",location.pathname);
                setStatus("Unsubscribed from Flav recipe and product emails.");
            }catch{setStatus("Couldn’t confirm. Try again or contact support@flav.app.")}
        }}>Unsubscribe from recipe and product emails</button>}
        <p role="status">{status}</p>
    </main>
}
