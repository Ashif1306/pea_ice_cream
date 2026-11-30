import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { generateGuestToken } from "@/lib/supabase/guest-token";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const ORDERS_FILE = path.join(process.cwd(), "data", "orders.json");

function readFallbackOrders(): any[] {
  try {
    if (fs.existsSync(ORDERS_FILE)) {
      const raw = fs.readFileSync(ORDERS_FILE, "utf-8");
      const list = JSON.parse(raw);
      return Array.isArray(list) ? list : [];
    }
  } catch (e) {
    console.error("Gagal membaca fallback orders:", e);
  }
  return [];
}

function normalizeCoreDigits(phone: string): string {
  const digits = (phone || "").replace(/\D/g, "");
  if (digits.startsWith("62")) return digits.slice(2);
  if (digits.startsWith("0")) return digits.slice(1);
  return digits;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = (searchParams.get("q") || "").trim();

    if (!q) {
      return NextResponse.json(
        { error: "Masukkan nomor HP/WhatsApp atau nomor referensi pesanan." },
        { status: 400 }
      );
    }

    const isRefQuery = q.toUpperCase().startsWith("PEA-");
    const coreDigits = normalizeCoreDigits(q);

    if (!isRefQuery && coreDigits.length < 8) {
      return NextResponse.json(
        { error: "Nomor HP minimal 8 digit (contoh: 082246715501)." },
        { status: 400 }
      );
    }

    let matchedOrders: any[] = [];
    const supabase = createAdminClient() || createClient();

    if (supabase) {
      let query = supabase
        .from("orders")
        .select(
          `
          id,
          ref,
          customer_name,
          customer_phone,
          delivery_method,
          payment_method,
          subtotal,
          delivery_fee,
          total_amount,
          order_status,
          payment_status,
          created_at,
          order_items (
            id,
            product_name_snapshot,
            quantity,
            size,
            unit_price,
            subtotal,
            flavor_snapshot
          )
        `
        )
        .order("created_at", { ascending: false })
        .limit(30);

      if (isRefQuery) {
        query = query.ilike("ref", `%${q}%`);
      } else {
        query = query.ilike("customer_phone", `%${coreDigits}%`);
      }

      const { data, error } = await query;
      if (!error && Array.isArray(data)) {
        matchedOrders = data;
      }
    }

    // Fallback to local orders.json if Supabase returned nothing
    if (matchedOrders.length === 0) {
      const localOrders = readFallbackOrders();
      matchedOrders = localOrders.filter((o) => {
        if (isRefQuery) {
          return String(o.ref || "").toUpperCase().includes(q.toUpperCase());
        }
        const oCore = normalizeCoreDigits(String(o.customer_phone || ""));
        return oCore && oCore.includes(coreDigits);
      });
    }

    const formatted = matchedOrders.map((o) => ({
      ref: o.ref,
      customerName: o.customer_name,
      deliveryMethod: o.delivery_method,
      paymentMethod: o.payment_method,
      subtotal: o.subtotal,
      deliveryFee: o.delivery_fee,
      totalAmount: o.total_amount,
      orderStatus: o.order_status,
      paymentStatus: o.payment_status,
      createdAt: o.created_at,
      items: o.order_items || o.items || [],
    }));

    const response = NextResponse.json({
      success: true,
      orders: formatted,
    });

    // Grant guest view cookies for matched orders so detail page works seamlessly
    for (const o of formatted.slice(0, 15)) {
      if (o.ref) {
        const { token } = generateGuestToken(o.ref);
        response.cookies.set(`pea_guest_token_${o.ref}`, token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 7,
        });
      }
    }

    return response;
  } catch (err: any) {
    console.error("GET /api/orders/search error:", err);
    return NextResponse.json(
      { error: err.message || "Gagal mencari riwayat pesanan." },
      { status: 500 }
    );
  }
}
