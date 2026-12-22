"use client";

import React, { useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { RateItem } from "@/types/laundry";

export function RateCardEditor({
  rateList,
  setRateList,
  onSave,
  saving,
}: {
  rateList: RateItem[];
  setRateList: (items: RateItem[]) => void;
  onSave: () => void;
  saving: boolean;
}) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 max-w-2xl">
      <h2 className="text-lg font-bold text-slate-800">Customize Your Shop Rate Card</h2>
      {rateList.map((item, idx) => (
        <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
          <input
            type="text"
            value={item.name}
            onChange={(e) => {
              const copy = [...rateList];
              copy[idx].name = e.target.value;
              setRateList(copy);
            }}
            className="col-span-6 px-3 py-2 border rounded-xl text-sm text-slate-900"
          />
          <input
            type="text"
            value={item.unit}
            onChange={(e) => {
              const copy = [...rateList];
              copy[idx].unit = e.target.value;
              setRateList(copy);
            }}
            className="col-span-2 px-3 py-2 border rounded-xl text-sm text-slate-900"
          />
          <input
            type="number"
            value={item.price}
            onChange={(e) => {
              const copy = [...rateList];
              copy[idx].price = Number(e.target.value);
              setRateList(copy);
            }}
            className="col-span-3 px-3 py-2 border rounded-xl text-sm font-bold text-slate-900"
          />
          <button
            type="button"
            onClick={() => setRateList(rateList.filter((_, i) => i !== idx))}
            className="col-span-1 text-red-500 font-bold"
          >
            ✕
          </button>
        </div>
      ))}

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() =>
            setRateList([
              ...rateList,
              { id: `srv_${Date.now()}`, name: "New Service", unit: "pc", price: 50 },
            ])
          }
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl"
        >
          + Add Service
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={onSave}
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl"
        >
          {saving ? "Saving..." : "Save Rate Card"}
        </button>
      </div>
    </div>
  );
}

export function ShopQrCard({ bookingLink }: { bookingLink: string }) {
  const qrWrapperRef = useRef<HTMLDivElement>(null);

  const handleDownloadPng = () => {
    const canvas = qrWrapperRef.current?.querySelector("canvas");
    if (!canvas) return;
    const pngUrl = canvas.toDataURL("image/png");
    const downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = "shop-pickup-qr.png";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 max-w-md text-center space-y-4">
      <h2 className="text-lg font-bold text-slate-800">Scan to Book Pickup</h2>
      <p className="text-xs text-slate-500">
        Is QR code ko download karke apni shop ke counter aur bill par lagayein:
      </p>

      <div
        ref={qrWrapperRef}
        className="inline-block bg-white p-4 rounded-2xl border border-slate-200 shadow-xs"
      >
        <QRCodeCanvas value={bookingLink} size={200} level="H" includeMargin={true} />
      </div>

      <p className="text-xs font-mono bg-slate-100 p-2.5 rounded-xl text-slate-700 break-all">
        {bookingLink}
      </p>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleDownloadPng}
          className="py-2.5 px-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl text-sm"
        >
          ⬇️ Download QR PNG
        </button>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard.writeText(bookingLink);
            alert("Booking link copied!");
          }}
          className="py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm"
        >
          📋 Copy Link
        </button>
      </div>
    </div>
  );
}
