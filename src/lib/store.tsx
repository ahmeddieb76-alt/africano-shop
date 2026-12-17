'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { seedConversations, seedListings } from './data';
import { L } from './localized';
import type { Conversation, Listing, Order, OrderStatus } from './types';

const STORAGE_KEY = 'africano-market:v1';

interface Persisted {
  userListings: Listing[];
  orders: Order[];
  conversations: Conversation[];
}

interface AppState {
  hydrated: boolean;
  listings: Listing[];
  orders: Order[];
  conversations: Conversation[];
  getListing: (id: string) => Listing | undefined;
  addListing: (listing: Listing) => void;
  placeOrder: (order: Order) => void;
  setOrderStatus: (orderId: string, status: OrderStatus) => void;
  ensureConversation: (sellerId: string, listingId: string) => string;
  sendMessage: (conversationId: string, text: string) => void;
}

const AppContext = createContext<AppState | null>(null);

export function conversationId(sellerId: string, listingId: string): string {
  return `conv-${sellerId}-${listingId}`;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [userListings, setUserListings] = useState<Listing[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>(seedConversations);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Persisted>;
        if (Array.isArray(parsed.userListings)) setUserListings(parsed.userListings);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
        if (Array.isArray(parsed.conversations) && parsed.conversations.length > 0) {
          setConversations(parsed.conversations);
        }
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: Persisted = { userListings, orders, conversations };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // storage full or unavailable
    }
  }, [hydrated, userListings, orders, conversations]);

  const value = useMemo<AppState>(() => {
    const listings = [...userListings, ...seedListings];
    return {
      hydrated,
      listings,
      orders,
      conversations,
      getListing: (id) => listings.find((l) => l.id === id),
      addListing: (listing) => setUserListings((prev) => [listing, ...prev]),
      placeOrder: (order) => setOrders((prev) => [order, ...prev]),
      setOrderStatus: (orderId, status) =>
        setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o))),
      ensureConversation: (sellerId, listingId) => {
        const id = conversationId(sellerId, listingId);
        setConversations((prev) =>
          prev.some((c) => c.id === id)
            ? prev
            : [...prev, { id, sellerId, listingId, messages: [] }],
        );
        return id;
      },
      sendMessage: (conversationIdValue, text) =>
        setConversations((prev) =>
          prev.map((c) =>
            c.id === conversationIdValue
              ? {
                  ...c,
                  messages: [
                    ...c.messages,
                    {
                      id: `m-${Date.now()}`,
                      from: 'me',
                      text: L(text, text, text),
                      at: new Date().toISOString(),
                    },
                  ],
                }
              : c,
          ),
        ),
    };
  }, [hydrated, userListings, orders, conversations]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
