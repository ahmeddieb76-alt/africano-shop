'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { sellerById } from '@/lib/data';
import { useI18n } from '@/lib/i18n';
import { useApp } from '@/lib/store';

export default function ChatPage() {
  const { conversations, listings, sendMessage } = useApp();
  const { t, pick, dateTime } = useI18n();
  const [activeId, setActiveId] = useState('');
  const [draft, setDraft] = useState('');
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('c');
    if (fromUrl) setActiveId(fromUrl);
  }, []);

  useEffect(() => {
    if (!activeId && conversations.length > 0) setActiveId(conversations[0].id);
  }, [activeId, conversations]);

  const active = conversations.find((conversation) => conversation.id === activeId) ?? conversations[0];
  const activeSeller = active ? sellerById(active.sellerId) : null;
  const activeListing = active ? listings.find((listing) => listing.id === active.listingId) : undefined;

  useEffect(() => {
    const element = listRef.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [active?.messages.length, activeId]);

  const send = () => {
    const text = draft.trim();
    if (!text || !active) return;
    sendMessage(active.id, text);
    setDraft('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-xl font-extrabold text-ink">{t('chat.title')}</h1>
      <p className="mt-1 text-sm text-muted">{t('chat.sub')}</p>

      {conversations.length === 0 ? (
        <div className="card mt-6 text-center">
          <p className="text-sm font-bold text-ink">{t('chat.emptyTitle')}</p>
          <p className="mt-1 text-xs text-muted">{t('chat.emptyText')}</p>
          <Link href="/" className="btn-primary mt-4">
            {t('chat.browse')}
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 overflow-hidden rounded-xl2 border border-line bg-white shadow-card md:grid-cols-[280px_1fr]">
          <aside className="border-line md:border-e">
            <ul className="max-h-72 divide-y divide-line overflow-y-auto md:max-h-[560px]">
              {conversations.map((conversation) => {
                const seller = sellerById(conversation.sellerId);
                const listing = listings.find((item) => item.id === conversation.listingId);
                const last = conversation.messages[conversation.messages.length - 1];
                const selected = active?.id === conversation.id;
                return (
                  <li key={conversation.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(conversation.id)}
                      className={
                        selected
                          ? 'flex w-full items-start gap-3 bg-brand-light/60 px-3 py-3 text-start'
                          : 'flex w-full items-start gap-3 px-3 py-3 text-start transition hover:bg-canvas'
                      }
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-white">
                        {pick(seller.name).slice(0, 1)}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-extrabold text-ink">{pick(seller.name)}</span>
                        <span className="block truncate text-[11px] text-muted">
                          {listing ? pick(listing.title) : t('chat.deleted')}
                        </span>
                        <span className="mt-0.5 block truncate text-[11px] text-muted/80">
                          {last ? pick(last.text) : t('chat.start')}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <section className="flex min-h-[420px] flex-col">
            <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-ink">{activeSeller ? pick(activeSeller.name) : ''}</p>
                {activeListing && (
                  <Link href={`/listing/${activeListing.id}`} className="block truncate text-[11px] text-brand hover:underline">
                    {pick(activeListing.title)}
                  </Link>
                )}
              </div>
              {activeListing && (
                <span className="shrink-0 rounded-lg bg-canvas px-2 py-1 text-[11px] font-bold text-muted">
                  {pick(activeListing.city)}
                </span>
              )}
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-canvas/60 px-4 py-4">
              {active?.messages.length === 0 && (
                <p className="mx-auto max-w-xs rounded-xl bg-white px-3 py-2 text-center text-[11px] text-muted ring-1 ring-line">
                  {t('chat.prompt')}
                </p>
              )}
              {active?.messages.map((message) => {
                const mine = message.from === 'me';
                return (
                  <div key={message.id} className={`flex ${mine ? 'justify-start' : 'justify-end'}`}>
                    <div
                      className={
                        mine
                          ? 'max-w-[80%] rounded-2xl rounded-tr-sm bg-brand px-3.5 py-2 text-white'
                          : 'max-w-[80%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2 text-ink ring-1 ring-line'
                      }
                    >
                      <p className="text-xs leading-6">{pick(message.text)}</p>
                      <p className={`mt-1 text-[10px] ${mine ? 'text-white/60' : 'text-muted'}`}>{dateTime(message.at)}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2 border-t border-line px-3 py-3">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') send();
                }}
                placeholder={t('chat.placeholder')}
                className="field"
              />
              <button type="button" onClick={send} className="btn-primary shrink-0">
                {t('chat.send')}
              </button>
            </div>
          </section>
        </div>
      )}

      <p className="mt-3 text-center text-[11px] text-muted">{t('chat.localNote')}</p>
    </div>
  );
}
