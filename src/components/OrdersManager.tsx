"use client";

import React, { useState } from "react";
import { OrderRow } from "@/types/laundry";

interface Props {
  orders: OrderRow[];
  shopName: string;
  onUpdateOrder: (orderId: string, updates: Partial<OrderRow>) => void;
}

export default function OrdersManager({ orders, shopName, onUpdateOrder }: Props) {
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const filteredOrders =
    statusFilter === "ALL" ? orders : orders.filter((o) => o.order_status === statusFilter);

  const buildWhatsAppLink = (ord: OrderRow) => {
    const clean = ord.customer_phone.replace(/\D/g, "");
    const phone = clean.length === 10 ? `91${clean}` : clean;
    const text =
      `Hello *${ord.customer_name}*,\n` +
      `Update from *${shopName}*:\n` +
      `• *Order ID:* ${ord.order_code}\n` +
      `• *Status:* ${ord.order_status}\n` +
      `• *Final Qty:* ${ord.final_qty}\n` +
      `• *Total Bill:* ₹${ord.total_amount} (${ord.payment_status})\n` +
      `Thank you!`;
   return "https://wa.me" + "/" + phone + "?text=" + encodeURIComponent(text);



  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {["ALL", "PENDING", "PICKED_UP", "IN_PROCESS", "READY", "DELIVERED"].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              statusFilter === st
                ? "bg-slate-800 text-white border-slate-800"
                : "bg-white text-slate-600 border-slate-200"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl border text-center text-slate-500">
          Is filter mein abhi koi order nahi hai.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredOrders.map((ord) => (
            <div
              key={ord.id}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-blue-600">{ord.order_code}</span>
                  <span className="font-semibold text-slate-800">{ord.customer_name}</span>
                  <span className="text-xs text-slate-500">({ord.customer_phone})</span>
                </div>
                <p className="text-sm text-slate-700 font-medium">{ord.service_type}</p>
                <p className="text-xs text-slate-500">📍 {ord.customer_address}</p>
                {ord.notes && <p className="text-xs text-amber-700">📝 {ord.notes}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div>
                  <label className="block text-[10px] uppercase text-slate-400">Final Qty</label>
                  <input
                    type="number"
                    value={ord.final_qty}
                    onChange={(e) => onUpdateOrder(ord.id, { final_qty: Number(e.target.value) })}
                    className="w-16 px-2 py-1.5 border rounded-lg text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-slate-400">Final Bill (₹)</label>
                  <input
                    type="number"
                    value={ord.total_amount}
                    onChange={(e) => onUpdateOrder(ord.id, { total_amount: Number(e.target.value) })}
                    className="w-24 px-2 py-1.5 border rounded-lg text-sm font-bold text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-slate-400">Status</label>
                  <select
                    value={ord.order_status}
                    onChange={(e) =>
                      onUpdateOrder(ord.id, {
                        order_status: e.target.value as OrderRow["order_status"],
                      })
                    }
                    className="px-2.5 py-1.5 border rounded-lg text-sm text-slate-800 bg-white"
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="PICKED_UP">PICKED_UP</option>
                    <option value="IN_PROCESS">IN_PROCESS</option>
                    <option value="READY">READY</option>
                    <option value="DELIVERED">DELIVERED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-slate-400">Payment</label>
                  <select
                    value={ord.payment_status}
                    onChange={(e) =>
                      onUpdateOrder(ord.id, {
                        payment_status: e.target.value as OrderRow["payment_status"],
                      })
                    }
                    className={`px-2.5 py-1.5 border rounded-lg text-sm font-semibold ${
                      ord.payment_status === "UNPAID"
                        ? "bg-red-50 text-red-600 border-red-200"
                        : "bg-green-50 text-green-700 border-green-200"
                    }`}
                  >
                    <option value="UNPAID">UNPAID</option>
                    <option value="PAID_UPI">PAID (UPI)</option>
                    <option value="PAID_CASH">PAID (CASH)</option>
                  </select>
                </div>

                <a
                  href={buildWhatsAppLink(ord)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-lg"
                >
                  📲 Send Bill
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
