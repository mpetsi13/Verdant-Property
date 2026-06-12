"use client";

import { FormEvent, useEffect, useState } from "react";

type ValuationStep = 1 | 2 | 3;

type PropertyType = "house" | "apartment" | "maisonette" | "penthouse";

type BedroomCount = "1" | "2" | "3" | "4" | "5+";

const PROPERTY_TYPES: { id: PropertyType; label: string }[] = [
  { id: "house", label: "House" },
  { id: "apartment", label: "Apartment" },
  { id: "maisonette", label: "Maisonette" },
  { id: "penthouse", label: "Penthouse" },
];

const BEDROOM_OPTIONS: BedroomCount[] = ["1", "2", "3", "4", "5+"];

const microLabel =
  "tracking-widest text-[10px] uppercase text-slate-400";

interface ValuationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAddress?: string;
}

export default function ValuationModal({
  isOpen,
  onClose,
  initialAddress = "",
}: ValuationModalProps) {
  const [step, setStep] = useState<ValuationStep>(1);
  const [address, setAddress] = useState(initialAddress);
  const [propertyType, setPropertyType] = useState<PropertyType | null>(null);
  const [bedrooms, setBedrooms] = useState<BedroomCount | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      /* eslint-disable react-hooks/set-state-in-effect */
      setAddress(initialAddress);
      setStep(initialAddress.trim() ? 2 : 1);
      setPropertyType(null);
      setBedrooms(null);
      setSubmitted(false);
      /* eslint-enable react-hooks/set-state-in-effect */
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, initialAddress]);

  function handleClose() {
    onClose();
  }

  function handleStep1Submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (address.trim()) {
      setStep(2);
    }
  }

  function handlePropertyTypeSelect(type: PropertyType) {
    setPropertyType(type);
    setStep(3);
  }

  function handleGenerateDossier() {
    if (!bedrooms) return;
    setSubmitted(true);
  }

  const progressPercent = submitted ? 100 : (step / 3) * 100;

  return (
    <>
      <div
        className={`fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={handleClose}
        aria-hidden={!isOpen}
      />
      <div
        className={`fixed inset-0 z-[90] flex items-center justify-center p-4 transition-all duration-300 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Instant Valuation"
      >
        <div
          className={`relative w-full max-w-md overflow-hidden rounded-2xl border border-white/20 bg-white/15 p-8 pt-10 shadow-2xl backdrop-blur-xl transition-transform duration-300 ${
            isOpen ? "scale-100" : "scale-95"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Progress track */}
          <div className="absolute left-0 right-0 top-0 h-px bg-white/20">
            <div
              className="h-full bg-white/70 transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="absolute right-4 top-4 text-white/60 transition-colors hover:text-white"
            aria-label="Close valuation modal"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          {submitted ? (
            <div className="text-center">
              <h2 className="font-serif text-2xl text-white">
                Valuation Dossier Requested
              </h2>
              <p className={`mt-4 leading-relaxed ${microLabel}`}>
                Our advisory team will prepare a bespoke valuation for your{" "}
                {propertyType} at {address}. We will be in touch shortly.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-8 w-full bg-slate-900 px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-white transition-colors hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          ) : step === 1 ? (
            <div className="transition-opacity duration-300">
              <h2 className="font-serif text-2xl text-white">
                Where is your property located?
              </h2>
              <p className={`mt-2 ${microLabel}`}>
                Step 1 of 3 — Location
              </p>
              <form onSubmit={handleStep1Submit} className="mt-8">
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter postcode or street address..."
                  className="w-full border-0 border-b border-white/30 bg-transparent py-3 text-base text-white placeholder:text-white/50 focus:border-white focus:outline-none"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={!address.trim()}
                  className="mt-8 w-full bg-white/90 px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-slate-900 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Continue
                </button>
              </form>
            </div>
          ) : step === 2 ? (
            <div className="transition-opacity duration-300">
              <h2 className="font-serif text-2xl text-white">
                What type of property?
              </h2>
              <p className={`mt-2 ${microLabel}`}>
                Step 2 of 3 — Property type
              </p>
              <p className={`mt-1 ${microLabel}`}>{address}</p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {PROPERTY_TYPES.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => handlePropertyTypeSelect(type.id)}
                    className={`mx-auto flex min-h-[5.5rem] w-full items-center justify-center border px-4 py-8 text-center transition-all duration-300 hover:scale-[1.02] ${
                      propertyType === type.id
                        ? "border-slate-700 bg-white/20"
                        : "border-white/10 bg-transparent hover:border-slate-700"
                    }`}
                  >
                    <span className={microLabel}>{type.label}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className={`mt-6 ${microLabel} transition-colors hover:text-white`}
              >
                Back
              </button>
            </div>
          ) : (
            <div className="transition-opacity duration-300">
              <div className="rounded-xl bg-[#F4F2EE]/95 p-6">
                <h2 className="font-serif text-2xl text-[#0f1115]">
                  How many bedrooms?
                </h2>
                <p className={`mt-1 ${microLabel}`}>
                  Step 3 of 3 — Bedrooms
                </p>
                <p className={`mt-2 capitalize ${microLabel}`}>
                  {propertyType} · {address}
                </p>
                <p className={`mt-6 ${microLabel}`}>
                  Number of bedrooms
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {BEDROOM_OPTIONS.map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setBedrooms(count)}
                      className={`mx-auto flex min-w-[2.75rem] items-center justify-center rounded-full border px-4 py-2 text-center transition-colors duration-300 ${
                        bedrooms === count
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-100 text-slate-800 hover:border-slate-700"
                      }`}
                    >
                      <span
                        className={
                          bedrooms === count
                            ? "tracking-widest text-[10px] uppercase text-white"
                            : microLabel
                        }
                      >
                        {count}
                      </span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleGenerateDossier}
                  disabled={!bedrooms}
                  className="mt-8 w-full bg-slate-900 px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Generate Valuation Dossier
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className={`mt-4 w-full ${microLabel} transition-colors hover:text-slate-900`}
                >
                  Back
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
