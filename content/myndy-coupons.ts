export type DemoCouponStatus = "active" | "expired";

export interface MyndyDemoCoupon {
  id: string;
  name: string;
  description: string;
  code: string;
  discount: string;
  validUntil: string;
  usage: string;
  status: DemoCouponStatus;
  image: string;
}

export const myndyDemoCoupons: readonly MyndyDemoCoupon[] = [
  { id: "internaltest", name: "INTERNALTEST", description: "Internal testing - total drops to $2", code: "INTERNALTEST", discount: "$2 for 1 month(s)", validUntil: "Dec 31, 2027 · 06:00 AM", usage: "0 / ∞", status: "active", image: "/images/coupons/myndy-coupons-01.png" },
  { id: "redspectrum-web", name: "REDSPECTRUM_WEB", description: "REDSPECTRUM_WEB", code: "REDSPECTRUM_WEB", discount: "60.03% off", validUntil: "Jul 31, 2028 · 06:00 AM", usage: "1 / ∞", status: "active", image: "/images/coupons/myndy-coupons-01.png" },
  { id: "internal-test", name: "INTERNAL_TEST", description: "for internal payment test by upal", code: "INTERNAL_TEST", discount: "$1.5 for 2 month(s)", validUntil: "Sep 16, 2026 · 06:00 AM", usage: "0 / ∞", status: "expired", image: "/images/coupons/myndy-coupons-01.png" },
  { id: "manualact", name: "ManualAct", description: "ManualAct", code: "MANUALACT", discount: "100% off", validUntil: "Aug 19, 2030 · 06:00 AM", usage: "0 / ∞", status: "active", image: "/images/coupons/myndy-coupons-01.png" },
  { id: "summer", name: "SUMMER", description: "No description", code: "RED10MYNDY", discount: "10% off", validUntil: "Apr 30, 2027 · 06:00 AM", usage: "0 / ∞", status: "active", image: "/images/coupons/myndy-coupons-01.png" },
  { id: "redspectrum19", name: "REDSPECTRUM19", description: "REDSPECTRUM19", code: "REDSPECTRUM19", discount: "80.04% off", validUntil: "Nov 30, 2026 · 06:00 AM", usage: "13 / ∞", status: "active", image: "/images/coupons/myndy-coupons-01.png" },
  { id: "getmyndy19", name: "GETMYNDY19", description: "GETMYNDY19", code: "GETMYNDY19", discount: "80.04002% off", validUntil: "Jan 31, 2027 · 06:00 AM", usage: "1 / ∞", status: "active", image: "/images/coupons/myndy-coupons-01.png" },
  { id: "myndy11", name: "myndy11", description: "No description", code: "MYNDY11", discount: "$11 for 9 month(s)", validUntil: "Apr 06, 2026 · 06:00 AM", usage: "0 / ∞", status: "expired", image: "/images/coupons/myndy-coupons-01.png" },
  { id: "mynd20", name: "MYND20", description: "20% OFF on all products", code: "MYND20", discount: "20% off", validUntil: "Sep 30, 2026 · 06:00 AM", usage: "0 / ∞", status: "expired", image: "/images/coupons/myndy-coupons-01.png" },
  { id: "redspectrum", name: "REDSPECTRUM", description: "No description", code: "REDSPECTRUM", discount: "90.05% off", validUntil: "May 31, 2026 · 06:00 AM", usage: "22 / ∞", status: "expired", image: "/images/coupons/myndy-coupons-02.png" },
  { id: "myndy90", name: "MYNDY90", description: "No description", code: "MYNDY90", discount: "90.05% off", validUntil: "Jun 30, 2032 · 06:00 AM", usage: "2 / ∞", status: "active", image: "/images/coupons/myndy-coupons-02.png" },
  { id: "cakeologi", name: "CAKEOLOGI", description: "20% off - Business Phone Number", code: "CAKEOLOGI", discount: "20% off", validUntil: "May 31, 2027 · 06:00 AM", usage: "0 / ∞", status: "active", image: "/images/coupons/myndy-coupons-02.png" },
  { id: "0zero", name: "0ZERO", description: "100", code: "0ZERO", discount: "90% off", validUntil: "Jan 27, 2027 · 06:00 AM", usage: "3 / ∞", status: "active", image: "/images/coupons/myndy-coupons-02.png" },
  { id: "mynd50", name: "MYND50", description: "No description", code: "MYND50", discount: "50% off", validUntil: "Mar 30, 2026 · 06:00 AM", usage: "0 / ∞", status: "expired", image: "/images/coupons/myndy-coupons-02.png" },
  { id: "red50", name: "RED50", description: "Red Spectrum Phone Affiliate", code: "RED50", discount: "50% off", validUntil: "Mar 30, 2026 · 06:00 AM", usage: "0 / ∞", status: "expired", image: "/images/coupons/myndy-coupons-02.png" },
  { id: "test", name: "TEST", description: "No description", code: "TEST", discount: "50% off", validUntil: "Feb 12, 2026 · 06:00 AM", usage: "1 / 1", status: "expired", image: "/images/coupons/myndy-coupons-02.png" },
  { id: "one", name: "One Dollar Special", description: "Special promotional price - Get any plan with this offer", code: "ONE", discount: "$1 for 1 month(s)", validUntil: "Dec 31, 2027 · 06:00 AM", usage: "10 / ∞", status: "active", image: "/images/coupons/myndy-coupons-02.png" },
  { id: "nasirtest999", name: "nasirtest999", description: "nasirtest999", code: "NASIRTEST99", discount: "99% off", validUntil: "Dec 31, 2026 · 06:00 AM", usage: "0 / ∞", status: "active", image: "/images/coupons/myndy-coupons-02.png" },
  { id: "zero", name: "for testing price, zero", description: "Get any plan for just $0", code: "ZERO", discount: "$0.01 for 1 month(s)", validUntil: "Dec 31, 2025 · 06:00 AM", usage: "0 / ∞", status: "expired", image: "/images/coupons/myndy-coupons-03.png" },
  { id: "trial499", name: "Trial for $4.99", description: "Get any plan for just $4.99", code: "TRIAL499", discount: "$4.99 for 1 month(s)", validUntil: "Dec 31, 2025 · 06:00 AM", usage: "0 / ∞", status: "expired", image: "/images/coupons/myndy-coupons-03.png" },
  { id: "499", name: "Special First Month Offer", description: "Get any package for just $4.99 for the first month", code: "499", discount: "$4.99 for 1 month(s)", validUntil: "Dec 31, 2025 · 06:00 AM", usage: "60 / ∞", status: "expired", image: "/images/coupons/myndy-coupons-03.png" },
  { id: "welcome99", name: "Welcome 99% Off", description: "99% off on all plans", code: "WELCOME99", discount: "99% off", validUntil: "Dec 31, 2025 · 06:00 AM", usage: "1 / 1000", status: "expired", image: "/images/coupons/myndy-coupons-03.png" },
  { id: "welcome50", name: "Welcome Bonus", description: "$50 off on first purchase", code: "WELCOME50", discount: "$50 off", validUntil: "Dec 31, 2025 · 06:00 AM", usage: "0 / ∞", status: "expired", image: "/images/coupons/myndy-coupons-03.png" },
] as const;
