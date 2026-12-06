import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Reveal from '../components/ui/Reveal';
import {
  Search, Ship, Truck, Box, MapPin, Plane, Package,
  Warehouse, Clock, CheckCircle, ArrowRight, ChevronDown, ChevronUp,
  Star, Phone, Mail, Send, Target, TrendingUp, Shield, Zap, PawPrint, Loader2
} from 'lucide-react';
import mapboxgl from 'mapbox-gl';
import { MAPBOX_TOKEN, initMapbox, getRouteWithFallback, interpolateAlongRoute, ROUTE_STYLE } from '../utils/mapbox';
import { quotes } from '../services/api';

/* ──────────────────────────── HERO ──────────────────────────── */
const HeroSection: React.FC = () => (
  <section id="home" className="relative w-full min-h-[90vh] lg:min-h-screen overflow-hidden flex items-center">
    {/* Background Image */}
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?fm=jpg&fit=crop&w=2000&q=80"
        alt="Logistique mondiale"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a192f]/95 via-[#0a192f]/80 to-[#0a192f]/40" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-0 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <Reveal direction="left" delay={0.2} width="100%">
          <div className="space-y-6 sm:space-y-8">
            <div className="inline-block px-4 py-1.5 bg-blue-500/20 text-blue-300 text-xs font-semibold tracking-wider uppercase rounded-full border border-blue-500/30">
              Approuvé par plus de 500 marques mondiales
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight tracking-tight">
              Livrer le monde avec{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Précision &amp; Soin.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-xl">
              Du fret aérien à la livraison du dernier kilomètre, nous concevons des solutions logistiques fluides
              qui connectent les entreprises dans plus de 150 pays avec rapidité et fiabilité.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a href="#track" onClick={(e) => { e.preventDefault(); document.getElementById('track')?.scrollIntoView({ behavior: 'smooth' }); }} className="px-8 py-4 bg-blue-600 text-white font-medium hover:bg-blue-500 transition-all shadow-lg hover:shadow-blue-600/25 rounded-sm text-center">
                Suivre votre expédition
              </a>
              <a href="#services" onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }} className="px-8 py-4 border-2 border-white/30 text-white font-medium hover:bg-white/10 transition-all rounded-sm text-center">
                Découvrir nos services
              </a>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/10">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white">150+</p>
                <p className="text-xs sm:text-sm text-gray-400">Pays desservis</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white">50K+</p>
                <p className="text-xs sm:text-sm text-gray-400">Expéditions / mois</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white">99,8%</p>
                <p className="text-xs sm:text-sm text-gray-400">Livraison à temps</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.5} className="hidden lg:block">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?fm=jpg&fit=crop&w=800&q=80"
              alt="Conteneurs maritimes"
              className="w-full h-[500px] object-cover rounded-sm shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-sm shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0a192f]">Suivi en direct actif</p>
                  <p className="text-xs text-gray-500">2 341 expéditions en transit</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

/* ──────────────────────────── ABOUT ──────────────────────────── */
const AboutSection: React.FC = () => (
  <section id="about" className="py-16 sm:py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <Reveal direction="left" delay={0.1}>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1553413077-190dd305871c?fm=jpg&fit=crop&w=800&q=80"
              alt="Opérations d'entrepôt logistique"
              className="w-full h-[350px] sm:h-[450px] object-cover rounded-sm shadow-xl"
            />
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-[#0a192f] text-white p-4 sm:p-6 rounded-sm shadow-xl">
              <p className="text-3xl sm:text-4xl font-bold">15+</p>
              <p className="text-xs sm:text-sm text-gray-300">Années d'excellence</p>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.2}>
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold tracking-wider uppercase rounded-full">
              À propos de Global Express Logistics
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0a192f] leading-tight">
              Votre partenaire de confiance en logistique internationale
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Fondée en 2010, Global Express Logistics est passée d'un service de messagerie régional à un acteur majeur
              de la logistique mondiale. Nous allions technologies de pointe et décennies d'expertise sectorielle pour
              offrir des solutions de chaîne d'approvisionnement inégalées.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Notre réseau couvre plus de 150 pays et s'appuie sur plus de 5 000 professionnels de la logistique dédiés
              à l'acheminement sûr, efficace et ponctuel de vos marchandises — à chaque expédition.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-sm flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0a192f] text-sm">Notre mission</h4>
                  <p className="text-xs text-gray-500 mt-1">Réinventer la logistique par l'innovation et la fiabilité.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-sm flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0a192f] text-sm">Notre vision</h4>
                  <p className="text-xs text-gray-500 mt-1">Être le partenaire logistique le plus fiable au monde.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-sm flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0a192f] text-sm">Sécurité avant tout</h4>
                  <p className="text-xs text-gray-500 mt-1">Opérations certifiées ISO 9001 et 14001.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-sm flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0a192f] text-sm">Rapide et agile</h4>
                  <p className="text-xs text-gray-500 mt-1">Suivi en temps réel et routage adaptatif.</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

