"use client";

import React, { useMemo, useState } from "react";

export default function SellerProfitCalculatorPage() {
  // 5 Inputs
  const [sellingPrice, setSellingPrice] = useState<string>("2500");
  const [productCost, setProductCost] = useState<string>("1200");
  const [platformFeePercent, setPlatformFeePercent] = useState<string>("10");
  const [shippingCost, setShippingCost] = useState<string>("200");
  const [marketingCost, setMarketingCost] = useState<string>("150");

  // 4 Calculated Outputs
  const calculations = useMemo(() => {
    const price = Math.max(0, parseFloat(sellingPrice) || 0);
    const cogs = Math.max(0, parseFloat(productCost) || 0);
    const feePct = Math.max(0, parseFloat(platformFeePercent) || 0);
    const shipping = Math.max(0, parseFloat(shippingCost) || 0);
    const ads = Math.max(0, parseFloat(marketingCost) || 0);

    const platformFee = (price * feePct) / 100;
    const totalExpenses = cogs + platformFee + shipping + ads;
    const netProfit = price - totalExpenses;
    const profitMargin = price > 0 ? (netProfit / price) * 100 : 0;

    return {
      platformFee,
      totalExpenses,
      netProfit,
      profitMargin,
    };
  }, [sellingPrice, productCost, platformFeePercent, shippingCost, marketingCost]);

  const formatPKR = (value: number) =>
    new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center sm:text-left">
          <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 border border-emerald-500/20">
            Seller Analytics
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Seller Profit Calculator
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Calculate platform fees, total costs, net profit, and margin per order.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Inputs Card (5 Inputs) */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-white mb-4">Order Inputs</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  1. Selling Price (PKR)
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  2. Product / Sourcing Cost (PKR)
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={productCost}
                  onChange={(e) => setProductCost(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  3. Platform / Marketplace Fee (%)
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={platformFeePercent}
                  onChange={(e) => setPlatformFeePercent(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  4. Packaging & Shipping Cost (PKR)
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={shippingCost}
                  onChange={(e) => setShippingCost(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  5. Ads & Marketing Cost (PKR)
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={marketingCost}
                  onChange={(e) => setMarketingCost(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Outputs Card (4 Calculated Outputs) */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6 shadow-xl flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white mb-4">Calculated Summary</h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                  <p className="text-xs text-slate-400">1. Platform Fee</p>
                  <p className="mt-1 text-xl font-bold text-amber-400">
                    {formatPKR(calculations.platformFee)}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                  <p className="text-xs text-slate-400">2. Total Expenses</p>
                  <p className="mt-1 text-xl font-bold text-rose-400">
                    {formatPKR(calculations.totalExpenses)}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                  <p className="text-xs text-slate-400">3. Net Profit</p>
                  <p
                    className={`mt-1 text-xl font-bold ${
                      calculations.netProfit >= 0 ? "text-emerald-400" : "text-rose-500"
                    }`}
                  >
                    {formatPKR(calculations.netProfit)}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                  <p className="text-xs text-slate-400">4. Profit Margin</p>
                  <p
                    className={`mt-1 text-xl font-bold ${
                      calculations.profitMargin >= 0 ? "text-cyan-400" : "text-rose-500"
                    }`}
                  >
                    {calculations.profitMargin.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5 text-xs text-slate-400">
              Responsive on mobile and desktop. Adjust any input field to recalculate live.
            </div>
          </section>
        </div>
      </div>
    </main>
  )}