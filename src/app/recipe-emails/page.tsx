"use client";
import { useEffect, useState } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import Link from "next/link";

export default function RecipeEmails(){
    const [client,setClient]=useState<SupabaseClient>();
    const [account,setAccount]=useState("");
    const [message,setMessage]=useState("");
    const [busy,setBusy]=useState(false);
    const [done,setDone]=useState(false);
    useEffect(()=>{
        const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
        const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
        if(!url||!key||location.hostname!=="flav.app") {
            setMessage("Email preferences are available on flav.app.");
            return;
        }
        const db=createClient(url,key,{auth:{storageKey:"flav-connect-auth",autoRefreshToken:false,detectSessionInUrl:false}});
        db.auth.getUser().then(({data})=>{
            if(data.user?.email)setAccount(data.user.email);
            setClient(db);
        });
    },[]);
    return <main className="mx-auto max-w-xl px-6 py-16 flex flex-col gap-5">
        <h1 className="fl-title">Dinner ideas by email</h1>
        <p>In your first week with a free Flav account, get up to three emails with quick recipes, tips for your cookbook and an introduction to Flav+. We choose tips based on how many recipes you’ve saved. Unsubscribe anytime.</p>
        {client && !account && <form className="flex flex-col gap-4" onSubmit={async event=>{
            event.preventDefault();
            const data=new FormData(event.currentTarget);
            setBusy(true);
            try {
                const {data:auth,error}=await client.auth.signInWithPassword({email:String(data.get("email")).trim(),password:String(data.get("password"))});
                if(error||!auth.user?.email)throw Error();
                setAccount(auth.user.email);
                setMessage("");
            }catch{setMessage("Unable to sign in. Check your Flav email and password.");}
            finally{setBusy(false)}
        }}>
            <p>Sign in with your existing Flav email and password. If you use Apple or Google, open this page in the same browser where you linked Flav to ChatGPT.</p>
            <label>Email<input className="block border rounded-lg p-3 w-full" name="email" autoComplete="email" type="email" required/></label>
            <label>Password<input className="block border rounded-lg p-3 w-full" name="password" autoComplete="current-password" type="password" required/></label>
            <button disabled={busy} className="fl-btn fl-btn-ink">Sign in</button>
        </form>}
        {account && client && !done && <form className="flex flex-col gap-4" onSubmit={async event=>{
            event.preventDefault();
            setBusy(true);
            try {
                const {data,error}=await client.rpc("flav_e1_join");
                if(error)throw Error();
                setDone(Boolean(data));
                setMessage(data?"You’re signed up. Check your inbox this week.":"This account isn’t eligible for the first-week series.");
            }catch{setMessage("Couldn’t confirm your preference. Please try again.")}
            finally{setBusy(false)}
        }}>
            <label><input type="checkbox" required/> Yes, send recipe and product emails to {account}.</label>
            <button disabled={busy} className="fl-btn fl-btn-ink">Subscribe</button>
        </form>}
        <p role="status">{message}</p>
        {account && client && <button className="fl-link" onClick={async()=>{await client.auth.signOut({scope:"local"});location.reload()}}>Sign out in this browser</button>}
        <Link href="/privacy" className="fl-link">Privacy policy</Link>
    </main>
}
