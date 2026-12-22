"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { OrderRow, RateItem, ShopProfile } from "@/types/laundry";
import OrdersManager from "@/components/OrdersManager";
import { RateCardEditor, ShopQrCard } from "@/components/RateAndQrTabs";

export default function OwnerDashboardPage() {
  const [sessionUser, setSessionUser] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMsg, setAuthMsg] = useState("");

  const [shop, setShop] = useState<ShopProfile | null>(null);
  const [shopLoading, setShopLoading] = useState(false);
  const [newShopName, setNewShopName] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [newWhatsapp, setNewWhatsapp] = useState("");
  const [newAddress, setNewAddress] = useState("");

  const [activeTab, setActiveTab] = useState<"orders" | "rates" | "qr">("orders");
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [rateList, setRateList] = useState<RateItem[]>([]);
  const [savingRates, setSavingRates] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessionUser(data.session?.user ?? null);
      setAuthLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setSessionUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (sessionUser) loadShop(sessionUser.id);
    else {
      setShop(null);
      setOrders([]);
    }
  }, [sessionUser]);

  async function loadShop(userId: string) {
    setShopLoading(true);
    const { data } = await supabase.from("shops").select("*").eq("owner_id", userId).single();
    if (data) {
      setShop(data as ShopProfile);
      setRateList(data.rate_card || []);
      loadOrders(data.id);
    }
    setShopLoading(false);
  }

  async function loadOrders(shopId: string) {
    const { data } = await supabase
      .from("orders")
      .select("*")
      .eq("shop_id", shopId)
      .order("created_at", { ascending: false });
    if (data) setOrders(data as OrderRow[]);
  }

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthMsg("");
    const res = isSignup
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    if (res.error) setAuthMsg(res.error.message);
    else if (isSignup) setAuthMsg("Account created! Ab aap login ho chuke hain.");
  };

  const handleCreateShop = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionUser) return;
    const cleanSlug = newSlug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, "-");
    const cleanPhone = newWhatsapp.replace(/\D/g, "");
    if (cleanSlug.length < 3 || cleanPhone.length !== 10) {
      alert("Sahi Shop Slug aur 10-digit WhatsApp number dalein.");
      return;
    }
    const { data, error } = await supabase
      .from("shops")
      .insert([{ owner_id: sessionUser.id, shop_name: newShopName.trim(), slug: cleanSlug, whatsapp_number: cleanPhone, address: newAddress.trim() }])
      .select()
      .single();
    if (error) alert(error.message);
    else if (data) {
      setShop(data as ShopProfile);
      setRateList(data.rate_card || []);
    }
  };

  const handleUpdateOrder = async (orderId: string, updates: Partial<OrderRow>) => {
    const { error } = await supabase.from("orders").update(updates).eq("id", orderId);
    if (!error) setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, ...updates } : o)));
  };

  const handleSaveRates = async () => {
    if (!shop) return;
    setSavingRates(true);
    const { error } = await supabase.from("shops").update({ rate_card: rateList }).eq("id", shop.id);
    setSavingRates(false);
    if (!error) alert("Rate card saved!");
  };

  if (authLoading || shopLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50">Loading...</div>;
  }

  if (!sessionUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border max-w-md w-full space-y-4">
          <h1 className="text-2xl font-bold text-slate-800">
            {isSignup ? "Register Your Laundry Shop" : "Shop Owner Login"}
          </h1>
          {authMsg && <div className="p-3 bg-blue-50 text-blue-700 text-sm rounded-xl">{authMsg}</div>}
          <form onSubmit={handleAuth} className="space-y-3">
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3.5 py-2.5 border rounded-xl text-slate-900" required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3.5 py-2.5 border rounded-xl text-slate-900" required />
            <button type="submit" className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl">
              {isSignup ? "Create Owner Account" : "Login"}
            </button>
          </form>
          <button type="button" onClick={() => setIsSignup(!isSignup)} className="w-full text-sm text-blue-600 hover:underline">
            {isSignup ? "Already have an account? Login" : "New Shop Owner? Register Here"}
          </button>
        </div>
      </div>
    );
  }

  if (!shop) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border max-w-lg w-full space-y-4">
          <h1 className="text-2xl font-bold text-slate-800">Setup Your Laundry Shop</h1>
          <form onSubmit={handleCreateShop} className="space-y-3">
            <input type="text" placeholder="Shop Name *" value={newShopName} onChange={(e) => { setNewShopName(e.target.value); setNewSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-")); }} className="w-full px-3.5 py-2.5 border rounded-xl text-slate-900" required />
            <input type="text" placeholder="Unique Link Slug (e.g. smart-press-thane) *" value={newSlug} onChange={(e) => setNewSlug(e.target.value)} className="w-full px-3.5 py-2.5 border rounded-xl text-slate-900" required />
            <input type="tel" maxLength={10} placeholder="10-Digit Shop WhatsApp Number *" value={newWhatsapp} onChange={(e) => setNewWhatsapp(e.target.value.replace(/\D/g, ""))} className="w-full px-3.5 py-2.5 border rounded-xl text-slate-900" required />
            <input type="text" placeholder="Shop Address" value={newAddress} onChange={(e) => setNewAddress(e.target.value)} className="w-full px-3.5 py-2.5 border rounded-xl text-slate-900" />
            <button type="submit" className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl">Launch My Shop Dashboard 🚀</button>
          </form>
        </div>
      </div>
    );
  }

  const paidRevenue = orders.filter((o) => o.payment_status !== "UNPAID" && o.order_status !== "CANCELLED").reduce((s, o) => s + Number(o.total_amount || 0), 0);
  const pendingCount = orders.filter((o) => o.order_status === "PENDING" || o.order_status === "PICKED_UP").length;
  const bookingLink = typeof window !== "undefined" ? `${window.location.origin}/s/${shop.slug}` : `/s/${shop.slug}`;

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white border-b px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">{shop.shop_name}</h1>
          <p className="text-xs text-slate-500">Plan: <span className="uppercase font-semibold text-blue-600">{shop.subscription_status}</span> • /s/{shop.slug}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => loadOrders(shop.id)} className="px-3.5 py-2 text-sm bg-slate-100 rounded-xl font-medium">🔄 Refresh</button>
          <button onClick={() => supabase.auth.signOut()} className="px-3.5 py-2 text-sm bg-red-50 text-red-600 rounded-xl font-medium">Logout</button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border"><p className="text-xs text-slate-500">TOTAL ORDERS</p><p className="text-2xl font-bold mt-1">{orders.length}</p></div>
          <div className="bg-white p-4 rounded-2xl border"><p className="text-xs text-slate-500">PENDING / ACTIVE</p><p className="text-2xl font-bold text-amber-600 mt-1">{pendingCount}</p></div>
          <div className="bg-white p-4 rounded-2xl border"><p className="text-xs text-slate-500">COLLECTED REVENUE</p><p className="text-2xl font-bold text-green-600 mt-1">₹{paidRevenue}</p></div>
          <div className="bg-white p-4 rounded-2xl border"><p className="text-xs text-slate-500">BOOKING PAGE</p><a href={`/s/${shop.slug}`} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-sm font-semibold text-blue-600 hover:underline">Open Page ↗</a></div>
        </div>

        <div className="flex gap-2 border-b pb-3">
          <button onClick={() => setActiveTab("orders")} className={`px-4 py-2 rounded-xl text-sm font-semibold ${activeTab === "orders" ? "bg-blue-600 text-white" : "bg-white text-slate-600"}`}>📦 Manage Orders</button>
          <button onClick={() => setActiveTab("rates")} className={`px-4 py-2 rounded-xl text-sm font-semibold ${activeTab === "rates" ? "bg-blue-600 text-white" : "bg-white text-slate-600"}`}>💰 Edit Rate Card</button>
          <button
            onClick={() => setActiveTab("qr")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold ${
              activeTab === "qr" ? "bg-blue-600 text-white" : "bg-white text-slate-600"
            }`}
          >
            📱 Shop QR Code
          </button>
        </div>

        {activeTab === "orders" && (
          <OrdersManager
            orders={orders}
            shopName={shop.shop_name}
            onUpdateOrder={handleUpdateOrder}
          />
        )}

        {activeTab === "rates" && (
          <RateCardEditor
            rateList={rateList}
            setRateList={setRateList}
            onSave={handleSaveRates}
            saving={savingRates}
          />
        )}

        {activeTab === "qr" && <ShopQrCard bookingLink={bookingLink} />}
      </main>
    </div>
  );
}