/* ──────────────────────────── SERVICES ──────────────────────────── */
const services = [
  {
    slug: 'air-freight',
    icon: <Plane className="w-8 h-8" />,
    title: 'Fret aérien',
    image: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?fm=jpg&fit=crop&w=600&q=80',
    description: 'Solutions de fret aérien mondial urgentes avec services le jour même, le lendemain et vols réguliers dans plus de 500 aéroports.',
    features: ['Options express & prioritaires', 'Services d\'affrètement disponibles', 'Fret sous température dirigée', 'Gestion des matières dangereuses'],
  },
  {
    slug: 'ocean-freight',
    icon: <Ship className="w-8 h-8" />,
    title: 'Fret maritime',
    image: 'https://images.unsplash.com/photo-1524522173746-f628baad3644?fm=jpg&fit=crop&w=600&q=80',
    description: 'Expédition en conteneur complet (FCL) et en groupage (LCL) avec des itinéraires optimisés sur toutes les grandes routes maritimes.',
    features: ['Solutions FCL & LCL', 'Conteneurs frigorifiques (Reefer)', 'Port à port & porte à porte', 'Courtage en douane inclus'],
  },
  {
    slug: 'land-transport',
    icon: <Truck className="w-8 h-8" />,
    title: 'Transport terrestre',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?fm=jpg&fit=crop&w=600&q=80',
    description: 'Services complets de fret routier et ferroviaire incluant camions complets, lots partiels et transport intermodal.',
    features: ['Services FTL & LTL', 'Transport transfrontalier', 'Flotte suivie par GPS', 'Planifié et à la demande'],
  },
  {
    slug: 'express-courier',
    icon: <Package className="w-8 h-8" />,
    title: 'Courrier express',
    image: 'https://images.unsplash.com/photo-1616432043562-3671ea2e5242?fm=jpg&fit=crop&w=600&q=80',
    description: 'Livraison ultra-rapide de colis et de documents avec délais garantis. Options le jour même et le lendemain pour vos envois urgents.',
    features: ['Livraison le jour même', 'Colis & plis express', 'Notifications en temps réel', 'Signature à la livraison'],
  },
  {
    slug: 'warehousing',
    icon: <Warehouse className="w-8 h-8" />,
    title: 'Entreposage et distribution',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?fm=jpg&fit=crop&w=600&q=80',
    description: 'Entrepôts de pointe avec gestion des stocks, préparation de commandes et distribution depuis des hubs stratégiques.',
    features: ['Stockage climatisé', 'Gestion des stocks', 'Préparation, emballage & expédition', 'Gestion des retours'],
  },
  {
    slug: 'specialized-cargo',
    icon: <Box className="w-8 h-8" />,
    title: 'Fret spécialisé',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?fm=jpg&fit=crop&w=600&q=80',
    description: 'Manutention experte pour marchandises hors gabarit, fragiles, de grande valeur ou dangereuses par des équipes dédiées.',
    features: ['Colis lourds & fret de projet', 'Œuvres d\'art & antiquités', 'Transport pharmaceutique', 'Logistique défense & sécurité'],
  },
  {
    slug: 'animal-delivery',
    icon: <PawPrint className="w-8 h-8" />,
    title: 'Transport d\'animaux',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?fm=jpg&fit=crop&w=600&q=80',
    description: 'Transport sûr, bienveillant et sans stress pour animaux de compagnie, bétail, espèces exotiques et animaux de laboratoire dans le monde entier.',
    features: ['Animaux nationaux & internationaux', 'Bétail & transport équin', 'Certifié IATA LAR', 'Suivi vétérinaire continu'],
  },
];

