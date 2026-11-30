"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, ChevronRight, Phone, Loader2, AlertCircle } from "lucide-react";
import { ORDER_STATUS_LABELS } from "@/lib/constants";

export default function PesananIndexPage() {
  const [localOrders, setLocalOrders] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [searchedLabel, setSearchedLabel] = useState("");

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("pea_orders") || "[]");
      setLocalOrders(stored);
    } catch (e) {
      console.error(e);
    }

    // Restore last searched phone number if available
    try {
      const lastPhone = localStorage.getItem("pea_last_order_phone");
      if (lastPhone) {
        setSearchQuery(lastPhone);
        performSearch(lastPhone);
      }
    } catch {}
  }, []);

  const performSearch = async (queryText: string) => {
    const q = queryText.trim();
    if (!q) {
      setSearchResults(null);
      setSearchError("");
      setSearchedLabel("");
      return;
    }

    if (q.toUpperCase().startsWith("PEA-")) {
      window.location.href = `/pesanan/${q.toUpperCase()}`;
      return;
    }

    setIsSearching(true);
    setSearchError("");
    try {
      const res = await fetch(`/api/orders/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal mencari riwayat pesanan.");
      }
      setSearchResults(data.orders || []);
      setSearchedLabel(q);
      try {
        localStorage.setItem("pea_last_order_phone", q);
      } catch {}
    } catch (err: any) {
      setSearchError(err.message || "Gagal mencari pesanan.");
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(searchQuery);
  };

  const handleResetSearch = () => {
    setSearchQuery("");
    setSearchResults(null);
    setSearchError("");
    setSearchedLabel("");
    try {
      localStorage.removeItem("pea_last_order_phone");
    } catch {}
  };

  const displayedOrders = searchResults !== null ? searchResults : localOrders;

  return (
    <div className="bg-pink-50/40 min-h-screen py-6 sm:py-10 pb-32 md:pb-16">
      <div className="container-brand max-w-2xl">
        <div className="mb-6">
          <h1 className="font-fredoka text-2xl sm:text-3xl text-brand-dark-blue">
            Pesanan Saya
          </h1>
          <p className="text-gray-500 font-nunito text-xs sm:text-sm">
            Masukkan nomor HP / WhatsApp yang Anda daftarkan saat checkout untuk melihat seluruh riwayat pesanan Anda.
          </p>
        </div>

        {/* Search by Phone Number or Reference */}
        <form onSubmit={handleSearch} className="mb-5">
          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Masukkan No. HP (cth: 082246715501) atau No. Ref"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-24 py-3 rounded-full border border-pink-200 text-xs sm:text-sm font-nunito bg-white shadow-sm focus:outline-none focus:border-brand-pink"
            />
            <button
              type="submit"
              disabled={isSearching}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-2 rounded-full bg-brand-pink text-white text-xs font-bold font-nunito hover:bg-brand-pink-dark transition-colors flex items-center gap-1.5 disabled:opacity-60"
            >
              {isSearching ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
              <span>Cari</span>
            </button>
          </div>
          {searchResults !== null && (
            <div className="flex items-center justify-between mt-2 px-2">
              <span className="text-[11px] text-gray-500 font-nunito">
                Hasil pencarian untuk: <strong className="text-brand-dark-blue">{searchedLabel}</strong>
              </span>
              <button
                type="button"
                onClick={handleResetSearch}
                className="text-[11px] font-bold text-brand-pink hover:underline font-nunito"
              >
                Reset Pencarian
              </button>
            </div>
          )}
        </form>

        {searchError && (
          <div className="mb-5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-nunito flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
            <span>{searchError}</span>
          </div>
        )}

        {/* Orders List */}
        {isSearching ? (
          <div className="bg-white rounded-3xl p-10 border border-pink-100 text-center shadow-sm">
            <Loader2 className="w-8 h-8 text-brand-pink animate-spin mx-auto mb-3" />
            <p className="text-xs sm:text-sm text-gray-500 font-nunito">
              Mencari daftar pesanan untuk nomor {searchQuery}...
            </p>
          </div>
        ) : displayedOrders.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-pink-100 text-center shadow-sm">
            <ShoppingBag className="w-12 h-12 text-pink-300 mx-auto mb-3" />
            <h3 className="font-fredoka text-lg text-brand-dark-blue mb-1">
              {searchResults !== null
                ? "Pesanan Tidak Ditemukan"
                : "Belum Ada Riwayat Pesanan"}
            </h3>
            <p className="text-gray-500 font-nunito text-xs sm:text-sm mb-5">
              {searchResults !== null
                ? `Belum ada pesanan yang terdaftar dengan nomor "${searchedLabel}". Pastikan nomor HP sama dengan yang diisi saat checkout.`
                : "Masukkan nomor HP Anda di atas atau buat pesanan baru di katalog es krim kami."}
            </p>
            <Link
              href="/katalog"
              className="px-6 py-2.5 rounded-full bg-brand-pink text-white font-nunito font-bold text-xs inline-block shadow-pink-sm"
            >
              Mulai Pesan Es Krim
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold text-gray-400 font-nunito uppercase tracking-wider pl-1">
              {searchResults !== null
                ? `Daftar Pesanan Ditemukan (${displayedOrders.length})`
                : `Riwayat Pesanan di Perangkat Ini (${displayedOrders.length})`}
            </span>
            {displayedOrders.map((o) => (
              <Link
                key={o.ref}
                href={`/pesanan/${o.ref}`}
                className="bg-white rounded-2xl p-4 border border-pink-100 shadow-sm hover:shadow-pink-sm transition-all flex items-center justify-between gap-3 group"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-mono font-bold text-xs text-brand-pink">{o.ref}</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold font-nunito">
                      {ORDER_STATUS_LABELS[o.orderStatus as keyof typeof ORDER_STATUS_LABELS] || "Menunggu Konfirmasi"}
                    </span>
                  </div>
                  {o.customerName && (
                    <p className="text-xs font-bold text-brand-dark-blue font-nunito truncate">
                      {o.customerName}
                    </p>
                  )}
                  <p className="text-xs text-gray-600 font-nunito">
                    {o.items?.length || 1} menu • Rp {Number(o.totalAmount ?? o.subtotal ?? 0).toLocaleString("id-ID")}
                  </p>
                  <span className="text-[10px] text-gray-400 font-nunito">
                    {new Date(o.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-pink-50 group-hover:bg-brand-pink group-hover:text-white text-brand-pink flex items-center justify-center transition-colors flex-shrink-0">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
