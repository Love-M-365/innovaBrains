import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  ArrowLeft, 
  Plane, 
  Building, 
  Compass, 
  Car, 
  Ship, 
  Camera, 
  FileText, 
  Train, 
  Clock, 
  Users, 
  MapPin, 
  Mail, 
  Phone, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Globe, 
  Heart, 
  ShieldCheck, 
  Headphones,
  Sparkles,
  Send,
  ArrowUpRight,
  Landmark,
  Palmtree,
  Mountain
} from 'lucide-react';
import './travel.css';

interface TravelPortalProps {
  onBack: () => void;
}

export const TravelPortal: React.FC<TravelPortalProps> = ({ onBack }) => {
  const [activeSection, setActiveSection] = useState<'overview' | 'destinations' | 'attractions' | 'packages' | 'inquiry'>('overview');
  const [destinationFilter, setDestinationFilter] = useState<'all' | 'india' | 'international'>('all');
  const [activeAttractionRegion, setActiveAttractionRegion] = useState<'india' | 'europe' | 'dubai' | 'usa' | 'vietnam'>('india');
  const [heroSlide, setHeroSlide] = useState(0);

  // Carousel ref for popular attractions scrolling
  const attractionCarouselRef = useRef<HTMLDivElement>(null);

  // Quick Action / Service Selection State
  const [selectedService, setSelectedService] = useState<string>('Tours');

  // Form states
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formDestination, setFormDestination] = useState('Rajasthan (Jaipur & Udaipur)');
  const [formDate, setFormDate] = useState('');
  const [formDuration, setFormDuration] = useState('6-9 Days');
  const [formGuests, setFormGuests] = useState(2);
  const [formHotel, setFormHotel] = useState('4 Star');
  const [formNotes, setFormNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Smooth scroll helper
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Pre-fill helper from package card or destination
  const handlePreFillPackage = (dest: string, durationStr: string) => {
    setFormDestination(dest);
    setFormDuration(durationStr);
    scrollToSection('travel-inquiry');
  };

  const handleResetForm = () => {
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormDestination('Rajasthan (Jaipur & Udaipur)');
    setFormDate('');
    setFormDuration('6-9 Days');
    setFormGuests(2);
    setFormHotel('4 Star');
    setFormNotes('');
    setIsSubmitted(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  // Scroll attractions carousel left/right
  const scrollAttractions = (direction: 'left' | 'right') => {
    if (attractionCarouselRef.current) {
      const scrollAmount = 300;
      attractionCarouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Auto rotate hero showcase slides
  useEffect(() => {
    // Restarts on every slide change so a manual pick gets the full duration
    const timer = setTimeout(() => {
      setHeroSlide((prev) => (prev + 1) % 4);
    }, 4500);
    return () => clearTimeout(timer);
  }, [heroSlide]);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['travel-overview', 'travel-destinations', 'travel-attractions', 'travel-packages', 'travel-inquiry'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            const key = sectionId.replace('travel-', '') as any;
            setActiveSection(key);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ─────────────────────────────────────────
  // HERO SHOWCASE SLIDES (Monuments, Flights, Destinations)
  // ─────────────────────────────────────────
  const heroShowcaseCards = useMemo(() => [
    {
      title: "Majestic Taj Mahal & Royal Forts",
      subtitle: "Agra & Rajasthan Heritage",
      tag: "Iconic Monument",
      img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
      dest: "Rajasthan (Jaipur & Udaipur)",
      icon: Landmark
    },
    {
      title: "Curated Flights & Charter Logistics",
      subtitle: "Global & Domestic Airways",
      tag: "Aviation & Transfers",
      img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
      dest: "Europe (Alpine & Classical)",
      icon: Plane
    },
    {
      title: "Kerala Backwaters & Tea Valleys",
      subtitle: "God's Own Country",
      tag: "Tropical Retreat",
      img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
      dest: "Kerala (Backwaters & Munnar)",
      icon: Palmtree
    },
    {
      title: "Eiffel Tower & Alpine Peaks",
      subtitle: "Classical Europe & Swiss Wonders",
      tag: "World Landmark",
      img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
      dest: "Europe (Alpine & Classical)",
      icon: Mountain
    }
  ], []);

  // ─────────────────────────────────────────
  // LUXURY PILLARS
  // ─────────────────────────────────────────
  const luxuryPillars = useMemo(() => [
    {
      title: "Indian States & Global Reach",
      desc: "Specialized itineraries across all major Indian heritage states, hill retreats, coastal getaways, and worldwide destinations.",
      icon: Globe
    },
    {
      title: "Bespoke Monument Tours",
      desc: "VIP skip-the-line entries, verified palace stays, and expert local culture guides for memorable excursions.",
      icon: Landmark
    },
    {
      title: "Direct Wholesale Pricing",
      desc: "Direct tie-ups with verified boutique hotels, domestic flight networks, and ground transport with no hidden broker markups.",
      icon: ShieldCheck
    },
    {
      title: "24/7 Dedicated Concierge",
      desc: "End-to-end journey coordination, instantaneous flight support, and personalized assistance around the clock.",
      icon: Headphones
    }
  ], []);

  // ─────────────────────────────────────────
  // DESTINATIONS (Including Indian States prominently)
  // ─────────────────────────────────────────
  const allDestinationCards = useMemo(() => [
    {
      num: '01',
      name: 'Rajasthan',
      meta: 'Palaces, Forts & Desert Safaris',
      region: 'india',
      img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80',
      badge: 'Royal Heritage'
    },
    {
      num: '02',
      name: 'Kerala',
      meta: 'Alleppey Backwaters & Munnar Mist',
      region: 'india',
      img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80',
      badge: "God's Own Country"
    },
    {
      num: '03',
      name: 'Kashmir & Ladakh',
      meta: 'Dal Lake Shikaras & High Passes',
      region: 'india',
      img: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=600&q=80',
      badge: 'Paradise On Earth'
    },
    {
      num: '04',
      name: 'Goa',
      meta: 'Coastal Sun, Private Yachts & Villas',
      region: 'india',
      img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80',
      badge: 'Tropical Beach'
    },
    {
      num: '05',
      name: 'Himachal & Spiti',
      meta: 'Snow Valleys, Manali & Shimla Pines',
      region: 'india',
      img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80',
      badge: 'Himalayan Highs'
    },
    {
      num: '06',
      name: 'Europe',
      meta: 'Classical Heritage & Swiss Alps',
      region: 'international',
      img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
      badge: 'Grand Tour'
    },
    {
      num: '07',
      name: 'Dubai & UAE',
      meta: 'Futuristic Luxury & Desert Safaris',
      region: 'international',
      img: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=600&q=80',
      badge: 'Luxury Gateway'
    },
    {
      num: '08',
      name: 'Bali',
      meta: 'Ubud Sanctuaries & Coastal Cliffs',
      region: 'international',
      img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
      badge: 'Island Escape'
    },
    {
      num: '09',
      name: 'Japan',
      meta: 'Tokyo Neon & Kyoto Golden Temples',
      region: 'international',
      img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
      badge: 'Cherry Blossom'
    },
    {
      num: '10',
      name: 'Vietnam',
      meta: 'Ha Long Bay Emerald Waters & Hoi An',
      region: 'international',
      img: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80',
      badge: 'Indochina Gems'
    }
  ], []);

  const filteredDestinations = useMemo(() => {
    if (destinationFilter === 'all') return allDestinationCards;
    return allDestinationCards.filter(d => d.region === destinationFilter);
  }, [destinationFilter, allDestinationCards]);

  // ─────────────────────────────────────────
  // ATTRACTIONS DATA (Including Indian Monuments)
  // ─────────────────────────────────────────
  const attractionsData = useMemo(() => ({
    india: [
      { title: 'Taj Mahal (Agra)', rating: '4.9/5', reviews: 'Wonder of the World', img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=400&q=80' },
      { title: 'Hawa Mahal & Forts (Jaipur)', rating: '4.8/5', reviews: 'Rajasthan Royal Heritage', img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=400&q=80' },
      { title: 'Kerala Houseboats (Alleppey)', rating: '4.9/5', reviews: 'Palm-Fringed Backwaters', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=400&q=80' },
      { title: 'Varanasi Ganga Ghats', rating: '4.9/5', reviews: 'Spiritual Aarti & Heritage', img: 'https://images.unsplash.com/photo-1561359313-0639aad49ca6?auto=format&fit=crop&w=400&q=80' },
      { title: 'Golden Temple (Amritsar)', rating: '5.0/5', reviews: 'Sacred Sanctum & Peace', img: 'https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?auto=format&fit=crop&w=400&q=80' },
      { title: 'Dal Lake & Shikaras (Kashmir)', rating: '4.9/5', reviews: 'Floating Gardens & Pines', img: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=400&q=80' }
    ],
    europe: [
      { title: 'Colosseum & Roman Forum', rating: '4.9/5', reviews: 'Rome, Italy', img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=400&q=80' },
      { title: 'Eiffel Tower & Seine River', rating: '4.9/5', reviews: 'Paris, France', img: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=400&q=80' },
      { title: 'Swiss Alps & Matterhorn', rating: '4.9/5', reviews: 'Zermatt, Switzerland', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=400&q=80' },
      { title: 'Louvre Museum', rating: '4.8/5', reviews: 'Paris, France', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80' },
      { title: 'Vatican Museums & Sistine', rating: '4.7/5', reviews: 'Vatican City', img: 'https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=400&q=80' },
    ],
    dubai: [
      { title: 'Burj Khalifa Sky Deck', rating: '4.9/5', reviews: 'Downtown Dubai', img: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=400&q=80' },
      { title: 'VIP Desert Dune Safari', rating: '4.8/5', reviews: 'Arabian Dunes & Stargazing', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80' },
      { title: 'Dubai Frame & Zabeel', rating: '4.6/5', reviews: 'Zabeel Park Panorama', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=400&q=80' },
      { title: 'Palm Jumeirah & Atlantis', rating: '4.7/5', reviews: 'Arabian Gulf Sea Cruises', img: 'https://images.unsplash.com/photo-1546412414-8035e1776c9a?auto=format&fit=crop&w=400&q=80' },
    ],
    usa: [
      { title: 'Niagara Falls Excursion', rating: '4.8/5', reviews: 'New York / Ontario', img: 'https://images.unsplash.com/photo-1487730116645-74489c95b41b?auto=format&fit=crop&w=400&q=80' },
      { title: 'Statue of Liberty Island', rating: '4.7/5', reviews: 'New York Harbor, USA', img: 'https://images.unsplash.com/photo-1508849789987-4e5333c12b78?auto=format&fit=crop&w=400&q=80' },
      { title: 'Grand Canyon Helicopter Tour', rating: '4.9/5', reviews: 'Arizona Canyonlands', img: 'https://images.unsplash.com/photo-1615551043360-33de8b5f410c?auto=format&fit=crop&w=400&q=80' },
      { title: 'Banff National Glaciers', rating: '4.9/5', reviews: 'Alberta Rockies, Canada', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80' },
    ],
    vietnam: [
      { title: 'Ha Long Bay Cruise', rating: '4.9/5', reviews: 'Quang Ninh Limestone Karsts', img: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=400&q=80' },
      { title: 'Hoi An Lantern Old Town', rating: '4.8/5', reviews: 'Quang Nam Heritage', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80' },
      { title: 'Ba Na Hills Golden Bridge', rating: '4.7/5', reviews: 'Da Nang Mountain Resort', img: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=400&q=80' },
      { title: 'Cu Chi Historic Tunnels', rating: '4.6/5', reviews: 'Ho Chi Minh City', img: 'https://images.unsplash.com/photo-1540553016722-983e48a2cd10?auto=format&fit=crop&w=400&q=80' },
    ]
  }), []);

  // ─────────────────────────────────────────
  // TOUR PACKAGES (Indian States & International)
  // ─────────────────────────────────────────
  const packageTours = useMemo(() => [
    {
      title: "Royal Rajasthan Maharaja Odyssey",
      tag: "India Signature",
      price: "₹38,999",
      days: "7 Days",
      dest: "Rajasthan (Jaipur & Udaipur)",
      guests: "2+ Guests",
      desc: "Live like royalty across Jaipur, Jodhpur, and Udaipur. Private palace tours, Thar desert luxury camp, and chauffeured transfers.",
      bullets: ["Amber Fort Elephant/Jeep Safari", "Udaipur Lake Pichola Sunset Boat", "Heritage Haveli 4-Star Stays", "Private Chauffeured AC Sedan"],
      img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Kerala Backwaters & Munnar Mist",
      tag: "Top Rated",
      price: "₹28,499",
      days: "6 Days",
      dest: "Kerala (Backwaters & Munnar)",
      guests: "2+ Guests",
      desc: "Wake up to tea estates and cruise tranquil palm canals on an exclusive private houseboat with traditional South Indian meals.",
      bullets: ["Private Houseboat Cruise in Alleppey", "Munnar Tea Gardens & Mattupetty Dam", "Spice Plantation Guided Walk", "Kochi Heritage & Kathakali Show"],
      img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Kashmir Heavenly Valley & Dal Lake",
      tag: "Seasonal Choice",
      price: "₹32,999",
      days: "5 Days",
      dest: "Kashmir & Ladakh",
      guests: "2+ Guests",
      desc: "Experience pristine snow peaks, wooden Shikaras on Dal Lake, Gulmarg Gondola cable ride, and fragrant saffron gardens.",
      bullets: ["Luxury Houseboat Stay on Dal Lake", "Gulmarg Phase-1 Gondola Tickets", "Pahalgam Betaab Valley Sightseeing", "Private Chauffeur & Airport Transfers"],
      img: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Alpine Grandeur Explorer (Swiss & Italy)",
      tag: "Best Seller",
      price: "$1,499",
      days: "7 Days",
      dest: "Europe (Alpine & Classical)",
      guests: "2+ Guests",
      desc: "Journey through European heights. Covers Rome's historical Colosseum, Florence galleries, and structural Swiss mountain peaks.",
      bullets: ["Private Colosseum VIP Entry", "Lucerne Glacier Excursion", "First-Class Swiss Rail Card", "Boutique 4-Star Accommodations"],
      img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Dubai Desert & Skyline Luxury",
      tag: "Trending",
      price: "$999",
      days: "5 Days",
      dest: "Dubai & UAE",
      guests: "1+ Guest",
      desc: "Indulge in futuristic marvels and dunes. Experience private desert camps, skyscraper towers, and luxury marina sea charters.",
      bullets: ["Burj Khalifa Level 124/125 Entry", "VIP Desert Dune Safari with BBQ", "Marina Yacht Cruise Dinner", "Abu Dhabi Grand Mosque Day Tour"],
      img: "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Wonders of Imperial Japan",
      tag: "Cultural Classic",
      price: "$1,899",
      days: "9 Days",
      dest: "Japan",
      guests: "2+ Guests",
      desc: "Witness ancient shrines and high-speed neon streets. Covers Tokyo, historical Kyoto pagodas, and Mt Fuji hot springs.",
      bullets: ["Shinkansen Bullet Train Passes", "Kyoto Fushimi Inari Guided Tour", "Fuji Mountain View Lodging", "Bilingual Culture Guide"],
      img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
    }
  ], []);

  const serviceCategories = useMemo(() => [
    { label: 'Hotels', icon: Building, desc: 'Boutique, Palaces & 5-Star Stays' },
    { label: 'Tours', icon: Compass, desc: 'Curated Heritage & State Packages' },
    { label: 'Flights', icon: Plane, desc: 'Domestic & International Airways' },
    { label: 'Transfers', icon: Car, desc: 'Chauffeured AC Sedans & SUVs' },
    { label: 'Cruises', icon: Ship, desc: 'Backwater Houseboats & Ocean Lines' },
    { label: 'Monuments', icon: Landmark, desc: 'VIP Landmark & Temple Passes' },
    { label: 'Activities', icon: Camera, desc: 'Safaris, Shikara Rides & Excursions' },
    { label: 'Visas', icon: FileText, desc: 'Expedited Processing & Assistance' }
  ], []);

  return (
    <div className="travel-portal-wrap">
      {/* Top Utility bar */}
      <div className="travel-top-bar">
        <div className="travel-top-left">
          <a href="tel:+918860150088" className="travel-top-item hover:text-indigo-600 transition">
            <Phone size={12} className="text-indigo-500" />
            <span>+91 88601 50088</span>
          </a>
          <a href="mailto:mail@innovabrains.com" className="travel-top-item hover:text-indigo-600 transition">
            <Mail size={12} className="text-indigo-500" />
            <span>mail@innovabrains.com</span>
          </a>
        </div>
        <div className="travel-top-right">
          <div className="travel-top-item">
            <Globe size={12} />
            <select className="travel-lang-select" defaultValue="EN-INR" aria-label="Currency and Language">
              <option value="EN-INR">EN | INR (₹)</option>
              <option value="EN-USD">EN | USD ($)</option>
              <option value="EN-EUR">EN | EUR (€)</option>
            </select>
          </div>
          <span className="travel-concierge-pill">
            <span className="travel-live-dot" />
            Concierge Active 24/7
          </span>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav className="travel-nav">
        <div className="travel-nav-top-row">
          <div className="travel-nav-left">
            <div
              className="travel-logo"
              onClick={() => scrollToSection('travel-overview')}
              role="button"
              tabIndex={0}
              aria-label="Innova Brains Travel – back to top"
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') scrollToSection('travel-overview'); }}
            >
              <div className="travel-logo-img">
                <Compass size={18} />
              </div>
              <div className="text-left">
                <span className="travel-logo-text">Innova Brains</span>
                <span className="travel-logo-sub">Travel</span>
              </div>
            </div>
          </div>

          {/* Navigation Direct CTA */}
          <div className="travel-nav-actions">
            <button 
              onClick={() => scrollToSection('travel-inquiry')} 
              className="travel-btn-inquire"
            >
              <Sparkles size={14} />
              <span>Plan My Trip</span>
            </button>
          </div>
        </div>

        {/* Section Navigation Links */}
        <div className="travel-tabs-container">
          <button 
            onClick={() => scrollToSection('travel-overview')} 
            className={`travel-tab-btn ${activeSection === 'overview' ? 'active' : ''}`}
          >
            Overview
          </button>
          <button 
            onClick={() => scrollToSection('travel-destinations')} 
            className={`travel-tab-btn ${activeSection === 'destinations' ? 'active' : ''}`}
          >
            Indian States & World
          </button>
          <button 
            onClick={() => scrollToSection('travel-attractions')} 
            className={`travel-tab-btn ${activeSection === 'attractions' ? 'active' : ''}`}
          >
            Monuments & Attractions
          </button>
          <button 
            onClick={() => scrollToSection('travel-packages')} 
            className={`travel-tab-btn ${activeSection === 'packages' ? 'active' : ''}`}
          >
            Tour Packages
          </button>
          <button 
            onClick={() => scrollToSection('travel-inquiry')} 
            className={`travel-tab-btn ${activeSection === 'inquiry' ? 'active' : ''}`}
          >
            Plan Itinerary
          </button>
        </div>
      </nav>

      {/* Main Single-Page Area */}
      <main className="travel-main">

        {/* ─────────────────────────────────────────
            SECTION 1: HERO (With Monuments, Flights & Destinations)
            ───────────────────────────────────────── */}
        <section id="travel-overview" className="travel-section-block">
          <div className="travel-hero-banner">
            {/* Ambient Lighting & Backdrop Photography */}
            <div className="travel-hero-photo-bg" />
            <div className="travel-hero-overlay" />

            <div className="travel-hero-grid">
              
              {/* Left Column: Heading, Subtext, Quick Search & Category Pills */}
              <div className="travel-hero-left">
                <div className="travel-hero-tag">
                  <Sparkles size={12} className="inline mr-1 text-amber-300" />
                  Iconic Monuments · Indian States · Global Flights
                </div>

                <h1 className="travel-hero-h1">
                  Explore Renowned Monuments & <br />
                  <span className="travel-hero-accent">Bespoke Destinations</span>
                </h1>

                <p className="travel-hero-p">
                  From the grand palaces of <strong>Rajasthan</strong> and tranquil backwaters of <strong>Kerala</strong> to the snows of <strong>Kashmir</strong>, 
                  the <strong>Swiss Alps</strong>, and seamless global flight booking — we craft personalized journeys with premier stays and 24/7 dedicated concierge support.
                </p>

                {/* Classy Interactive Travel Search / Planner Bar */}
                <div className="travel-planner-bar">
                  <div className="travel-planner-field">
                    <span className="travel-planner-lbl">Destination / State</span>
                    <div className="travel-planner-input-box">
                      <MapPin size={14} className="text-amber-400" />
                      <select 
                        value={formDestination} 
                        onChange={(e) => setFormDestination(e.target.value)}
                        className="travel-planner-select"
                        aria-label="Target Travel Destination"
                      >
                        <optgroup label="✨ Top Indian States & Regions">
                          <option value="Rajasthan (Jaipur & Udaipur)">Rajasthan (Jaipur, Udaipur, Jodhpur)</option>
                          <option value="Kerala (Backwaters & Munnar)">Kerala (Alleppey, Munnar, Kochi)</option>
                          <option value="Kashmir & Ladakh">Kashmir (Srinagar, Gulmarg, Pahalgam)</option>
                          <option value="Goa (Beaches & Coastal Villas)">Goa (North & South Coastal Stays)</option>
                          <option value="Himachal & Spiti">Himachal Pradesh (Manali, Shimla, Spiti)</option>
                          <option value="Uttarakhand (Rishikesh & Nainital)">Uttarakhand (Rishikesh, Haridwar, Mussoorie)</option>
                          <option value="Golden Triangle (Delhi, Agra, Jaipur)">Golden Triangle (Taj Mahal & Delhi)</option>
                        </optgroup>
                        <optgroup label="🌍 International Gateways">
                          <option value="Europe (Alpine & Classical)">Europe (Swiss Alps, Paris, Rome)</option>
                          <option value="Dubai & UAE">Dubai & UAE (Desert & Skylines)</option>
                          <option value="Bali (Tropical Escapes)">Bali (Ubud & Coastal Cliffs)</option>
                          <option value="Japan (Tokyo & Kyoto)">Japan (Cherry Blossom & Temples)</option>
                          <option value="USA / Canada">USA & Canada (Niagara & Rockies)</option>
                          <option value="Vietnam (Ha Long & Hoi An)">Vietnam (Ha Long & Da Nang)</option>
                        </optgroup>
                      </select>
                    </div>
                  </div>

                  <div className="travel-planner-divider" />

                  <div className="travel-planner-field">
                    <span className="travel-planner-lbl">Duration</span>
                    <div className="travel-planner-input-box">
                      <Clock size={14} className="text-amber-400" />
                      <select 
                        value={formDuration} 
                        onChange={(e) => setFormDuration(e.target.value)}
                        className="travel-planner-select"
                        aria-label="Trip Duration Length"
                      >
                        <option value="3-5 Days">3-5 Days Getaway</option>
                        <option value="6-9 Days">6-9 Days Classical Tour</option>
                        <option value="10-14 Days">10-14 Days Grand Expedition</option>
                        <option value="15+ Days">15+ Days Complete State Discovery</option>
                      </select>
                    </div>
                  </div>

                  <div className="travel-planner-divider" />

                  <div className="travel-planner-field">
                    <span className="travel-planner-lbl">Travelers</span>
                    <div className="travel-planner-input-box">
                      <Users size={14} className="text-amber-400" />
                      <select 
                        value={formGuests} 
                        onChange={(e) => setFormGuests(Number(e.target.value))}
                        className="travel-planner-select"
                        aria-label="Number of Guests"
                      >
                        <option value={1}>Solo Traveler</option>
                        <option value={2}>Couple / 2 Guests</option>
                        <option value={4}>Family (4 Guests)</option>
                        <option value={6}>Group (6+ Guests)</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    onClick={() => scrollToSection('travel-inquiry')}
                    className="travel-planner-cta"
                  >
                    <span>Check Itinerary</span>
                    <ArrowUpRight size={16} />
                  </button>
                </div>

                {/* Service Category Pills */}
                <div className="travel-category-strip">
                  {serviceCategories.map((srv) => (
                    <button 
                      key={srv.label}
                      onClick={() => {
                        setSelectedService(srv.label);
                        if (srv.label === 'Monuments') {
                          scrollToSection('travel-attractions');
                        } else {
                          scrollToSection('travel-packages');
                        }
                      }}
                      className={`travel-cat-item ${selectedService === srv.label ? 'active' : ''}`}
                      title={srv.desc}
                    >
                      <div className="travel-cat-icon">
                        <srv.icon size={15} />
                      </div>
                      <span className="travel-cat-label">{srv.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Column: Visual Hero Showcase Cards (Taj Mahal, Aeroplanes, Kerala, Eiffel Tower) */}
              <div className="travel-hero-right">
                <div className="travel-showcase-card-wrap">
                  {heroShowcaseCards.map((card, idx) => {
                    const isCurrent = idx === heroSlide;
                    return (
                      <div 
                        key={idx}
                        className={`travel-showcase-card ${isCurrent ? 'active' : ''}`}
                        style={{ backgroundImage: `url(${card.img})` }}
                        onClick={() => handlePreFillPackage(card.dest, '6-9 Days')}
                      >
                        <div className="travel-showcase-overlay" />
                        <div className="travel-showcase-badge">
                          <card.icon size={13} className="text-amber-300" />
                          <span>{card.tag}</span>
                        </div>
                        <div className="travel-showcase-info">
                          <h3 className="travel-showcase-title">{card.title}</h3>
                          <p className="travel-showcase-subtitle">{card.subtitle}</p>
                          <span className="travel-showcase-btn">
                            Explore Package Itinerary →
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {/* Slide counter + progress bar (key restarts the animation each slide) */}
                  <div className="travel-showcase-counter">
                    {String(heroSlide + 1).padStart(2, '0')}
                    <span>/ {String(heroShowcaseCards.length).padStart(2, '0')}</span>
                  </div>
                  <div className="travel-showcase-progress">
                    <span key={heroSlide} className="travel-showcase-progress-fill" />
                  </div>
                </div>

                {/* Hero Slide Thumbnails / Indicators */}
                <div className="travel-showcase-pills">
                  {heroShowcaseCards.map((card, idx) => (
                    <button
                      key={idx}
                      onClick={() => setHeroSlide(idx)}
                      className={`travel-showcase-pill-btn ${idx === heroSlide ? 'active' : ''}`}
                    >
                      <span className="travel-pill-dot" />
                      <span className="travel-pill-text">{card.tag}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Premium Quality & Trust Highlights Grid */}
          <div className="travel-trust-section">
            <div className="travel-trust-grid">
              {luxuryPillars.map((hl, i) => (
                <div key={i} className="travel-trust-card">
                  <div className="travel-trust-icon-box">
                    <hl.icon size={22} />
                  </div>
                  <div>
                    <h3 className="travel-trust-h3">{hl.title}</h3>
                    <p className="travel-trust-desc">{hl.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────
            SECTION 2: DESTINATIONS (With Indian States & Filter)
            ───────────────────────────────────────── */}
        <section id="travel-destinations" className="travel-section-block">
          <div className="destinations-header">
            <div className="destinations-title-block">
              <span className="destinations-small-tag">Curated Gateways</span>
              <h2 className="destinations-h2">Indian States & World Gateways</h2>
              <p className="destinations-subtext">Discover India's vibrant heritage states alongside world-famous global destinations.</p>
            </div>

            {/* Region Filter Buttons */}
            <div className="destinations-filter-group">
              <button 
                onClick={() => setDestinationFilter('all')}
                className={`dest-filter-btn ${destinationFilter === 'all' ? 'active' : ''}`}
              >
                All Destinations
              </button>
              <button 
                onClick={() => setDestinationFilter('india')}
                className={`dest-filter-btn ${destinationFilter === 'india' ? 'active' : ''}`}
              >
                🇮🇳 Indian States & Heritage
              </button>
              <button 
                onClick={() => setDestinationFilter('international')}
                className={`dest-filter-btn ${destinationFilter === 'international' ? 'active' : ''}`}
              >
                ✈️ International Escapes
              </button>
            </div>
          </div>

          {/* Number Overlay Grid */}
          <div className="destinations-grid">
            {filteredDestinations.map((card, i) => (
              <div 
                key={i} 
                className="destination-panel"
                onClick={() => handlePreFillPackage(card.name, '6-9 Days')}
              >
                <div className="destination-number">{card.num}</div>
                <div className="destination-card">
                  <div 
                    className="destination-card-bg" 
                    style={{ backgroundImage: `url(${card.img})` }}
                  />
                  <div className="destination-card-overlay" />
                  <div className="destination-card-content">
                    <span className="destination-badge-pill">{card.badge}</span>
                    <h3 className="destination-name">{card.name}</h3>
                    <span className="destination-meta">{card.meta}</span>
                    <span className="destination-cta-hint">Explore Packages & Stays →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Group & Corporate Expeditions Banner */}
          <div className="group-cta-banner">
            <div className="group-cta-left">
              <div className="group-cta-icon-box">
                <Users size={24} />
              </div>
              <div>
                <h3 className="group-cta-title">Planning a Group, Wedding or Corporate Retreat?</h3>
                <p className="group-cta-subtitle">Let us craft tailored group itineraries across Rajasthan palaces, Goa beach resorts, Kerala houseboats, or international summits with wholesale pricing.</p>
              </div>
            </div>
            <button 
              onClick={() => handlePreFillPackage('Rajasthan (Jaipur & Udaipur)', '10-14 Days')} 
              className="group-cta-btn"
            >
              Get Custom Group Quote
            </button>
          </div>
        </section>

        {/* ─────────────────────────────────────────
            SECTION 3: POPULAR MONUMENTS & ATTRACTIONS
            ───────────────────────────────────────── */}
        <section id="travel-attractions" className="travel-section-block">
          <div className="attractions-top-flex">
            <div className="attractions-title-section">
              <span className="destinations-small-tag">Travelers' Choice</span>
              <h2 className="destinations-h2">World & Indian Monuments</h2>
              <p className="destinations-subtext">Signature landmarks, royal forts, skip-the-line VIP passes, and expert guided heritage walks.</p>
            </div>

            <div className="attractions-nav-group">
              {/* Filter tags (India first!) */}
              <div className="attraction-tags-box">
                {[
                  { key: 'india', label: '🇮🇳 India Heritage' },
                  { key: 'europe', label: 'Classical Europe' },
                  { key: 'dubai', label: 'Dubai & UAE' },
                  { key: 'usa', label: 'USA / Canada' },
                  { key: 'vietnam', label: 'Vietnam' }
                ].map((tag) => (
                  <button 
                    key={tag.key}
                    onClick={() => setActiveAttractionRegion(tag.key as any)}
                    className={`attraction-tag-btn ${activeAttractionRegion === tag.key ? 'active' : ''}`}
                  >
                    {tag.label}
                  </button>
                ))}
              </div>

              {/* Scroll buttons */}
              <div className="attraction-carousel-arrows">
                <button 
                  onClick={() => scrollAttractions('left')} 
                  className="attraction-arrow-btn"
                  aria-label="Previous Attractions"
                >
                  <ChevronLeft size={16} />
                </button>
                <button 
                  onClick={() => scrollAttractions('right')} 
                  className="attraction-arrow-btn"
                  aria-label="Next Attractions"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Carousel */}
          <div ref={attractionCarouselRef} className="attractions-carousel-container">
            {attractionsData[activeAttractionRegion].map((attr, idx) => (
              <div 
                key={idx} 
                className="attraction-card"
                onClick={() => handlePreFillPackage(
                  activeAttractionRegion === 'india' ? 'Rajasthan (Jaipur & Udaipur)' : 
                  activeAttractionRegion === 'europe' ? 'Europe (Alpine & Classical)' : 
                  activeAttractionRegion === 'usa' ? 'USA / Canada' : 
                  activeAttractionRegion === 'dubai' ? 'Dubai & UAE' : 'Vietnam', 
                  '6-9 Days'
                )}
              >
                <div className="attraction-img-container">
                  <img src={attr.img} alt={attr.title} className="attraction-img" />
                </div>
                <div className="attraction-details">
                  <h3 className="attraction-title">{attr.title}</h3>
                  <div className="attraction-reviews-row">
                    <span className="attraction-rating-badge">{attr.rating}</span>
                    <span className="attraction-reviews-text">{attr.reviews}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─────────────────────────────────────────
            SECTION 4: TOUR PACKAGES
            ───────────────────────────────────────── */}
        <section id="travel-packages" className="travel-section-block">
          <div className="destinations-header">
            <div className="destinations-title-block">
              <span className="destinations-small-tag">Featured Packages</span>
              <h2 className="destinations-h2">Ready-To-Book Tour Programs</h2>
              <p className="destinations-subtext">All-inclusive itineraries with premium hotels, flights & chauffeured transport included.</p>
            </div>
          </div>

          <div className="packages-grid">
            {packageTours.map((pkg, i) => (
              <div key={i} className="package-card">
                <div className="package-img-box">
                  <img src={pkg.img} alt={pkg.title} className="package-img" />
                  <span className="package-tag">{pkg.tag}</span>
                  <span className="package-price-tag">{pkg.price}</span>
                </div>
                
                <div className="package-content">
                  <div className="package-meta-row">
                    <div className="package-meta-item">
                      <Clock size={12} className="text-indigo-500" />
                      <span>{pkg.days}</span>
                    </div>
                    <div className="package-meta-item">
                      <Users size={12} className="text-indigo-500" />
                      <span>{pkg.guests}</span>
                    </div>
                  </div>

                  <h3 className="package-title">{pkg.title}</h3>
                  <p className="package-desc">{pkg.desc}</p>

                  <div className="package-bullets">
                    {pkg.bullets.map((bullet, idx) => (
                      <div key={idx} className="package-bullet">
                        <CheckCircle2 size={13} className="package-bullet-icon" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => handlePreFillPackage(pkg.dest, pkg.days)}
                    className="package-action-btn"
                  >
                    Inquire / Customize This Tour
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─────────────────────────────────────────
            SECTION 5: CUSTOM ITINERARY INQUIRY
            ───────────────────────────────────────── */}
        <section id="travel-inquiry" className="travel-section-block">
          {isSubmitted ? (
            <div className="inquiry-success-card">
              <div className="inquiry-success-icon-box">
                <CheckCircle2 size={36} />
              </div>
              <h2 className="inquiry-success-h2">Tour Request Received</h2>
              <p className="inquiry-success-desc">
                Thank you, <strong>{formName}</strong>. Our travel specialist team has received your custom inquiry parameters.
              </p>

              <div className="inquiry-routing-box">
                <span className="inquiry-routing-title">Direct Itinerary Coordination</span>
                <p className="inquiry-routing-text">
                  Your request for <strong>{formDestination}</strong> ({formGuests} Guests · {formDuration} · {formHotel}) is now being paired with live room allocations, flight schedules, and verified driver logistics. 
                  A detailed day-wise itinerary & custom quote will be sent to <strong>{formEmail}</strong> shortly.
                </p>
              </div>

              <button onClick={handleResetForm} className="inquiry-btn-reset">
                Plan Another Tour
              </button>
            </div>
          ) : (
            <div className="inquiry-split-grid">
              {/* Info Column */}
              <div className="inquiry-info-column">
                <span className="destinations-small-tag">Custom Booking Engine</span>
                <h2 className="inquiry-info-h2">Plan Your Custom Journey</h2>
                <p className="inquiry-info-desc">
                  Tell us about your dream trip. Our travel coordinators connect directly with premier hotel inventory across Indian states and global networks to tailor a seamless experience to your preferences.
                </p>

                <div className="inquiry-steps-list">
                  <div className="inquiry-step-item">
                    <div className="inquiry-step-num">1</div>
                    <div>
                      <h4 className="inquiry-step-title">Specify Target Destination</h4>
                      <p className="inquiry-step-desc">Choose from popular Indian states (Rajasthan, Kerala, Kashmir, Goa) or international hotspots, duration, and accommodation grade.</p>
                    </div>
                  </div>
                  <div className="inquiry-step-item">
                    <div className="inquiry-step-num">2</div>
                    <div>
                      <h4 className="inquiry-step-title">Direct Wholesale Matching</h4>
                      <p className="inquiry-step-desc">We query live partner blocks to secure optimal pricing on heritage havelis, 5-star resorts, and private chauffeured cars.</p>
                    </div>
                  </div>
                  <div className="inquiry-step-item">
                    <div className="inquiry-step-num">3</div>
                    <div>
                      <h4 className="inquiry-step-title">Receive Bespoke Itinerary</h4>
                      <p className="inquiry-step-desc">A day-by-day itinerary schedule, flight options, monument passes, and transparent pricing delivered to your inbox.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Card */}
              <div className="inquiry-form-card">
                <h3 className="inquiry-form-title">Itinerary Request Form</h3>
                <p className="inquiry-form-subtitle">Fill out the details below to receive a personalized travel proposal.</p>

                <form onSubmit={handleFormSubmit} className="inquiry-form">
                  <input 
                    type="text" 
                    placeholder="Full Name *"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="inquiry-input-field"
                  />

                  <div className="inquiry-form-row">
                    <input 
                      type="email" 
                      placeholder="Email Address *"
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="inquiry-input-field"
                    />
                    <input 
                      type="tel" 
                      placeholder="Phone Number *"
                      required
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="inquiry-input-field"
                    />
                  </div>

                  <div className="inquiry-form-row">
                    <select 
                      value={formDestination}
                      onChange={(e) => setFormDestination(e.target.value)}
                      className="inquiry-input-field inquiry-select-field"
                      aria-label="Target State or Country"
                    >
                      <optgroup label="🇮🇳 Indian States & Regions">
                        <option value="Rajasthan (Jaipur & Udaipur)">Rajasthan (Jaipur, Udaipur, Jodhpur)</option>
                        <option value="Kerala (Backwaters & Munnar)">Kerala (Alleppey, Munnar, Kochi)</option>
                        <option value="Kashmir & Ladakh">Kashmir (Srinagar, Gulmarg, Pahalgam)</option>
                        <option value="Goa (Beaches & Coastal Villas)">Goa (North & South Beaches)</option>
                        <option value="Himachal & Spiti">Himachal Pradesh (Manali, Shimla)</option>
                        <option value="Uttarakhand (Rishikesh & Nainital)">Uttarakhand (Rishikesh, Haridwar)</option>
                        <option value="Golden Triangle (Delhi, Agra, Jaipur)">Golden Triangle (Taj Mahal & Delhi)</option>
                      </optgroup>
                      <optgroup label="🌍 International Gateways">
                        <option value="Europe (Alpine & Classical)">Europe (Swiss Alps, Paris, Rome)</option>
                        <option value="Dubai & UAE">Dubai & UAE (Desert & Skylines)</option>
                        <option value="Bali (Tropical Escapes)">Bali (Ubud & Beaches)</option>
                        <option value="Japan (Tokyo & Kyoto)">Japan (Tokyo & Kyoto)</option>
                        <option value="USA / Canada">USA & Canada</option>
                        <option value="Vietnam (Ha Long & Hoi An)">Vietnam</option>
                      </optgroup>
                    </select>

                    <input 
                      type="date" 
                      required
                      value={formDate}
                      onChange={(e) => setFormDate(e.target.value)}
                      className="inquiry-input-field"
                      title="Target Departure Date"
                    />
                  </div>

                  <div className="inquiry-form-row">
                    <select 
                      value={formDuration}
                      onChange={(e) => setFormDuration(e.target.value)}
                      className="inquiry-input-field inquiry-select-field"
                      aria-label="Trip Duration Length"
                    >
                      <option value="3-5 Days">3-5 Days Tour</option>
                      <option value="6-9 Days">6-9 Days Tour</option>
                      <option value="10-14 Days">10-14 Days Tour</option>
                      <option value="15+ Days">15+ Days Explorer</option>
                    </select>

                    <input 
                      type="number" 
                      placeholder="Guests Count"
                      required
                      min={1}
                      max={99}
                      value={formGuests}
                      onChange={(e) => setFormGuests(parseInt(e.target.value) || 1)}
                      className="inquiry-input-field"
                      title="Number of Guests"
                    />
                  </div>

                  <select 
                    value={formHotel}
                    onChange={(e) => setFormHotel(e.target.value)}
                    className="inquiry-input-field inquiry-select-field"
                    aria-label="Accommodation Grade"
                  >
                    <option value="3 Star">3-Star Comfortable Lodging / Heritage Stay</option>
                    <option value="4 Star">4-Star Premium Haveli / Boutique Resort</option>
                    <option value="5 Star">5-Star Luxury Palace / 5-Star Hotel</option>
                    <option value="Ultra Lux">Ultra-Luxury Custom Private Villas & Suites</option>
                  </select>

                  <textarea 
                    placeholder="Special preferences (e.g., flight class, monument VIP passes, private chauffeured car, specific meal requirements, houseboat preference)..."
                    value={formNotes}
                    onChange={(e) => setFormNotes(e.target.value)}
                    className="inquiry-input-field inquiry-textarea-field"
                  />

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="inquiry-btn-submit"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="travel-spinner" />
                        Generating Custom Itinerary Query...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Request Custom Itinerary & Availability</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          )}
        </section>

      </main>

      {/* Footer */}
      <footer className="portal-footer" style={{ marginTop: '4rem' }}>
        <div className="portal-footer-left">
          <span className="portal-footer-brand">
            Innova Brains Travel & Tours Division
          </span>
          <div className="portal-footer-dots">
            {[0.2, 0.4, 0.6, 0.85].map((opacity, i) => (
              <div
                key={i}
                className="portal-footer-dot"
                style={{ backgroundColor: `rgba(99,102,241,${opacity})` }}
              />
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="portal-footer-contact">
          <a href="tel:+918860150088" className="portal-contact-item">
            <Phone size={12} className="portal-contact-icon" style={{ color: '#6366f1' }} />
            <span>+91 88601 50088</span>
          </a>
          <a href="mailto:mail@innovabrains.com" className="portal-contact-item">
            <Mail size={12} className="portal-contact-icon" style={{ color: '#6366f1' }} />
            <span>mail@innovabrains.com</span>
          </a>
        </div>

        <button 
          onClick={onBack}
          className="portal-redirect-btn"
        >
          <ArrowLeft size={10} />
          Innova Brains Main Site
        </button>
      </footer>
    </div>
  );
};