const ServicesSection: React.FC = () => (
  <section id="services" className="py-16 sm:py-24 bg-[#f8f9fb] overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <Reveal direction="bottom">
        <div className="text-center mb-12 sm:mb-16 max-w-3xl mx-auto">
          <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold tracking-wider uppercase rounded-full mb-4">
            Ce que nous proposons
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a192f] mb-4">Services logistiques complets</h2>
          <p className="text-gray-600">
            Des solutions de chaîne d'approvisionnement de bout en bout adaptées à votre activité. Chaque mode, chaque itinéraire, à tout moment.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {services.map((service, i) => (
          <Reveal key={service.title} direction="bottom" delay={i * 0.1}>
            <Link to={`/services/${service.slug}`} className="block h-full">
              <div className="bg-white rounded-sm overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-500 group h-full flex flex-col cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f]/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 bg-white rounded-sm flex items-center justify-center text-[#0a192f] shadow-lg">
                    {service.icon}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-[#0a192f] mb-2 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{service.description}</p>
                  <ul className="space-y-2 mb-4">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircle className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-blue-600 group-hover:gap-3 transition-all">
                    En savoir plus <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ──────────────────────────── TRACK MAP MINI ──────────────────────────── */
const TrackMiniMap: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markerRef = useRef<mapboxgl.Marker | null>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!containerRef.current || mapRef.current) return;

      const token = MAPBOX_TOKEN || (import.meta as any).env?.VITE_MAPBOX_TOKEN || '';
      if (!token) return;
      initMapbox();
      (mapboxgl as any).accessToken = token;

      try {
        const origin: [number, number] = [55.2708, 25.2048]; // Dubaï
        const dest: [number, number] = [-0.1276, 51.5074];   // Londres

        const m = new mapboxgl.Map({
          container: containerRef.current,
          style: 'mapbox://styles/mapbox/dark-v11',
          center: [27.5, 38.3],
          zoom: 2.5,
          interactive: false,
          attributionControl: false,
        });

        m.on('load', async () => {
          m.resize();

          const result = await getRouteWithFallback(origin, dest);
          const geometry = result?.geometry || { type: 'LineString', coordinates: [origin, dest] };
          const coords = geometry.coordinates as [number, number][];

          m.addSource('demo-route', { type: 'geojson', data: { type: 'Feature', properties: {}, geometry } as any });
          m.addLayer({
            id: 'demo-glow', type: 'line', source: 'demo-route',
            layout: { 'line-join': ROUTE_STYLE.lineJoin, 'line-cap': ROUTE_STYLE.lineCap },
            paint: { 'line-color': ROUTE_STYLE.glowColor, 'line-width': ROUTE_STYLE.glowWidth, 'line-opacity': ROUTE_STYLE.glowOpacity },
          });
          m.addLayer({
            id: 'demo-line', type: 'line', source: 'demo-route',
            layout: { 'line-join': ROUTE_STYLE.lineJoin, 'line-cap': ROUTE_STYLE.lineCap },
            paint: { 'line-color': ROUTE_STYLE.color, 'line-width': ROUTE_STYLE.width, 'line-opacity': ROUTE_STYLE.opacity },
          });

          const oEl = document.createElement('div');
          oEl.innerHTML = `<div style="width:10px;height:10px;border-radius:50%;background:#10b981;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.3);"></div>`;
          new mapboxgl.Marker({ element: oEl }).setLngLat(origin).addTo(m);

          const dEl = document.createElement('div');
          dEl.innerHTML = `<div style="width:10px;height:10px;border-radius:50%;background:#ef4444;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.3);"></div>`;
          new mapboxgl.Marker({ element: dEl }).setLngLat(dest).addTo(m);

          const mEl = document.createElement('div');
          mEl.innerHTML = `
            <div style="position:relative;">
              <div style="width:24px;height:24px;border-radius:50%;background:#3b82f6;opacity:0.25;position:absolute;top:-5px;left:-5px;animation:ping 2s ease-in-out infinite;"></div>
              <div style="width:14px;height:14px;border-radius:50%;background:#3b82f6;border:3px solid white;box-shadow:0 2px 10px rgba(59,130,246,0.5);position:relative;z-index:1;"></div>
            </div>
          `;
          const marker = new mapboxgl.Marker({ element: mEl }).setLngLat(origin).addTo(m);
          markerRef.current = marker;

          let progress = 0;
          const tick = () => {
            progress = (progress + 0.15) % 100;
            const pos = interpolateAlongRoute(coords, progress);
            marker.setLngLat(pos);
            animRef.current = requestAnimationFrame(tick);
          };
          animRef.current = requestAnimationFrame(tick);

          const bounds = new mapboxgl.LngLatBounds();
          bounds.extend(origin);
          bounds.extend(dest);
          m.fitBounds(bounds, { padding: 50, duration: 0 });
        });

        const ro = new ResizeObserver(() => { if (m) m.resize(); });
        ro.observe(containerRef.current);

        mapRef.current = m;
      } catch (err) {
        console.error('TrackMiniMap init error:', err);
      }
    }, 600);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(animRef.current);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="absolute inset-0 rounded-sm" style={{ minHeight: '300px' }} />
      <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end z-10 pointer-events-none">
        <div className="bg-[#0a192f]/85 backdrop-blur-md px-3 py-2 rounded-sm border border-gray-700/50">
          <p className="text-[10px] text-gray-400 uppercase tracking-wider">Démo en direct</p>
          <p className="font-mono text-xs text-blue-400">Dubaï → Londres</p>
        </div>
        <div className="bg-[#0a192f]/85 backdrop-blur-md p-2 rounded-sm border border-gray-700/50">
          <MapPin className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </div>
  );
};

