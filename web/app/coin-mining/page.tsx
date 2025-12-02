"use client";

import { useState, useEffect } from "react";

interface Coin {
  id: string;
  value: number;
}

export default function CoinMining() {
  const [totalAmount, setTotalAmount] = useState(100);
  const [coinQty, setCoinQty] = useState(10);
  const [pool, setPool] = useState<Coin[]>([]);
  const [visibleCoins, setVisibleCoins] = useState<Coin[]>([]);
  const [pendingClicks, setPendingClicks] = useState<Record<string, number>>({});
  const [countdown, setCountdown] = useState(0);
  const displayLimit = 7;

  // Initialize session
  const startSession = () => {
    const valuePerCoin = Math.floor(totalAmount / coinQty);
    const newPool: Coin[] = Array.from({ length: coinQty }, (_, i) => ({
      id: crypto.randomUUID(),
      value: valuePerCoin,
    }));
    setPool(newPool);
    setVisibleCoins(newPool.slice(0, displayLimit));
    setPendingClicks({});
    setCountdown(0);
  };

  // Simulate API POST /api/collect
  const collectCoin = (coin: Coin) => {
    // Increment pending click count
    setPendingClicks((prev) => ({
      ...prev,
      [coin.id]: (prev[coin.id] ?? 0) + 1,
    }));

    // Using an async function to better handle the promise
    const postCoin = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_ROUTE}/collect`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Coin-ID": coin.id,
          },
          body: JSON.stringify({ amount: coin.value }),
        });
        if (res.ok) {
          handleCoinAcknowledged(coin);
        }
      } catch (error) {
        console.error("Failed to collect coin:", error);
        // Optionally, revert pending click count on failure
        setPendingClicks((prev) => ({
          ...prev,
          [coin.id]: (prev[coin.id] ?? 1) - 1,
        }));
      }
    };

    postCoin();
  };

  const handleCoinAcknowledged = (coin: Coin) => {
    setPool((currentPool) => {
      const updatedPool = currentPool.filter((c) => c.id !== coin.id);
      setVisibleCoins(updatedPool.slice(0, displayLimit));
      if (updatedPool.length === 0) {
        startCountdown();
      }
      return updatedPool;
    });
  };

  const startCountdown = () => {
    setCountdown(10);
  };

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && pool.length === 0 && visibleCoins.length === 0) {
      // fetch results
      fetch(`${process.env.NEXT_PUBLIC_API_ROUTE}/results`)
        .then((res) => res.json())
        .then((data) => alert(`Collected Coins Total: ${data.coins}`));
    }
  }, [countdown]);

  useEffect(() => {
    startSession();
  }, [totalAmount, coinQty]);

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Coin Mining Simulator</h1>

      <div className="mb-4">
        <label>Total Amount:</label>
        <input
          type="number"
          min={10}
          max={1000}
          value={totalAmount}
          onChange={(e) => setTotalAmount(Number(e.target.value))}
          className="border rounded p-1 w-full"
        />
      </div>

      <div className="mb-4">
        <label>Coin Quantity:</label>
        <input
          type="number"
          min={1}
          value={coinQty}
          onChange={(e) => setCoinQty(Number(e.target.value))}
          className="border rounded p-1 w-full"
        />
      </div>

      <button
        onClick={startSession}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-6"
      >
        Start Mining
      </button>

      {pool.length > 0 && (
        <div className="grid grid-cols-7 gap-4 mb-6">
          {visibleCoins.map((coin) => (
            <button
              key={coin.id}
              onClick={() => collectCoin(coin)}
              className="bg-yellow-400 rounded-full w-12 h-12 flex items-center justify-center shadow"
            >
              {coin.value}
            </button>
          ))}
        </div>
      )}

      {countdown > 0 && (
        <div className="text-center text-xl font-bold">
          Fetching results in: {countdown}s
        </div>
      )}
    </div>
  );
}
