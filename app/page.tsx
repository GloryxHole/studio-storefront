"use client";
import React, { useState } from "react";
import Script from "next/script";

const PREVIEWS = [
{ id: "p1", title: "01. Core Strategy Video", duration: "2:45 Min", type: "video", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600", isFree: true },
{ id: "p2", title: "02. Layout Framework (PDF)", duration: "12 Pages", type: "doc", thumbnail: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=600", isFree: true },
{ id: "p3", title: "03. Premium Asset Masterclass", duration: "2.5 Hours", type: "video", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", thumbnail: "https://images.unsplash.com/photo-1604871000636-074fa5117945?w=600", isFree: false }
];

export default function Storefront() {
const [hasPaid, setHasPaid] = useState(false);
const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
const [activePreview, setActivePreview] = useState<typeof PREVIEWS[0] | null>(null);
const [email, setEmail] = useState("");
const [isProcessing, setIsProcessing] = useState(false);

const handleRazorpay = async (e: React.FormEvent) => {
e.preventDefault();
if (!email) return alert("Please enter your email.");
setIsProcessing(true);

try {
const res = await fetch("/api/razorpay", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ amount: 49 })
});
const data = await res.json();

const options = {
key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
amount: 4900,
currency: "INR",
name: "Studio Aesthetic",
description: "Lifetime Stream Access",
order_id: data.orderId,
handler: function () {
setIsCheckoutOpen(false);
setHasPaid(true);
},
prefill: { email: email },
theme: { color: "#18181b" }
};

const rzp = new (window as any).Razorpay(options);
rzp.open();
} catch (err) {
alert("Payment gateway connection error.");
} finally {
setIsProcessing(false);
}
};

return (
<div className="min-h-screen bg-zinc-950 text-zinc-50 flex justify-center antialiased">
<Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
<div className="w-full max-w-md bg-zinc-900 min-h-screen shadow-2xl relative flex flex-col border-x border-zinc-800/50">
<header className="p-8 text-center border-b border-zinc-800/40">
<div className="w-16 h-16 bg-zinc-800 rounded-full mx-auto mb-3 flex items-center justify-center font-serif text-xl italic text-zinc-300">A</div>
<h1 className="text-lg font-medium font-serif">Studio Aesthetic</h1>
<p className="text-xs text-zinc-400 mt-1">Private curation frameworks & high-end assets.</p>
</header>

<main className="flex-1 p-6 space-y-4">
{!hasPaid ? (
<>
{PREVIEWS.map((item) => (
<div key={item.id} className="bg-zinc-950/60 border border-zinc-800/60 rounded-xl p-3 flex items-center justify-between">
<div className="flex items-center">
{/* eslint-disable-next-line @next/next/no-img-element */}
<img src={item.thumbnail} alt="" className={`w-12 h-12 rounded-lg object-cover ${!item.isFree ? "blur-sm brightness-50" : ""}`} />
<div className="ml-3">
<h3 className="text-xs font-medium text-zinc-200 line-clamp-1">{item.title}</h3>
<p className="text-[10px] text-zinc-500 mt-0.5">{item.duration}</p>
</div>
</div>
<button onClick={() => item.isFree ? setActivePreview(item) : setIsCheckoutOpen(true)} className="text-[11px] font-medium bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded-md">
{item.isFree ? 'View' : 'Unlock'}
</button>
</div>
))}
<button onClick={() => setIsCheckoutOpen(true)} className="w-full py-3.5 mt-4 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-medium text-xs uppercase rounded-xl tracking-wider">
Unlock Vault — ₹49
</button>
</>
) : (
<div className="space-y-4" onContextMenu={(e) => e.preventDefault()}>
<div className="bg-emerald-950/30 border border-emerald-900/40 p-3 rounded-xl text-xs text-emerald-400 text-center">✓ Vault Stream Access Activated</div>
<div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden border border-zinc-800">
<div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center select-none opacity-15 text-[10px] font-mono tracking-widest text-zinc-400">
{email} • PROTECTED STREAM
</div>
<video src={PREVIEWS[2].url} controls controlsList="nodownload nofullscreen" className="w-full h-full object-cover" />
</div>
</div>
)}
</main>

{isCheckoutOpen && (
<div className="absolute inset-0 bg-black/70 backdrop-blur-xs z-50 flex flex-col justify-end">
<form onSubmit={handleRazorpay} className="bg-zinc-900 border-t border-zinc-800 rounded-t-2xl p-6 space-y-4">
<div className="flex justify-between items-center">
<h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Secure Checkout</h3>
<button type="button" onClick={() => setIsCheckoutOpen(false)} className="text-xs text-zinc-500">Cancel</button>
</div>
<input type="email" required placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-xs text-zinc-200 focus:outline-none" />
<button type="submit" disabled={isProcessing} className="w-full py-4 bg-zinc-50 text-zinc-900 font-medium text-xs uppercase rounded-xl">
{isProcessing ? "Opening Gateway..." : "Authorize with Razorpay"}
</button>
</form>
</div>
)}
</div>
</div>
);
}