/* ──────────────────────────── TRACK & TRACE ──────────────────────────── */
const TrackSection: React.FC = () => {
  const [trackId, setTrackId] = useState('');
  const navigate = useNavigate();

  const handleTrack = () => {
    if (!trackId.trim()) return;
    navigate(`/track/${trackId.trim()}`);
  };

  return (
    <section id="track" className="py-16 sm:py-24 bg-[#0a192f] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal direction="left" delay={0.1}>
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold tracking-wider uppercase rounded-full border border-blue-500/30">
                Visibilité en temps réel
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">Suivez votre expédition partout, à tout moment.</h2>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                Saisissez votre numéro de suivi ci-dessous pour obtenir des mises à jour instantanées sur la position,
                l'heure de livraison estimée et l'historique complet du trajet.
              </p>

              <div className="pt-4">
                <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">
                  Numéro de suivi
                </label>
                <form onSubmit={(e) => { e.preventDefault(); handleTrack(); }} className="relative">
                  <input
                    type="text"
                    value={trackId}
                    onChange={(e) => setTrackId(e.target.value)}
                    placeholder="ex. GE-8842-X9"
                    className="w-full h-14 sm:h-16 pl-5 sm:pl-6 pr-14 sm:pr-16 bg-[#112240] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors text-base sm:text-lg font-mono rounded-sm"
                  />
                  <button type="submit" className="absolute right-2 top-2 bottom-2 aspect-square bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center rounded-sm transition-colors">
                    <Search className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </form>
                <p className="text-xs text-gray-500 mt-3">Vous serez redirigé vers un tableau de suivi détaillé avec carte, chronologie et informations du livreur.</p>
              </div>

              {/* Demo Status Steps */}
              <div className="space-y-4 pt-4">
                {[
                  { label: 'Commande confirmée', time: '15 janv., 10h30', done: true },
                  { label: 'Colis pris en charge', time: '15 janv., 14h15', done: true },
                  { label: 'En transit — Autoroute A6', time: '16 janv., 08h00', done: true },
                  { label: 'Dédouanement', time: 'Estimé 18 janv.', done: false },
                  { label: 'En cours de livraison', time: 'Estimé 19 janv.', done: false },
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${step.done ? 'bg-blue-500 border-blue-500' : 'border-gray-600'}`} />
                      {i < 4 && <div className={`w-0.5 h-8 ${step.done ? 'bg-blue-500/50' : 'bg-gray-700'}`} />}
                    </div>
                    <div className="-mt-0.5">
                      <p className={`text-sm font-medium ${step.done ? 'text-white' : 'text-gray-500'}`}>{step.label}</p>
                      <p className="text-xs text-gray-500">{step.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.3}>
            <div className="relative w-full aspect-square sm:aspect-video lg:aspect-square bg-[#112240] border border-gray-700 rounded-sm shadow-2xl overflow-hidden">
              <TrackMiniMap />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ──────────────────────────── PROJECTS ──────────────────────────── */
const projects = [
  {
    title: 'Refonte de la chaîne logistique transpacifique',
    category: 'Fret maritime',
    image: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?fm=jpg&fit=crop&w=600&q=80',
    description: 'Restructuration complète de la chaîne Asie–États-Unis d\'une entreprise du Fortune 500, réduisant les délais de transit de 35%.',
  },
  {
    title: 'Acheminement d\'aide médicale d\'urgence',
    category: 'Fret aérien',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?fm=jpg&fit=crop&w=600&q=80',
    description: 'Coordination de ponts aériens de fournitures médicales d\'urgence vers 12 pays en moins de 72 heures lors d\'une intervention de crise.',
  },
  {
    title: 'Réseau de distribution de pièces automobiles',
    category: 'Transport terrestre',
    image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?fm=jpg&fit=crop&w=600&q=80',
    description: 'Mise en place d\'un réseau de distribution en flux tendu pour un grand constructeur automobile dans 8 pays européens.',
  },
  {
    title: 'Centre de traitement e-commerce',
    category: 'Entreposage',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?fm=jpg&fit=crop&w=600&q=80',
    description: 'Conception et exploitation d\'un centre logistique de 18 500 m² traitant plus de 50 000 commandes par jour.',
  },
];

const ProjectsSection: React.FC = () => (
  <section id="projects" className="py-16 sm:py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <Reveal direction="bottom">
        <div className="text-center mb-12 sm:mb-16 max-w-3xl mx-auto">
          <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold tracking-wider uppercase rounded-full mb-4">
            Notre portefeuille
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a192f] mb-4">Projets phares</h2>
          <p className="text-gray-600">
            Des études de cas concrètes illustrant notre capacité à relever des défis logistiques complexes à l'échelle mondiale.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        {projects.map((project, i) => (
          <Reveal key={project.title} direction={i % 2 === 0 ? 'left' : 'right'} delay={i * 0.1}>
            <div className="relative group overflow-hidden rounded-sm cursor-pointer h-64 sm:h-80">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f] via-[#0a192f]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <span className="inline-block px-2 py-1 bg-blue-600/80 text-white text-xs font-medium rounded-sm mb-2">
                  {project.category}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-1">{project.title}</h3>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{project.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ──────────────────────────── TESTIMONIALS (PREVIEW) ──────────────────────────── */
const previewReviews = [
  {
    name: 'Sarah Mitchell',
    role: 'VP Supply Chain, TechFlow Inc.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?fm=jpg&fit=crop&w=100&q=80',
    text: 'Global Express Logistics a transformé notre chaîne d\'approvisionnement. Le suivi en temps réel et la communication proactive ont réduit nos incidents de livraison de plus de 60%.',
    rating: 5,
  },
  {
    name: 'James Okonkwo',
    role: 'PDG, AfriTrade Exports',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fm=jpg&fit=crop&w=100&q=80',
    text: 'Du dédouanement à la livraison du dernier kilomètre, Global Express Logistics gère tout de façon fluide. Notre pilier logistique depuis 5 ans.',
    rating: 5,
  },
  {
    name: 'Elena Vasquez',
    role: 'Directrice Logistique, MedPharma Global',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fm=jpg&fit=crop&w=100&q=80',
    text: 'Le transport pharmaceutique sous température dirigée est irréprochable. Zéro perte sur plus de 3 000 expéditions. Une fiabilité remarquable.',
    rating: 5,
  },
];

const TestimonialsSection: React.FC = () => (
  <section id="testimonials" className="py-16 sm:py-24 bg-[#f8f9fb] overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <Reveal direction="bottom">
        <div className="text-center mb-12 sm:mb-16 max-w-3xl mx-auto">
          <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold tracking-wider uppercase rounded-full mb-4">
            Témoignages clients
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a192f] mb-4">Ce que disent nos clients</h2>
          <p className="text-gray-600">
            Approuvé par plus de 500 entreprises mondiales. Plus de 30 avis clients vérifiés.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {previewReviews.map((t, i) => (
          <Reveal key={t.name} direction="bottom" delay={i * 0.15}>
            <div className="bg-white p-6 sm:p-8 rounded-sm border border-gray-100 shadow-sm hover:shadow-lg transition-shadow h-full flex flex-col">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed flex-1 italic">« {t.text} »</p>
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-gray-100">
                <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-[#0a192f] text-sm">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* See All Reviews Button */}
      <Reveal direction="bottom" delay={0.3}>
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-6 py-4 shadow-sm mb-6">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
            </div>
            <span className="text-sm text-gray-600">4,9 / 5 · <strong className="text-[#0a192f]">30+ avis</strong></span>
          </div>
          <div>
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0a192f] text-white font-semibold rounded-sm hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-700/25 group"
            >
              Voir tous les avis
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

/* ──────────────────────────── FAQ ──────────────────────────── */
const faqs = [
  {
    q: 'Comment suivre mon expédition ?',
    a: 'Saisissez simplement votre numéro de suivi unique (format : GE-XXXX-XX) dans la section Suivi & Traçabilité ci-dessus. Vous obtiendrez les mises à jour en temps réel de sa position, l\'estimation de livraison et l\'historique complet du trajet.',
  },
  {
    q: 'Quels types de marchandises prenez-vous en charge ?',
    a: 'Nous transportons tout, des colis standards aux cargaisons spécialisées : produits pharmaceutiques thermosensibles, équipements industriels hors gabarit, matières dangereuses (avec certification), œuvres d\'art et équipements sensibles.',
  },
  {
    q: 'Proposez-vous le courtage en douane international ?',
    a: 'Oui. Notre équipe interne de courtiers en douane gère l\'ensemble des documents, droits, taxes et conformités réglementaires dans plus de 150 pays. Ce service est inclus dans nos solutions de fret aérien et maritime.',
  },
  {
    q: 'Quels sont vos délais de livraison ?',
    a: 'Les délais varient selon le service : le Courrier Express livre le jour même ou le lendemain, le Fret Aérien prend en moyenne 1 à 5 jours ouvrés à l\'international, le Fret Maritime entre 15 et 45 jours selon la route, et le Transport Terrestre entre 1 et 7 jours.',
  },
  {
    q: 'Comment garantissez-vous la sécurité des cargaisons ?',
    a: 'Nous utilisons le suivi GPS sur tous nos véhicules, des scellés inviolables, des conteneurs climatisés, des centres de surveillance 24h/24 et une assurance complète. Nos opérations sont certifiées ISO 9001 et 14001.',
  },
  {
    q: 'Puis-je obtenir une solution logistique sur mesure pour mon entreprise ?',
    a: 'Tout à fait. Nos équipes conçoivent avec vous des stratégies de chaîne d\'approvisionnement personnalisées incluant flotte dédiée, entreposage, réseaux de distribution et intégration technologique. Contactez-nous pour une consultation gratuite.',
  },
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Reveal direction="bottom">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold tracking-wider uppercase rounded-full mb-4">
              Questions fréquentes
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0a192f] mb-4">Foire aux questions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tout ce que vous devez savoir sur nos services logistiques. Vous ne trouvez pas votre réponse ? Contactez-nous directement.
            </p>
          </div>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={i} direction="bottom" delay={i * 0.05}>
              <div className="border border-gray-200 rounded-sm overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-[#0a192f] text-sm sm:text-base pr-4">{faq.q}</span>
                  {openIndex === i
                    ? <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    : <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  }
                </button>
                {openIndex === i && (
                  <div className="px-5 sm:px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ──────────────────────────── CONTACT ──────────────────────────── */
const ContactSection: React.FC = () => {
  const [form, setForm] = useState({ full_name: '', company: '', email: '', phone: '', service_type: '', details: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name.trim() || !form.email.trim() || !form.service_type) {
      setError('Veuillez renseigner votre nom, votre e-mail et le service souhaité.');
      return;
    }
    try {
      setSubmitting(true);
      setError('');
      const res = await quotes.submit({
        full_name: form.full_name.trim(),
        company: form.company.trim() || undefined,
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        service_type: form.service_type,
        details: form.details.trim() || undefined,
      });
      if (res.error) throw new Error(res.error);
      setSubmitted(true);
      setForm({ full_name: '', company: '', email: '', phone: '', service_type: '', details: '' });
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#0a192f] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <Reveal direction="left" delay={0.1}>
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold tracking-wider uppercase rounded-full border border-blue-500/30">
                Contactez-nous
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">Faisons avancer votre entreprise.</h2>
              <p className="text-gray-300 leading-relaxed">
                Que vous ayez besoin d'une expédition ponctuelle ou d'un partenaire logistique complet, notre équipe est prête
                à concevoir la solution adaptée à vos besoins.
              </p>

              <div className="space-y-5 pt-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600/20 rounded-sm flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Siège social</h4>
                    <p className="text-sm text-gray-400 mt-1">Wyoming</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600/20 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Téléphone</h4>
                    <p className="text-sm text-gray-400 mt-1">+1 (412) 227-3484</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600/20 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">E-mail</h4>
                    <p className="text-sm text-gray-400 mt-1">support@globalexpresslogistics.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600/20 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Horaires d'ouverture</h4>
                    <p className="text-sm text-gray-400 mt-1">Lun–Ven : 8h–20h EST | Support suivi 24h/24 et 7j/7</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?fm=jpg&fit=crop&w=600&q=80"
                  alt="Bureaux"
                  className="w-full h-48 object-cover rounded-sm opacity-60"
                />
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.2}>
            <div className="bg-white rounded-sm p-6 sm:p-8 shadow-2xl">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0a192f]">Demande de devis envoyée !</h3>
                  <p className="text-sm text-gray-600">
                    Merci pour votre confiance. Notre équipe examinera votre demande et vous répondra dans les plus brefs délais.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-[#0a192f] text-white text-sm font-medium rounded-sm hover:bg-[#112d57] transition-colors"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-[#0a192f] mb-6">Demander un devis gratuit</h3>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Nom complet *</label>
                        <input type="text" placeholder="Jean Dupont" value={form.full_name} onChange={(e) => setForm(f => ({ ...f, full_name: e.target.value }))} required className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-gray-800 focus:border-[#0a192f] focus:ring-1 focus:ring-[#0a192f] outline-none" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Entreprise</label>
                        <input type="text" placeholder="Votre entreprise" value={form.company} onChange={(e) => setForm(f => ({ ...f, company: e.target.value }))} className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-gray-800 focus:border-[#0a192f] focus:ring-1 focus:ring-[#0a192f] outline-none" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">E-mail *</label>
                        <input type="email" placeholder="jean@entreprise.com" value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} required className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-gray-800 focus:border-[#0a192f] focus:ring-1 focus:ring-[#0a192f] outline-none" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Téléphone</label>
                        <input type="tel" placeholder="+33 1 23 45 67 89" value={form.phone} onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-gray-800 focus:border-[#0a192f] focus:ring-1 focus:ring-[#0a192f] outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Service souhaité *</label>
                      <select value={form.service_type} onChange={(e) => setForm(f => ({ ...f, service_type: e.target.value }))} required className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-gray-800 focus:border-[#0a192f] focus:ring-1 focus:ring-[#0a192f] outline-none bg-white">
                        <option value="">Sélectionner un service...</option>
                        <option value="Fret aérien">Fret aérien</option>
                        <option value="Fret maritime">Fret maritime</option>
                        <option value="Transport terrestre">Transport terrestre</option>
                        <option value="Courrier express">Courrier express</option>
                        <option value="Entreposage et distribution">Entreposage et distribution</option>
                        <option value="Fret spécialisé">Fret spécialisé</option>
                        <option value="Transport d'animaux">Transport d'animaux</option>
                        <option value="Solution sur mesure">Solution sur mesure</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Message</label>
                      <textarea rows={4} placeholder="Décrivez vos besoins d'expédition..." value={form.details} onChange={(e) => setForm(f => ({ ...f, details: e.target.value }))} className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-gray-800 focus:border-[#0a192f] focus:ring-1 focus:ring-[#0a192f] outline-none resize-none" />
                    </div>
                    {error && (
                      <p className="text-red-600 text-xs font-medium bg-red-50 px-3 py-2 rounded-sm">{error}</p>
                    )}
                    <button type="submit" disabled={submitting} className="w-full px-6 py-3.5 bg-[#0a192f] text-white font-medium hover:bg-[#112d57] transition-all rounded-sm flex items-center justify-center gap-2 disabled:opacity-60">
                      {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      {submitting ? 'Envoi en cours...' : 'Envoyer la demande'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ──────────────────────────── MAIN HOME ──────────────────────────── */
const Home: React.FC = () => {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TrackSection />
      <ProjectsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </Layout>
  );
};

export default Home;
