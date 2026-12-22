"use client";

import React, { useEffect, useState, Suspense  } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { RateItem } from "@/types/laundry";



interface ShopPublic {
  id: string;
  slug: string;
  shop_name: string;
  whatsapp_number: string;
  address: string;
  subscription_status: "trial" | "active" | "expired";
  rate_card: RateItem[];
}

function CustomerBookingContent() {
  const params = useParams();
  const shopSlug = typeof params?.shopSlug === "string" ? params.shopSlug : "";

  const [shop, setShop] = useState<ShopPublic | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [custName, setCustName] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [custAddress, setCustAddress] = useState("");
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [estQty, setEstQty] = useState<number>(2);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [createdOrder, setCreatedOrder] = useState<{
    order_code: string;
    service_name: string;
    est_total: number;

    
  } | null>(null);
  

  useEffect(() => {
    async function loadShop() {
      if (!shopSlug) return;
      setLoading(true);
      const { data, error } = await supabase
        .from("shops")
        .select("id, slug, shop_name, whatsapp_number, address, subscription_status, rate_card")
        .eq("slug", shopSlug)
        .single();

      if (error || !data) {
        setNotFound(true);
      } else {
        setShop(data as ShopPublic);
        if (Array.isArray(data.rate_card) && data.rate_card.length > 0) {
          setSelectedServiceId(data.rate_card[0].id);
        }
      }
      setLoading(false);
    }
    loadShop();
  }, [shopSlug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600 font-medium animate-pulse">Loading Laundry Shop...</p>
      </div>
    );
  }

  if (notFound || !shop) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <h1 className="text-2xl font-bold text-slate-800">Shop Not Found</h1>
        <p className="text-slate-500 mt-2">
          Yeh QR code ya link galat hai, ya shop abhi active nahi hai.
        </p>
      </div>
    );
  }

  if (shop.subscription_status === "expired") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <div className="bg-white p-8 rounded-2xl shadow-sm border max-w-md">
          <h1 className="text-xl font-bold text-red-600">{shop.shop_name}</h1>
          <p className="text-slate-600 mt-3">
            Online pickup booking is temporarily paused for this store. Please contact the shop directly.
          </p>
        </div>
      </div>
    );
  }

  const activeService =
    shop.rate_card.find((r) => r.id === selectedServiceId) || shop.rate_card[0];
  const estimatedAmount = activeService ? activeService.price * (estQty || 1) : 0;

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const cleanPhone = custPhone.replace(/\D/g, "");
    if (cleanPhone.length !== 10) {
      setErrorMsg("Kripya sahi 10-digit mobile number darj karein.");
      return;
    }
    if (!custName.trim() || !custAddress.trim()) {
      setErrorMsg("Naam aur poora pickup address bharna zaroori hai.");
      return;
    }

    setSubmitting(true);
    const orderCode = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

    const { error } = await supabase.from("orders").insert([
      {
        shop_id: shop.id,
        order_code: orderCode,
        customer_name: custName.trim(),
        customer_phone: cleanPhone,
        customer_address: custAddress.trim(),
        service_type: `${activeService.name} (₹${activeService.price}/${activeService.unit})`,
        estimated_qty: estQty,
        final_qty: estQty,
        total_amount: estimatedAmount,
        payment_status: "UNPAID",
        order_status: "PENDING",
        notes: notes.trim(),
      },
    ]);

    setSubmitting(false);

    if (error) {
      setErrorMsg("Order book karne mein samasya aayi. Dobara koshish karein.");
      return;
    }

    setCreatedOrder({
      order_code: orderCode,
      service_name: activeService.name,
      est_total: estimatedAmount,
    });
  };

    const buildWhatsAppUrl = () => {
    if (!createdOrder) return "#";
    const ownerPhone = shop.whatsapp_number.replace(/\D/g, "");
    const fullPhone = ownerPhone.length === 10 ? `91${ownerPhone}` : ownerPhone;
    const msg =
      `Hello *${shop.shop_name}*,\n` +
      `Maine naya Laundry Pickup book kiya hai:\n` +
      `• *Order ID:* ${createdOrder.order_code}\n` +
      `• *Name:* ${custName}\n` +
      `• *Phone:* ${custPhone}\n` +
      `• *Service:* ${createdOrder.service_name} (~${estQty} ${activeService.unit})\n` +
      `• *Est. Bill:* ₹${createdOrder.est_total}\n` +
      `• *Address:* ${custAddress}`;
    return "https://wa.me" + "/" + fullPhone + "?text=" + encodeURIComponent(msg);


  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-blue-600 text-white p-6">
          <span className="text-xs uppercase tracking-wider bg-blue-500 px-2.5 py-1 rounded-full">
            Doorstep Pickup & Delivery
          </span>
          <h1 className="text-2xl font-bold mt-2">{shop.shop_name}</h1>
          {shop.address && <p className="text-blue-100 text-sm mt-1">📍 {shop.address}</p>}
        </div>

        <div className="p-5 bg-slate-50 border-b border-slate-200">
          <h2 className="text-xs font-semibold uppercase text-slate-500 mb-3">
            Today&apos;s Rate Card
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {shop.rate_card.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedServiceId(item.id)}
                className={`p-3 rounded-xl border cursor-pointer transition ${
                  selectedServiceId === item.id
                    ? "bg-blue-50 border-blue-500 ring-1 ring-blue-500"
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="font-semibold text-slate-800 text-sm">{item.name}</div>
                <div className="text-blue-600 font-bold text-sm mt-0.5">
                  ₹{item.price}{" "}
                  <span className="text-xs font-normal text-slate-500">/ {item.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {createdOrder ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
              ✓
            </div>
            <h2 className="text-xl font-bold text-slate-800">Pickup Booked!</h2>
            <p className="text-sm text-slate-600">
              Aapka Order ID{" "}
              <span className="font-bold text-slate-900">{createdOrder.order_code}</span> hai.
              Estimated Bill:{" "}
              <span className="font-bold text-blue-600">₹{createdOrder.est_total}</span>
            </p>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3.5 px-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl shadow-sm transition"
            >
              📲 Send Confirmation on WhatsApp
            </a>

            <button
              type="button"
              onClick={() => {
                setCreatedOrder(null);
                setNotes("");
              }}
              className="text-sm text-slate-500 hover:text-slate-700 underline"
            >
              Book Another Pickup
            </button>
          </div>
        ) : (
          <form onSubmit={handleBookingSubmit} className="p-6 space-y-4">
            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Estimated Quantity ({activeService?.unit || "kg/pc"})
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={estQty}
                onChange={(e) => setEstQty(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-slate-900"
                required
              />
              <p className="text-xs text-slate-500 mt-1">
                Estimated Bill: <strong className="text-slate-800">₹{estimatedAmount}</strong>
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Your Name *</label>
              <input
                type="text"
                placeholder="e.g. Rahul Sharma"
                value={custName}
                onChange={(e) => setCustName(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-slate-900"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                10-Digit Mobile / WhatsApp Number *
              </label>
              <input
                type="tel"
                maxLength={10}
                placeholder="e.g. 9876543210"
                value={custPhone}
                onChange={(e) => setCustPhone(e.target.value.replace(/\D/g, ""))}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-slate-900"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Full Pickup Address (Flat / Wing / Society) *
              </label>
              <textarea
                rows={2}
                placeholder="e.g. B-402, Hiranandani Estate, Thane West"
                value={custAddress}
                onChange={(e) => setCustAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-slate-900"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Special Instructions (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. White shirts alag wash karein"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl"
            >
              {submitting ? "Booking Pickup..." : `Confirm Pickup (Est. ₹${estimatedAmount})`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
export default function CustomerBookingPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading shop...</div>}>
      <CustomerBookingContent />
    </Suspense>
  );
}

