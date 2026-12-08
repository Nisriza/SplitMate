import React from 'react';
import { ArrowRight, Building2, Receipt, Users, Wallet } from 'lucide-react';

interface HomePageProps {
  onGetStarted: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-linear-to-b from-slate-50 via-white to-blue-50/30 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <div className="w-full max-w-3xl rounded-3xl border border-slate-200/80 bg-white/90 p-7 text-center shadow-xl shadow-slate-100/70 backdrop-blur-sm sm:p-10">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-lg shadow-blue-100">
            <Building2 className="h-7 w-7" />
          </div>

          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600/80">
            Shared bills, made simple
          </p>

          <h1 className="font-display text-3xl font-black tracking-tight text-slate-850 sm:text-4xl">
            Split<span className="text-blue-600">Mate</span>
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-base font-semibold text-slate-600 sm:text-lg">
            Split the bill, keep the bond.
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-[15px]">
            Track shared expenses with your housemates, see who owes what, and settle up without awkward money talks.
            Simple, clear, and made for everyday living together.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              id="home-get-started-btn"
              onClick={onGetStarted}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-blue-700 cursor-pointer sm:w-auto"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-xs text-slate-400">Sign in or create an account to start splitting.</p>
          </div>
        </div>

        <div className="mt-8 grid w-full max-w-4xl gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 inline-flex rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <Receipt className="h-5 w-5" />
            </div>
            <h2 className="text-sm font-bold text-slate-800">Track shared bills</h2>
            <p className="mt-1.5 text-xs leading-5 text-slate-500">
              Add expenses in seconds and keep every household bill in one place.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 inline-flex rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
              <Users className="h-5 w-5" />
            </div>
            <h2 className="text-sm font-bold text-slate-800">Know who owes what</h2>
            <p className="mt-1.5 text-xs leading-5 text-slate-500">
              Split costs fairly and see balances clearly, so everyone stays on the same page.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 inline-flex rounded-xl bg-amber-50 p-2.5 text-amber-600">
              <Wallet className="h-5 w-5" />
            </div>
            <h2 className="text-sm font-bold text-slate-800">Settle up smoothly</h2>
            <p className="mt-1.5 text-xs leading-5 text-slate-500">
              Record payments and reminders easily, without the awkward follow-ups.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
