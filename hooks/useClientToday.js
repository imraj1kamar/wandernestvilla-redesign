"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
const getServerToday = () => "";

function getClientToday() {
  return new Date().toISOString().split("T")[0];
}

/**
 * Returns today's YYYY-MM-DD date string strictly on the client so
 * Next.js Cache Components prerendering never evaluates `new Date()`.
 */
export default function useClientToday() {
  return useSyncExternalStore(emptySubscribe, getClientToday, getServerToday);
}
