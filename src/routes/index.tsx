import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { IntroFlow } from "@/components/IntroFlow";
import { AuthFlow } from "@/components/AuthFlow";
import { VerifyFlow } from "@/components/VerifyFlow";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  BriefcaseBusiness,
  Camera,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  Clock3,
  Droplets,
  Heart,
  Hammer,
  Home,
  MapPin,
  Plus,
  MessageCircle,
  PartyPopper,
  Search,
  Send,
  ShieldCheck,
  Shirt,
  Snowflake,
  Sparkles,
  Star,
  Trash2,
  Truck,
  UserRound,
  Zap,
  Scissors,
} from "lucide-react";
import shiftnearLogo from "@/assets/shiftnear-logo.png.asset.json";
import cleaningPortrait from "@/assets/provider-cleaning.jpg";
import electricianPortrait from "@/assets/provider-electrician.jpg";
import hairPortrait from "@/assets/provider-hair.jpg";
import plumbingHero from "@/assets/lagos-service-hero.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShiftNear — Find trusted local services in Lagos" },
      {
        name: "description",
        content: "Find and book trusted local professionals across Lagos, Nigeria.",
      },
      { property: "og:title", content: "ShiftNear — Find trusted local services in Lagos" },
      {
        property: "og:description",
        content: "Discover trusted local professionals and book the help you need across Lagos, Nigeria.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type ServiceCategory =
  | "Cleaning"
  | "Electrical"
  | "Plumbing"
  | "Hair & beauty"
  | "Carpentry"
  | "Moving"
  | "Laundry"
  | "AC repair"
  | "Events";
type AppView = "home" | "search" | "bookings" | "messages" | "saved" | "profile" | "vendor";
type AccountMode = "customer" | "vendor";

type AccountProfile = { fullName: string; email: string; phone: string };
type ServicePrice = { id: string; name: string; amount: string; unit: string };
type BusinessProfile = {
  name: string;
  industry: string;
  address: string;
  area: string;
  about: string;
  travelFee: string;
  isLive: boolean;
  prices: ServicePrice[];
};

const BUSINESS_CURRENCY = "NGN";
const BUSINESS_INDUSTRIES = [
  "Beauty & Skincare",
  "Hair & beauty",
  "Fashion & Apparel",
  "Electronics & Gadgets",
  "Food & Groceries",
  "Furniture & Homes",
  "Health & Wellness",
  "Services",
  "Digital Products",
  "Other",
];

const HAIR_BEAUTY_REFERENCES = [
  { name: "Wash & drying", amount: "3300", unit: "per service" },
  { name: "Regular cornrows", amount: "4500", unit: "per service" },
  { name: "Knotless braids · medium", amount: "30000", unit: "per service" },
];

type Provider = {
  id: number;
  name: string;
  business: string;
  service: ServiceCategory;
  area: string;
  rating: string;
  reviews: number;
  price: string;
  experience: string;
  image: string;
  imageAlt: string;
  initials: string;
};

const providers: Provider[] = [
  {
    id: 1,
    name: "Amara Okafor",
    business: "FreshNest Home Care",
    service: "Cleaning",
    area: "Lekki Phase 1",
    rating: "4.9",
    reviews: 124,
    price: "₦18,000",
    experience: "6 years experience",
    image: cleaningPortrait,
    imageAlt: "A home cleaning professional in a bright Lagos apartment",
    initials: "AO",
  },
  {
    id: 2,
    name: "Tunde Adebayo",
    business: "Current & Co.",
    service: "Electrical",
    area: "Ikeja GRA",
    rating: "4.8",
    reviews: 89,
    price: "₦15,000",
    experience: "8 years experience",
    image: electricianPortrait,
    imageAlt: "An electrician ready for a service visit",
    initials: "TA",
  },
  {
    id: 3,
    name: "Zainab Bello",
    business: "The Braid Room",
    service: "Hair & beauty",
    area: "Yaba",
    rating: "5.0",
    reviews: 67,
    price: "₦22,000",
    experience: "5 years experience",
    image: hairPortrait,
    imageAlt: "A hairstylist in a Lagos beauty studio",
    initials: "ZB",
  },
  {
    id: 4,
    name: "Chidi Eze",
    business: "EasyFlow Plumbing",
    service: "Plumbing",
    area: "Victoria Island",
    rating: "4.9",
    reviews: 103,
    price: "₦12,500",
    experience: "7 years experience",
    image: plumbingHero,
    imageAlt: "A plumber working in a bright Lagos kitchen",
    initials: "CE",
  },
  {
    id: 5,
    name: "Kemi Adeyemi",
    business: "Washday Lagos",
    service: "Laundry",
    area: "Surulere",
    rating: "4.8",
    reviews: 56,
    price: "₦8,000",
    experience: "4 years experience",
    image: cleaningPortrait,
    imageAlt: "A local home-care professional",
    initials: "KA",
  },
  {
    id: 6,
    name: "Femi Williams",
    business: "CoolSpace Services",
    service: "AC repair",
    area: "Ikoyi",
    rating: "4.9",
    reviews: 74,
    price: "₦20,000",
    experience: "9 years experience",
    image: electricianPortrait,
    imageAlt: "A Lagos technician with a professional toolkit",
    initials: "FW",
  },
];

const categories = [
  { name: "Plumbing" as const, icon: Droplets, tone: "sky" },
  { name: "Hair & beauty" as const, icon: Scissors, tone: "rose" },
  { name: "Carpentry" as const, icon: Hammer, tone: "citrus" },
  { name: "Cleaning" as const, icon: Sparkles, tone: "mint" },
  { name: "Electrical" as const, icon: Zap, tone: "citrus" },
  { name: "Moving" as const, icon: Truck, tone: "lavender" },
  { name: "Laundry" as const, icon: Shirt, tone: "peach" },
  { name: "AC repair" as const, icon: Snowflake, tone: "sky" },
  { name: "Events" as const, icon: PartyPopper, tone: "citrus" },
];

const areas = ["All Lagos", "Yaba", "Lekki", "Ikeja", "Surulere", "Victoria Island", "Ikoyi", "Maryland"];

function displayArea(area: string) {
  return area === "All Lagos" ? area : `${area}, Lagos`;
}

function initialsFor(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function formatNaira(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount)
    ? new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(amount)
    : value;
}

type BookingRequest = {
  id: number;
  provider: Provider;
  date: string;
  note: string;
};

export function Index() {
  const [introDone, setIntroDone] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [view, setView] = useState<AppView>("home");
  const [accountMode, setAccountMode] = useState<AccountMode>("customer");
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | "All services">(
    "All services",
  );
  const [area, setArea] = useState("All Lagos");
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [bookingFor, setBookingFor] = useState<Provider | null>(null);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingNote, setBookingNote] = useState("");
  const [bookingComplete, setBookingComplete] = useState<BookingRequest | null>(null);
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [activeChat, setActiveChat] = useState(providers[0]);
  const [message, setMessage] = useState("");
  const [sentMessages, setSentMessages] = useState<string[]>([]);

  const visibleProviders = useMemo(() => {
    const search = query.trim().toLowerCase();
    return providers.filter((provider) => {
      const matchesView = view !== "saved" || savedIds.includes(provider.id);
      const matchesCategory =
        activeCategory === "All services" || provider.service === activeCategory;
      const matchesArea =
        area === "All Lagos" ||
        provider.area.toLowerCase().includes(area.toLowerCase()) ||
        (area === "Lekki" && provider.area.toLowerCase().includes("lekki"));
      const matchesQuery =
        search.length === 0 ||
        `${provider.name} ${provider.business} ${provider.service} ${provider.area}`
          .toLowerCase()
          .includes(search);
      return matchesView && matchesCategory && matchesArea && matchesQuery;
    });
  }, [activeCategory, area, query, savedIds, view]);

  const openBooking = (provider: Provider) => {
    setBookingFor(provider);
    setBookingComplete(null);
    setBookingDate("");
    setBookingNote("");
  };

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!bookingFor || !bookingDate) return;
    const nextBooking = {
      id: Date.now(),
      provider: bookingFor,
      date: bookingDate,
      note: bookingNote.trim(),
    };
    setBookings((current) => [nextBooking, ...current]);
    setBookingComplete(nextBooking);
  };

  const toggleSaved = (providerId: number) => {
    setSavedIds((current) =>
      current.includes(providerId)
        ? current.filter((savedId) => savedId !== providerId)
        : [...current, providerId],
    );
  };

  const changeView = (nextView: AppView) => {
    setView(nextView);
    if (nextView !== "saved") {
      setActiveCategory("All services");
      setQuery("");
    }
  };

  const startChat = (provider: Provider) => {
    setActiveChat(provider);
    setSentMessages([]);
    setView("messages");
  };

  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;
    setSentMessages((current) => [...current, trimmed]);
    setMessage("");
  };

  const [verifyRole, setVerifyRole] = useState<"provider" | "customer" | null>(null);
  const [vendorVerified, setVendorVerified] = useState(false);
  if (!introDone) return <IntroFlow onDone={() => setIntroDone(true)} />;
  if (verifyRole)
    return (
      <VerifyFlow
        role={verifyRole}
        onBack={() => setVerifyRole(null)}
        onDone={() => {
          setAccountMode(verifyRole === "provider" ? "vendor" : "customer");
          if (verifyRole === "provider") {
            setVendorVerified(true);
            if (signedIn) changeView("vendor");
          }
          setVerifyRole(null);
          setSignedIn(true);
        }}
      />
    );
  if (!signedIn)
    return (
      <AuthFlow
        onBack={() => setIntroDone(false)}
        onDone={(role, _name, isNew) => {
          if (isNew) return setVerifyRole(role);
          if (role === "provider") setVendorVerified(true);
          setAccountMode(role === "provider" ? "vendor" : "customer");
          setSignedIn(true);
        }}
      />
    );

  return (
    <div className="marketplace-shell">
      <aside className="market-sidebar" aria-label="Main navigation">
        <Brand />
        <div className="sidebar-caption">YOUR SPACE</div>
        <nav className="sidebar-nav">
          <NavButton view="home" current={view} onSelect={changeView} icon={<Home />}>Discover</NavButton>
          <NavButton view="bookings" current={view} onSelect={changeView} icon={<CalendarDays />}>My bookings</NavButton>
          <NavButton view="messages" current={view} onSelect={changeView} icon={<MessageCircle />}>Messages</NavButton>
          <NavButton view="saved" current={view} onSelect={changeView} icon={<Heart />}>Saved pros</NavButton>
          <NavButton view="profile" current={view} onSelect={changeView} icon={<UserRound />}>Profile</NavButton>
        </nav>
        <div className="sidebar-rule" />
        <div className="sidebar-caption">POPULAR NEAR YOU</div>
        <div className="popular-area-list">
          {[
            ["Lekki", "12 pros"],
            ["Ikeja", "8 pros"],
            ["Yaba", "6 pros"],
            ["Victoria Island", "9 pros"],
          ].map(([neighbourhood, count]) => (
            <Button
              key={neighbourhood}
              variant="ghost"
              className={`area-link ${area === neighbourhood ? "is-current" : ""}`}
              onClick={() => {
                setArea(neighbourhood ?? "All Lagos");
                setView("home");
              }}
            >
              <span>{neighbourhood}</span><span className="area-count">{count}</span>
            </Button>
          ))}
        </div>
        <div className="sidebar-bottom">
          <div className="neighbourhood-note">
            <div className="note-icon"><ShieldCheck size={19} /></div>
            <strong>Good people, close by.</strong>
            <p>Friendly neighbourhood professionals, all in one place.</p>
            <span><MapPin size={13} /> Lagos, Nigeria</span>
          </div>
          <Button variant="ghost" className="sidebar-profile" aria-label="Profile for Amaka D." onClick={() => changeView("profile")}>
            <span className="profile-avatar">AD</span>
            <span className="profile-copy"><strong>Amaka D.</strong><small>{accountMode === "customer" ? "Customer account" : "Vendor account"}</small></span>
            <ChevronDown size={16} />
          </Button>
        </div>
      </aside>

      <div className="market-main">
        <header className="market-topbar">
          <div className="topbar-mobile-brand"><Brand /></div>
          <div className="breadcrumb"><span>Discover</span><span className="crumb-divider">/</span><strong>{view === "home" ? "Home" : viewLabel(view)}</strong></div>
          <div className="topbar-right">
            <label className="location-picker">
              <MapPin size={16} />
              <select aria-label="Choose your Lagos area" value={area} onChange={(event) => setArea(event.target.value)}>
                {areas.map((item) => <option key={item}>{item}</option>)}
              </select>
              <ChevronDown size={14} />
            </label>
            <span className="topbar-divider" />
            <div className="topbar-welcome"><span className="welcome-dot" />Around Lagos today</div>
            <Button variant="ghost" size="icon" className="profile-avatar topbar-avatar" aria-label="Open profile for Amaka D." onClick={() => changeView("profile")}>AD</Button>
          </div>
        </header>

        <main className="page-content">
          {view === "home" && (
            <HomeScreen
              query={query}
              setQuery={setQuery}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              visibleProviders={visibleProviders}
              savedIds={savedIds}
              toggleSaved={toggleSaved}
              openBooking={openBooking}
              startChat={startChat}
              area={area}
              setArea={setArea}
              changeView={changeView}
            />
          )}
          {view === "saved" && (
            <ProviderResults
              eyebrow="YOUR SHORTLIST"
              title="Saved professionals"
              description="The local experts you’d like to keep close."
              providers={visibleProviders}
              savedIds={savedIds}
              toggleSaved={toggleSaved}
              openBooking={openBooking}
              startChat={startChat}
              emptyMessage="Save a provider you like and they’ll be waiting here."
              emptyAction="Explore providers"
              onEmptyAction={() => changeView("home")}
            />
          )}
          {view === "bookings" && (
            <BookingsScreen bookings={bookings} onExplore={() => changeView("home")} />
          )}
          {view === "messages" && (
            activeChat ? (
              <MessagesScreen
                provider={activeChat}
                message={message}
                setMessage={setMessage}
                sentMessages={sentMessages}
                onSubmit={submitMessage}
                onExplore={() => changeView("home")}
              />
            ) : (
              <section className="standalone-view">
                <span className="section-eyebrow">THE GOOD CONVERSATIONS</span>
                <div className="standalone-heading">
                  <div>
                    <h1>Messages</h1>
                    <p>Your conversations with local professionals will appear here.</p>
                  </div>
                </div>
                <Button onClick={() => changeView("home")}>
                  Discover local pros <ArrowRight size={16} />
                </Button>
              </section>
            )
          )}
          {view === "profile" && (
            <ProfileScreen
              accountMode={accountMode}
              onSwitchMode={() => {
                const nextMode = accountMode === "customer" ? "vendor" : "customer";
                if (nextMode === "vendor" && !vendorVerified) return setVerifyRole("provider");
                setAccountMode(nextMode);
                changeView(nextMode === "vendor" ? "vendor" : "home");
              }}
            />
          )}
          {view === "vendor" && (
            <VendorWorkspace onReturnToCustomer={() => {
              setAccountMode("customer");
              changeView("home");
            }} />
          )}
        </main>
        <MobileNavigation view={view} onSelect={changeView} />
      </div>

      <Dialog open={bookingFor !== null} onOpenChange={(open) => !open && setBookingFor(null)}>
        <DialogContent className="booking-dialog">
          {bookingComplete ? (
            <div className="booking-confirmation">
              <span className="confirmation-icon"><Check size={24} /></span>
              <span className="section-eyebrow">REQUEST SENT</span>
              <DialogHeader>
                <DialogTitle>You’re one step closer.</DialogTitle>
                <DialogDescription>
                  {bookingComplete.provider.name} has your request for {bookingComplete.date}. You can keep an eye on it in your bookings.
                </DialogDescription>
              </DialogHeader>
              <div className="confirmation-details">
                <span>{bookingComplete.provider.business}</span>
                <span>{bookingComplete.provider.service} · {bookingComplete.provider.area}</span>
              </div>
              <div className="dialog-actions">
                <Button variant="outline" onClick={() => setBookingFor(null)}>Done</Button>
                <Button onClick={() => { setBookingFor(null); changeView("bookings"); }}>View my bookings <ArrowRight size={16} /></Button>
              </div>
            </div>
          ) : (
            <>
              <span className="section-eyebrow">A GREAT CHOICE</span>
              <DialogHeader>
                <DialogTitle>Request a booking</DialogTitle>
                <DialogDescription>
                  {bookingFor ? `${bookingFor.service} with ${bookingFor.name} · from ${bookingFor.price}` : "Choose a time that works for you."}
                </DialogDescription>
              </DialogHeader>
              <form className="booking-form" onSubmit={submitBooking}>
                <label className="form-label" htmlFor="booking-date">When do you need a hand?</label>
                <Input id="booking-date" type="date" value={bookingDate} onChange={(event) => setBookingDate(event.target.value)} required />
                <label className="form-label" htmlFor="booking-note">A little more detail <span>(optional)</span></label>
                <textarea id="booking-note" className="booking-note-input" placeholder="Tell them what you have in mind…" value={bookingNote} onChange={(event) => setBookingNote(event.target.value)} rows={3} />
                <div className="booking-assurance"><ShieldCheck size={16} /> Your request goes directly to this provider.</div>
                <Button type="submit" className="booking-submit">Send booking request <ArrowRight size={17} /></Button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function viewLabel(view: AppView) {
  if (view === "bookings") return "My bookings";
  if (view === "messages") return "Messages";
  if (view === "saved") return "Saved pros";
  if (view === "profile") return "Profile";
  if (view === "vendor") return "Vendor mode";
  return "Home";
}

function Brand() {
  return (
    <div className="brand-lockup" aria-label="Dreamshifter Tech Hub">
      <span className="brand-mark"><i /><i /><i /></span>
      <span className="brand-name">dreamshifter<span>TECH HUB</span></span>
    </div>
  );
}

function NavButton({
  view,
  current,
  onSelect,
  icon,
  children,
}: {
  view: AppView;
  current: AppView;
  onSelect: (view: AppView) => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Button variant="ghost" className={`nav-item ${current === view ? "is-current" : ""}`} onClick={() => onSelect(view)} aria-current={current === view ? "page" : undefined}>
      {icon}<span>{children}</span>{view === "messages" && <span className="nav-unread" />}
    </Button>
  );
}

function HomeScreen({
  query,
  setQuery,
  activeCategory,
  setActiveCategory,
  visibleProviders,
  savedIds,
  toggleSaved,
  openBooking,
  startChat,
  area,
  setArea,
  changeView,
}: {
  query: string;
  setQuery: (query: string) => void;
  activeCategory: ServiceCategory | "All services";
  setActiveCategory: (category: ServiceCategory | "All services") => void;
  visibleProviders: Provider[];
  savedIds: number[];
  toggleSaved: (providerId: number) => void;
  openBooking: (provider: Provider) => void;
  startChat: (provider: Provider) => void;
  area: string;
  setArea: (area: string) => void;
  changeView: (view: AppView) => void;
}) {
  return (
    <div className="content-grid">
      <section className="primary-column">
        <div className="welcome-heading">
          <div>
            <span className="section-eyebrow"><span className="eyebrow-pip" /> YOUR LAGOS, WELL TAKEN CARE OF</span>
            <h1>A little help goes <em>a long way.</em></h1>
            <p>Find good people for the things that make a home.</p>
          </div>
          <span className="date-stamp"><Sparkles size={16} /> Made for Lagos living</span>
        </div>

        <form className="search-panel" onSubmit={(event) => event.preventDefault()}>
          <label className="search-input-wrap">
            <Search size={19} />
            <Input aria-label="Search services or providers" placeholder="What can we help with today?" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <span className="search-divider" />
          <label className="search-area-wrap">
            <MapPin size={17} />
            <select aria-label="Filter providers by area" value={area} onChange={(event) => setArea(event.target.value)}>
              {areas.map((item) => <option key={item}>{item}</option>)}
            </select>
            <ChevronDown size={14} />
          </label>
          <Button type="submit" className="search-button" aria-label="Search providers"><Search size={18} /><span>Find a pro</span></Button>
        </form>

        <section className="feature-banner" aria-label="Featured local service">
          <div className="feature-copy">
            <span className="feature-kicker"><span /> LOCAL EXPERTS, RIGHT AROUND THE CORNER</span>
            <h2>Good help.<br /><em>Good feeling.</em></h2>
            <p>Book your next trusted local pro, without the guesswork.</p>
            <Button className="feature-button" onClick={() => { setActiveCategory("Plumbing"); setArea("All Lagos"); document.getElementById("nearby-providers")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>Meet your neighbours <ArrowRight size={16} /></Button>
          </div>
          <div className="feature-image-wrap">
            <img src={plumbingHero} alt="A local professional working in a bright Lagos home" width={1200} height={800} />
            <div className="feature-image-caption"><span><BadgeCheck size={15} /> Lagos local</span><span>Book with confidence</span></div>
          </div>
          <span className="feature-sparkle" aria-hidden="true">✳</span>
        </section>

        <section className="category-section" aria-labelledby="categories-title">
          <div className="section-heading">
            <div><span className="section-eyebrow">START WITH WHAT YOU NEED</span><h2 id="categories-title">Browse services</h2></div>
            <Button variant="ghost" className="subtle-link" onClick={() => { setActiveCategory("All services"); setQuery(""); }}>See all <ArrowUpRight size={15} /></Button>
          </div>
          <div className="category-grid">
            {categories.map(({ name, icon: Icon, tone }) => (
              <Button key={name} variant="ghost" className={`category-tile ${activeCategory === name ? "is-selected" : ""}`} aria-pressed={activeCategory === name} onClick={() => { setActiveCategory(activeCategory === name ? "All services" : name); document.getElementById("nearby-providers")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
                <span className={`category-icon ${tone}`}><Icon size={21} strokeWidth={1.8} /></span><span>{name}</span>
              </Button>
            ))}
          </div>
        </section>

        <ProviderResults
          id="nearby-providers"
          eyebrow="GOOD PEOPLE, CLOSE BY"
          title={activeCategory === "All services" ? "Local pros we love" : `${activeCategory} near you`}
          description={`${visibleProviders.length} thoughtful professionals across Lagos`}
          providers={visibleProviders.slice(0, 4)}
          savedIds={savedIds}
          toggleSaved={toggleSaved}
          openBooking={openBooking}
          startChat={startChat}
          emptyMessage="Nothing nearby just yet. Try a different area or service."
          emptyAction="Clear filters"
          onEmptyAction={() => { setActiveCategory("All services"); setArea("All Lagos"); setQuery(""); }}
          onSeeAll={() => changeView("home")}
        />
      </section>

      <aside className="right-column">
        <div className="neighbourhood-card">
          <div className="aside-card-heading"><span className="aside-icon"><MapPin size={18} /></span><span className="area-live"><i /> LIVE IN LAGOS</span></div>
          <h3>Good people<br />are already <em>nearby.</em></h3>
          <p>From the mainland to the island, find help in your neighbourhood.</p>
          <div className="area-stat-row"><span>Areas covered</span><strong>6 neighbourhoods</strong></div>
          <div className="neighbourhood-chips">{["Lekki", "Ikeja", "Yaba", "Surulere", "Ikoyi", "VI"].map((item) => <Button key={item} variant="ghost" onClick={() => { setArea(item === "VI" ? "Victoria Island" : item); document.getElementById("nearby-providers")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>{item}</Button>)}</div>
          <div className="lagos-mark" aria-hidden="true">LAGOS <span>·</span> LAGOS <span>·</span> LAGOS</div>
        </div>

        <div className="promise-panel">
          <div className="promise-topline"><ShieldCheck size={18} /><span>A LITTLE MORE PEACE OF MIND</span></div>
          <h3>Good work should feel good.</h3>
          <div className="promise-item"><span className="promise-check"><Check size={13} /></span><span><strong>Real reviews</strong><small>From people around your area</small></span></div>
          <div className="promise-item"><span className="promise-check"><Check size={13} /></span><span><strong>Upfront pricing</strong><small>Know what to expect first</small></span></div>
          <div className="promise-item"><span className="promise-check"><Check size={13} /></span><span><strong>Local professionals</strong><small>People who know Lagos</small></span></div>
        </div>

        <div className="quote-panel">
          <div className="quote-stars" aria-label="Five out of five stars"><Star /><Star /><Star /><Star /><Star /></div>
          <blockquote>“Found a cleaner I actually trust. She’s been part of the family ever since.”</blockquote>
          <div className="quote-author"><span className="quote-avatar">EO</span><span><strong>Eniola O.</strong><small>Lekki Phase 1</small></span><span className="quote-mark">“</span></div>
        </div>
      </aside>
    </div>
  );
}

function ProviderResults({
  id,
  eyebrow,
  title,
  description,
  providers: results,
  savedIds,
  toggleSaved,
  openBooking,
  startChat,
  emptyMessage,
  emptyAction,
  onEmptyAction,
  onSeeAll,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  providers: Provider[];
  savedIds: number[];
  toggleSaved: (providerId: number) => void;
  openBooking: (provider: Provider) => void;
  startChat: (provider: Provider) => void;
  emptyMessage: string;
  emptyAction: string;
  onEmptyAction: () => void;
  onSeeAll?: () => void;
}) {
  return (
    <section className="provider-section" id={id} aria-labelledby="providers-title">
      <div className="section-heading provider-heading">
        <div><span className="section-eyebrow">{eyebrow}</span><h2 id="providers-title">{title}</h2><p className="provider-subtitle">{description}</p></div>
        {onSeeAll && <Button variant="ghost" className="subtle-link" onClick={onSeeAll}>All pros <ArrowRight size={15} /></Button>}
      </div>
      {results.length ? (
        <div className="provider-grid">
          {results.map((provider, index) => (
            <ProviderCard key={provider.id} provider={provider} index={index} saved={savedIds.includes(provider.id)} onToggleSaved={() => toggleSaved(provider.id)} onBook={() => openBooking(provider)} onMessage={() => startChat(provider)} />
          ))}
        </div>
      ) : (
        <div className="empty-state"><span className="empty-icon"><Search size={22} /></span><h3>No pros found this time.</h3><p>{emptyMessage}</p><Button variant="outline" onClick={onEmptyAction}>{emptyAction} <ArrowRight size={15} /></Button></div>
      )}
    </section>
  );
}

function ProviderCard({
  provider,
  index,
  saved,
  onToggleSaved,
  onBook,
  onMessage,
}: {
  provider: Provider;
  index: number;
  saved: boolean;
  onToggleSaved: () => void;
  onBook: () => void;
  onMessage: () => void;
}) {
  return (
    <article className={`provider-card provider-card-${index % 4}`}>
      <div className="provider-photo-wrap">
        <img src={provider.image} alt={provider.imageAlt} width={816} height={816} loading="lazy" />
        <span className="verified-badge"><BadgeCheck size={14} /> Verified</span>
        <Button variant="ghost" size="icon" className={`save-button ${saved ? "is-saved" : ""}`} aria-label={saved ? `Remove ${provider.name} from saved` : `Save ${provider.name}`} aria-pressed={saved} onClick={onToggleSaved}><Heart size={17} fill={saved ? "currentColor" : "none"} /></Button>
      </div>
      <div className="provider-info">
        <div className="provider-topline"><span className="service-tag">{provider.service}</span><span className="review-score"><Star size={13} fill="currentColor" /> {provider.rating} <span>({provider.reviews})</span></span></div>
        <h3>{provider.name}</h3>
        <p className="provider-business">{provider.business}</p>
        <div className="provider-meta"><span><MapPin size={13} />{provider.area}</span><span><Clock3 size={13} />{provider.experience}</span></div>
        <div className="provider-footer"><span className="provider-price">{provider.price}<small> / visit</small></span><div className="provider-actions"><Button variant="ghost" size="icon" className="message-action" aria-label={`Message ${provider.name}`} onClick={onMessage}><MessageCircle size={17} /></Button><Button size="sm" className="book-action" onClick={onBook}>Book <ArrowRight size={14} /></Button></div></div>
      </div>
    </article>
  );
}

function BookingsScreen({ bookings, onExplore }: { bookings: BookingRequest[]; onExplore: () => void }) {
  return (
    <section className="standalone-view">
      <span className="section-eyebrow">KEEP EVERYTHING IN ONE PLACE</span>
      <div className="standalone-heading"><div><h1>Your bookings</h1><p>Plans made easy, from first request to finished job.</p></div><Button onClick={onExplore}>Find a local pro <ArrowRight size={16} /></Button></div>
      {bookings.length ? <div className="booking-list">{bookings.map((booking) => <article className="booking-row" key={booking.id}><img src={booking.provider.image} alt="" width={816} height={816} loading="lazy" /><div className="booking-row-main"><span className="service-tag">{booking.provider.service}</span><h2>{booking.provider.business}</h2><p>{booking.provider.name} · {booking.provider.area}</p>{booking.note && <small className="booking-user-note">“{booking.note}”</small>}</div><div className="booking-row-date"><span><CalendarDays size={15} />{booking.date}</span><strong><i />Request sent</strong></div></article>)}</div> : <div className="bookings-empty"><div className="empty-illustration"><CalendarDays size={31} /></div><h2>Your next booking starts here.</h2><p>When you find your person, your request and its details will be waiting for you here.</p><Button onClick={onExplore}>Explore local pros <ArrowRight size={16} /></Button><span className="empty-note"><ShieldCheck size={14} /> No bookings yet — no problem.</span></div>}
    </section>
  );
}

function ProfileScreen({ accountMode, onSwitchMode }: { accountMode: AccountMode; onSwitchMode: () => void }) {
  const isVendor = accountMode === "vendor";

  return (
    <section className="standalone-view profile-view">
      <span className="section-eyebrow">YOUR ACCOUNT</span>
      <div className="standalone-heading"><div><h1>Profile</h1><p>Your account and the way you use SHIFTNEAR.</p></div></div>
      <div className="profile-summary">
        <span className="profile-avatar profile-large-avatar">AD</span>
        <div><h2>Amaka D.</h2><p>Lagos, Nigeria</p></div>
        <span className="account-mode-badge">{isVendor ? "Vendor account" : "Customer account"}</span>
      </div>
      <section className="account-mode-panel" aria-labelledby="account-mode-title">
        <span className="account-mode-icon"><BriefcaseBusiness size={20} /></span>
        <div className="account-mode-copy">
          <h2 id="account-mode-title">{isVendor ? "Your vendor workspace" : "Offer your services on SHIFTNEAR"}</h2>
          <p>{isVendor ? "Vendor mode is on. You can switch back to your customer experience anytime." : "Switch to vendor mode when you’re ready to offer services to customers in Lagos."}</p>
        </div>
        <Button onClick={onSwitchMode}>
          {isVendor ? "Switch to customer" : "Switch to vendor"}<ArrowRight size={16} />
        </Button>
      </section>
    </section>
  );
}

function VendorWorkspace({ onReturnToCustomer }: { onReturnToCustomer: () => void }) {
  return (
    <section className="standalone-view vendor-view">
      <span className="section-eyebrow">VENDOR MODE</span>
      <div className="standalone-heading"><div><h1>Your vendor workspace</h1><p>You’re now using SHIFTNEAR as a vendor.</p></div></div>
      <div className="vendor-mode-notice">
        <span className="account-mode-icon"><BriefcaseBusiness size={22} /></span>
        <div><h2>Vendor mode is on</h2><p>Vendor tools and setup will appear here when they’re available.</p></div>
        <Button variant="outline" onClick={onReturnToCustomer}>Return to customer experience</Button>
      </div>
    </section>
  );
}

function MessagesScreen({
  provider,
  message,
  setMessage,
  sentMessages,
  onSubmit,
  onExplore,
}: {
  provider: Provider;
  message: string;
  setMessage: (message: string) => void;
  sentMessages: string[];
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onExplore: () => void;
}) {
  return (
    <section className="standalone-view messages-view">
      <span className="section-eyebrow">THE GOOD CONVERSATIONS</span>
      <div className="standalone-heading"><div><h1>Messages</h1><p>A quick hello makes getting started easy.</p></div></div>
      <div className="message-inbox">
        <aside className="thread-list"><div className="thread-list-heading">YOUR CONVERSATIONS <span>{sentMessages.length || "—"}</span></div><button className="thread-preview is-current" onClick={() => undefined}><span className="thread-avatar">{provider.initials}</span><span className="thread-preview-copy"><strong>{provider.name}</strong><small>{sentMessages.at(-1) ?? `Ask ${provider.name.split(" ")[0]} about a service`}</small></span><span className="thread-time">Now</span></button><div className="thread-list-empty"><MessageCircle size={20} /><span>New conversations begin when you reach out to a local pro.</span></div></aside>
        <div className="chat-panel"><div className="chat-heading"><span className="thread-avatar">{provider.initials}</span><span><strong>{provider.name}</strong><small><i />{provider.service} · {provider.area}</small></span><span className="chat-verified"><BadgeCheck size={14} /> Verified</span></div><div className="chat-history"><span className="chat-date">TODAY</span><div className="chat-provider-intro"><span>{provider.initials}</span><strong>{provider.name}</strong><small>{provider.business} · {provider.experience}</small><p>Hi there! Have a question about a service? I’m happy to help.</p></div>{sentMessages.map((text, index) => <div className="chat-message-sent" key={`${index}-${text}`}><span>{text}</span><small>Just now <Check size={12} /></small></div>)}</div><form className="chat-composer" onSubmit={onSubmit}><Input aria-label="Write your message" placeholder="Say hello or ask a question…" value={message} onChange={(event) => setMessage(event.target.value)} /><Button size="icon" aria-label="Send message" type="submit" disabled={!message.trim()}><Send size={17} /></Button></form></div>
      </div>
      <Button variant="ghost" className="messages-explore" onClick={onExplore}>Discover more local pros <ArrowRight size={15} /></Button>
    </section>
  );
}

function MobileNavigation({ view, onSelect }: { view: AppView; onSelect: (view: AppView) => void }) {
  return (
    <nav className="mobile-navigation" aria-label="Mobile navigation">
      <NavButton view="home" current={view} onSelect={onSelect} icon={<Home />}>Home</NavButton>
      <NavButton view="bookings" current={view} onSelect={onSelect} icon={<CalendarDays />}>Bookings</NavButton>
      <NavButton view="messages" current={view} onSelect={onSelect} icon={<MessageCircle />}>Messages</NavButton>
      <NavButton view="saved" current={view} onSelect={onSelect} icon={<Heart />}>Saved</NavButton>
    </nav>
  );
}
