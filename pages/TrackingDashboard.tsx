import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package, MapPin, Clock, CheckCircle, Truck, Pause, RotateCcw,
  ArrowLeft, Phone, Star, ChevronDown, ChevronUp, Box,
  Calendar, Weight, Navigation, Loader2, AlertCircle, Search, Mail, BellRing
} from 'lucide-react';
import { MAPBOX_TOKEN, formatDistance, formatDuration } from '../utils/mapbox';
import { liveState, formatHours } from '../utils/shipmentTimeline';
import LiveShipmentMap from '../components/shipment/LiveShipmentMap';
import JourneyTimeline from '../components/shipment/JourneyTimeline';

const statusConfig: Record<string, { color: string; bg: string; icon: React.ReactNode; label: string }> = {
  'pending':          { color: 'text-gray-600',   bg: 'bg-gray-100',   icon: <Clock size={16} />,       label: 'Commande confirmée' },
  'picked-up':        { color: 'text-purple-600', bg: 'bg-purple-100', icon: <Package size={16} />,     label: 'Pris en charge' },
  'in-transit':       { color: 'text-blue-600',   bg: 'bg-blue-100',   icon: <Truck size={16} />,       label: 'En transit' },
  'out-for-delivery': { color: 'text-cyan-600',   bg: 'bg-cyan-100',   icon: <Navigation size={16} />,  label: 'En cours de livraison' },
  'delivered':        { color: 'text-green-600',  bg: 'bg-green-100',  icon: <CheckCircle size={16} />, label: 'Livré' },
  'returned':         { color: 'text-red-600',    bg: 'bg-red-100',    icon: <RotateCcw size={16} />,   label: 'Retourné' },
  'paused':           { color: 'text-amber-600',  bg: 'bg-amber-100',  icon: <Pause size={16} />,       label: 'En pause' },
};

const CARGO_LABELS: Record<string, string> = {
  'General': 'Général',
  'Electronics': 'Électronique',
  'Pharmaceuticals': 'Produits pharmaceutiques',
  'Perishables': 'Denrées périssables',
  'Auto Parts': 'Pièces automobiles',
  'Documents': 'Documents',
  'Fragile': 'Fragile',
  'Hazardous': 'Matières dangereuses',
  'Live Animals': 'Animaux vivants',
};

const PET_VALUE_LABELS: Record<string, string> = {
  Dog: 'Chien', Cat: 'Chat', Bird: 'Oiseau', Rabbit: 'Lapin', Reptile: 'Reptile',
  Fish: 'Poisson', Horse: 'Cheval', Livestock: 'Bétail', Exotic: 'Exotique', Other: 'Autre',
  Male: 'Mâle', Female: 'Femelle', Unknown: 'Inconnu',
  'up-to-date': 'À jour', partial: 'Partielle', 'not-vaccinated': 'Non vacciné', unknown: 'Inconnu',
  standard: 'Caisse standard', 'airline-approved': 'Agréée compagnie aérienne',
  'soft-sided': 'Sac de transport souple', 'heavy-duty': 'Caisse renforcée',
  custom: 'Enclos sur mesure', 'open-transport': 'Transport ouvert (bétail)',
};

const statusOrder = ['pending', 'picked-up', 'in-transit', 'out-for-delivery', 'delivered'];

const TrackingDashboard: React.FC = () => {
  const { trackingId } = useParams<{ trackingId: string }>();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchInput, setSearchInput] = useState(trackingId || '');
  const [showHistory, setShowHistory] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [subEmail, setSubEmail] = useState('');
  const [subName, setSubName] = useState('');
  const [subLoading, setSubLoading] = useState(false);
  const [subMessage, setSubMessage] = useState('');
  const [subSuccess, setSubSuccess] = useState(false);

  const fetchTracking = async (id: string, quiet = false) => {
    if (!quiet) {
      setLoading(true);
      setError('');
      setData(null);
    }
    try {
      const res = await fetch(`/api/shipments/${id}/track`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Expédition introuvable.');
      setData(json);
    } catch (err: any) {
      if (!quiet) setError(err.message || 'Impossible de trouver cette expédition.');
    } finally {
      if (!quiet) setLoading(false);
    }
  };

  useEffect(() => {
    if (trackingId) fetchTracking(trackingId);
  }, [trackingId]);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!trackingId) return;
    const t = setInterval(() => {
      if (document.visibilityState === 'visible') fetchTracking(trackingId, true);
    }, 60000);
    return () => clearInterval(t);
  }, [trackingId]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      window.location.hash = `/track/${searchInput.trim()}`;
      fetchTracking(searchInput.trim());
    }
  };

  const shipment = data?.shipment;
  const history = data?.history || [];
  const courier = data?.courier;

  const live = shipment ? liveState(shipment, now) : null;
  const finished = shipment?.status === 'delivered' || shipment?.status === 'returned';
  const started = !!shipment?.departed_at && shipment?.status !== 'pending';
  const liveProgress = !shipment ? 0 : finished ? 100 : live ? live.progress : Number(shipment.computed_progress ?? shipment.progress ?? 0);
  const remainingHours = live ? Math.max(0, live.tl.totalHours - live.elapsed) : 0;
  const pet = shipment?.pet_details && Object.keys(shipment.pet_details).length ? shipment.pet_details : null;
  const heldAtAirport = !!shipment?.is_paused && shipment?.pause_category === 'Transit Stop';

  const stepStatus = shipment?.status === 'paused' ? (shipment.status_before_pause || (started ? 'in-transit' : 'pending')) : shipment?.status;
  const currentStatusIdx = shipment ? statusOrder.indexOf(stepStatus) : -1;

  let etaText = '';
  if (shipment) {
    if (finished) etaText = shipment.status === 'delivered' ? 'Livré' : 'Retourné';
    else if (!started) etaText = "En attente d'enlèvement";
    else if (shipment.is_paused) etaText = `En pause · ${formatHours(remainingHours)} restantes après reprise`;
    else etaText = remainingHours > 0 ? `${formatHours(remainingHours)} restantes` : 'Arrivée imminente';
  }

  const arrivalText = (() => {
    if (!shipment) return '';
    if (shipment.status === 'delivered' && shipment.actual_delivery) {
      return new Date(`${String(shipment.actual_delivery).slice(0, 10)}T12:00:00`).toLocaleDateString('fr-FR', { dateStyle: 'medium' });
    }
    let ms = new Date(String(shipment.estimated_delivery)).getTime();
    if (isNaN(ms)) return String(shipment.estimated_delivery || '—');
    if (shipment.is_paused && shipment.paused_at) ms += Math.max(0, now - new Date(shipment.paused_at).getTime());
    return new Date(ms).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
  })();

  let stage: { icon: string; title: string; detail: string; tone: 'blue' | 'sky' | 'amber' | 'green' | 'gray' } | null = null;
  if (shipment && live) {
    const st = live.state;
    if (finished) stage = { icon: shipment.status === 'delivered' ? '✅' : '↩️', title: shipment.status === 'delivered' ? 'Livré' : 'Retourné à l\'expéditeur', detail: shipment.destination, tone: 'green' };
    else if (!started) stage = { icon: '📋', title: 'Commande confirmée — en attente d\'enlèvement', detail: `Durée prévue du trajet : ${formatHours(live.tl.totalHours)}`, tone: 'gray' };
    else if (heldAtAirport) stage = { icon: '✈️', title: `Cargaison retenue à ${st.name || "l'aéroport"}`, detail: shipment.pause_reason || 'Les opérations aéroportuaires sont en cours. Votre expédition reprendra prochainement.', tone: 'sky' };
    else if (shipment.is_paused) stage = { icon: '⏸', title: `En pause${shipment.pause_category ? ` — ${shipment.pause_category}` : ''}`, detail: shipment.pause_reason || 'Notre équipe travaille à la reprise de votre expédition dans les plus brefs délais.', tone: 'amber' };
    else if (st.kind === 'move') {
      const verb = st.mode === 'air' ? 'En vol' : st.mode === 'sea' ? 'En mer' : 'Sur la route';
      stage = { icon: st.icon, title: `${verb} : ${st.label}`, detail: `${st.segment?.from.name} → ${st.segment?.to.name} · arrivée prévue dans ${formatHours(st.remainingInPhaseHours)}`, tone: 'blue' };
    } else {
      stage = { icon: st.icon, title: st.label, detail: `${st.name} · prochaine étape dans ${formatHours(st.remainingInPhaseHours)}`, tone: st.role === 'transit' ? 'sky' : 'blue' };
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#0a192f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.jpg" alt="Global Express" className="w-9 h-9 object-cover rounded-lg" />
            <span className="text-lg font-bold tracking-tight">Global Express Logistics</span>
          </Link>
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <div className="relative">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Numéro de suivi..."
                className="w-48 sm:w-64 h-10 pl-4 pr-10 bg-white/10 border border-white/20 rounded-lg text-sm text-white placeholder-white/40 focus:outline-none focus:border-blue-400 focus:bg-white/15 font-mono"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-white/50 hover:text-white">
                <Search size={16} />
              </button>
            </div>
          </form>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#0a192f] mb-6 transition-colors">
          <ArrowLeft size={16} /> Retour à l'accueil
        </Link>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin text-blue-600" />
          </div>
        )}

        {error && !loading && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
            <AlertCircle size={48} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-bold text-[#0a192f] mb-2">Expédition introuvable</h2>
            <p className="text-gray-500 mb-6">{error}</p>
            <form onSubmit={handleSearch} className="max-w-md mx-auto flex gap-2">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Essayer un autre numéro de suivi..."
                className="flex-1 h-12 pl-4 border border-gray-200 rounded-lg text-sm font-mono focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              />
              <button type="submit" className="px-6 h-12 bg-[#0a192f] text-white rounded-lg text-sm font-medium hover:bg-[#112d57] transition-colors">Suivre</button>
            </form>
          </motion.div>
        )}

        {shipment && !loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="space-y-6">
            {/* Hero Card */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-gradient-to-r from-[#0a192f] to-[#112d57] text-white px-6 sm:px-8 py-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="text-blue-300 text-xs font-medium uppercase tracking-wider mb-1">Numéro de suivi</p>
                    <h1 className="text-2xl sm:text-3xl font-bold font-mono">{shipment.tracking_id}</h1>
                  </div>
                  {heldAtAirport ? (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-sky-500 text-white shadow-lg shadow-sky-500/20">
                      ✈️ Retenu à l'aéroport de transit
                    </div>
                  ) : (
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold ${
                      statusConfig[shipment.status]?.bg || 'bg-gray-100'
                    } ${statusConfig[shipment.status]?.color || 'text-gray-600'}`}>
                      {statusConfig[shipment.status]?.icon}
                      {statusConfig[shipment.status]?.label || shipment.status}
                    </div>
                  )}
                </div>
              </div>

              {/* Progress Steps */}
              <div className="px-6 sm:px-8 py-6">
                <div className="flex items-center justify-between mb-2">
                  {statusOrder.map((status, i) => {
                    const cfg = statusConfig[status];
                    const isDone = i <= currentStatusIdx;
                    const isCurrent = i === currentStatusIdx;
                    return (
                      <React.Fragment key={status}>
                        <div className="flex flex-col items-center flex-shrink-0">
                          <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: isCurrent ? 1.1 : 1 }}
                            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-colors ${
                              isDone ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'
                            } ${isCurrent ? 'ring-4 ring-blue-200' : ''}`}
                          >
                            {cfg?.icon || <Clock size={16} />}
                          </motion.div>
                          <p className={`text-[10px] sm:text-xs mt-2 font-medium text-center max-w-[80px] ${isDone ? 'text-[#0a192f]' : 'text-gray-400'}`}>
                            {cfg?.label}
                          </p>
                        </div>
                        {i < statusOrder.length - 1 && (
                          <div className={`flex-1 h-1 mx-1 sm:mx-2 rounded-full ${i < currentStatusIdx ? 'bg-blue-600' : 'bg-gray-200'}`} />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Progress bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progression</span>
                    <div className="flex items-center gap-3">
                      {etaText && <span className="text-blue-600 font-medium">{etaText}</span>}
                      <span className="font-semibold text-[#0a192f]">{Math.round(liveProgress)}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <motion.div
                      className={`h-2.5 rounded-full ${shipment.is_paused ? (heldAtAirport ? 'bg-sky-500' : 'bg-amber-500') : finished ? 'bg-green-500' : 'bg-blue-600'}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, liveProgress)}%` }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* What is happening now */}
            {stage && (
              <div className={`rounded-xl border p-4 sm:p-5 flex items-start sm:items-center gap-4 shadow-sm ${
                stage.tone === 'sky' ? 'bg-sky-50 border-sky-200'
                  : stage.tone === 'amber' ? 'bg-amber-50 border-amber-200'
                  : stage.tone === 'green' ? 'bg-green-50 border-green-200'
                  : stage.tone === 'gray' ? 'bg-gray-50 border-gray-200'
                  : 'bg-blue-50 border-blue-200'
              }`}>
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-xl">{stage.icon}</div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-gray-500">Étape actuelle</p>
                  <h4 className="text-sm sm:text-base font-bold text-[#0a192f]">{stage.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{stage.detail}</p>
                </div>
              </div>
            )}

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Map */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-3">
                  <h3 className="font-bold text-[#0a192f] text-sm">Carte de suivi en direct</h3>
                  {shipment.route_distance && (
                    <div className="flex gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1"><MapPin size={12} /> {formatDistance(Number(shipment.route_distance))}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {live ? formatHours(live.tl.totalHours) : formatDuration(Number(shipment.route_duration) || 0)}</span>
                    </div>
                  )}
                </div>
                {MAPBOX_TOKEN && live ? (
                  <LiveShipmentMap shipment={shipment} nowMs={now} />
                ) : (
                  <div className="h-[380px] bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <MapPin size={40} className="mx-auto mb-2 opacity-30" />
                      <p className="text-sm">{!MAPBOX_TOKEN ? 'Carte indisponible' : 'Données de localisation indisponibles'}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar Info */}
              <div className="space-y-6">
                {/* Shipment Details */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-3 border-b border-gray-100">
                    <h3 className="font-bold text-[#0a192f] text-sm">Détails de l'expédition</h3>
                  </div>
                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase font-medium mb-0.5">De</p>
                        <p className="text-sm font-medium text-[#0a192f]">{shipment.origin}</p>
                        <p className="text-xs text-gray-500">{shipment.sender_name}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase font-medium mb-0.5">À</p>
                        <p className="text-sm font-medium text-[#0a192f]">{shipment.destination}</p>
                        <p className="text-xs text-gray-500">{shipment.receiver_name}</p>
                      </div>
                    </div>
                    <hr className="border-gray-100" />
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-start gap-2">
                        <Box size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase">Type de fret</p>
                          <p className="font-medium text-[#0a192f]">{CARGO_LABELS[shipment.cargo_type] || shipment.cargo_type}</p>
                        </div>
                      </div>
                      {shipment.weight && (
                        <div className="flex items-start gap-2">
                          <Weight size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-[10px] text-gray-400 uppercase">Poids</p>
                            <p className="font-medium text-[#0a192f]">{shipment.weight}</p>
                          </div>
                        </div>
                      )}
                      <div className="flex items-start gap-2">
                        <Calendar size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase">Créée le</p>
                          <p className="font-medium text-[#0a192f]">{shipment.created_at?.split('T')[0]}</p>
                        </div>
                      </div>
                      {shipment.estimated_delivery && (
                        <div className="flex items-start gap-2">
                          <Clock size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-[10px] text-gray-400 uppercase">Arrivée estimée</p>
                            <p className="font-medium text-[#0a192f]">{arrivalText}</p>
                            {etaText && <p className="text-[10px] text-blue-600 font-medium mt-0.5">{etaText}</p>}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Live animal */}
                {pet && (
                  <div className="bg-white rounded-xl border border-amber-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-3 border-b border-amber-100 bg-amber-50/60">
                      <h3 className="font-bold text-[#0a192f] text-sm">🐾 Animal à bord</h3>
                    </div>
                    <div className="p-5 space-y-3">
                      <p className="text-base font-semibold text-[#0a192f]">
                        {PET_VALUE_LABELS[pet.species] || pet.species}{pet.breed ? ` · ${pet.breed}` : ''}
                      </p>
                      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                        {[
                          ['Âge', pet.age],
                          ['Sexe', PET_VALUE_LABELS[pet.gender] || pet.gender],
                          ['Couleur', pet.color],
                          ['Poids', pet.weight ? `${pet.weight} kg` : ''],
                          ['Vaccinations', PET_VALUE_LABELS[pet.vaccinationStatus] || (pet.vaccinationStatus ? String(pet.vaccinationStatus).replace(/-/g, ' ') : '')],
                          ['Caisse', PET_VALUE_LABELS[pet.crateType] || (pet.crateType ? String(pet.crateType).replace(/-/g, ' ') : '')],
                          ['Température', pet.tempMin || pet.tempMax ? `${pet.tempMin || '?'}–${pet.tempMax || '?'} °C` : ''],
                        ].filter(([, v]) => v).map(([k, v]) => (
                          <div key={k as string}>
                            <dt className="text-[10px] text-gray-400 uppercase">{k}</dt>
                            <dd className="font-medium text-[#0a192f] capitalize">{v}</dd>
                          </div>
                        ))}
                      </dl>
                      {pet.feedingSchedule && (
                        <p className="text-xs text-gray-600"><span className="font-semibold text-gray-700">Alimentation :</span> {pet.feedingSchedule}</p>
                      )}
                      {pet.specialCare && (
                        <p className="text-xs text-gray-600"><span className="font-semibold text-gray-700">Soins particuliers :</span> {pet.specialCare}</p>
                      )}
                      <p className="text-[10px] text-gray-400">Nos agents veillent sur l'animal à chaque escale. Les pauses de soins s'affichent sur cette page.</p>
                    </div>
                  </div>
                )}

                {/* Journey stages */}
                {live && (
                  <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
                      <h3 className="font-bold text-[#0a192f] text-sm">Itinéraire</h3>
                      {shipment.route_summary && <span className="text-[10px] text-gray-500">{shipment.route_summary}</span>}
                    </div>
                    <div className="p-5 max-h-[420px] overflow-y-auto">
                      <JourneyTimeline live={live} paused={!!shipment.is_paused} started={started && !finished ? true : finished} nowMs={now} />
                    </div>
                  </div>
                )}

                {/* Courier Info */}
                {courier && (
                  <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-3 border-b border-gray-100">
                      <h3 className="font-bold text-[#0a192f] text-sm">Livreur assigné</h3>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white font-bold text-lg">
                          {courier.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-[#0a192f]">{courier.name}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                            <span className="flex items-center gap-1"><Truck size={12} /> {courier.vehicle_type}</span>
                            <span className="flex items-center gap-1"><Star size={12} className="text-amber-500" /> {courier.rating}</span>
                          </div>
                        </div>
                      </div>
                      {courier.phone && (
                        <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                          <Phone size={14} className="text-gray-400" />
                          <span>{courier.phone}</span>
                        </div>
                      )}
                      <p className="text-[10px] text-gray-400 mt-2 font-mono">{courier.courier_id}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Tracking History */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="font-bold text-[#0a192f] text-sm">Historique de suivi ({history.length} mise{history.length > 1 ? 's' : ''} à jour)</h3>
                {showHistory ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
              </button>
              <AnimatePresence>
                {showHistory && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 space-y-0">
                      {history.map((entry: any, i: number) => {
                        const cfg = statusConfig[entry.status] || statusConfig['pending'];
                        const when = new Date(entry.created_at);
                        return (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex gap-4"
                          >
                            <div className="flex flex-col items-center">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${cfg.bg} ${cfg.color}`}>
                                {cfg.icon}
                              </div>
                              {i < history.length - 1 && <div className="w-0.5 flex-1 bg-gray-200 min-h-[20px]" />}
                            </div>
                            <div className="pb-6 flex-1">
                              <p className="text-sm font-semibold text-[#0a192f]">{cfg.label}</p>
                              {entry.location && <p className="text-xs text-gray-500 mt-0.5">{entry.location}</p>}
                              {entry.notes && <p className="text-xs text-gray-600 mt-0.5">{entry.notes}</p>}
                              <p className="text-[10px] text-gray-400 mt-1 font-mono">
                                {isNaN(when.getTime()) ? entry.created_at : when.toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })}
                              </p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Route Summary */}
            {shipment.route_summary && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl px-6 py-4 flex items-center gap-3">
                <Navigation size={18} className="text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-blue-900">Itinéraire : {shipment.route_summary}</p>
                  {shipment.route_distance && (
                    <p className="text-xs text-blue-600 mt-0.5">
                      {formatDistance(shipment.route_distance)} • Est. {formatDuration(shipment.route_duration || 0)}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Email Subscription */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 sm:px-8 py-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BellRing size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0a192f] text-sm">Recevoir les alertes par e-mail</h3>
                    <p className="text-xs text-gray-500">Recevez une notification à chaque changement de statut de cette expédition</p>
                  </div>
                </div>

                {subMessage ? (
                  <div className={`p-4 rounded-lg text-sm font-medium ${
                    subSuccess ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
                  }`}>
                    {subMessage}
                  </div>
                ) : (
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    if (!subEmail || !subEmail.includes('@')) return;
                    setSubLoading(true);
                    try {
                      const { emails } = await import('../services/api');
                      const res = await emails.subscribe({
                        tracking_id: shipment.tracking_id,
                        email: subEmail,
                        name: subName || undefined,
                      });
                      if (res.error) throw new Error(res.error);
                      setSubSuccess(true);
                      setSubMessage('Inscription confirmée ! Vous recevrez les mises à jour par e-mail pour cette expédition.');
                    } catch (err: any) {
                      setSubSuccess(false);
                      setSubMessage(err.message || "Échec de l'inscription.");
                    } finally {
                      setSubLoading(false);
                    }
                  }} className="space-y-3">
                    <input
                      type="text"
                      value={subName}
                      onChange={(e) => setSubName(e.target.value)}
                      placeholder="Votre nom (optionnel)"
                      className="w-full h-10 px-4 border border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                    />
                    <div className="flex gap-2">
                      <input
                        type="email"
                        value={subEmail}
                        onChange={(e) => setSubEmail(e.target.value)}
                        placeholder="votre@email.com"
                        required
                        className="flex-1 h-10 px-4 border border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                      />
                      <button
                        type="submit"
                        disabled={subLoading || !subEmail.includes('@')}
                        className="px-5 h-10 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        {subLoading ? <Loader2 size={14} className="animate-spin" /> : <Mail size={14} />}
                        S'abonner
                      </button>
                    </div>
                    <p className="text-[10px] text-gray-400">Nous vous enverrons uniquement les notifications liées à cette expédition.</p>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#0a192f] text-gray-400 text-center py-6 mt-12">
        <p className="text-xs">&copy; 2026 Global Express Logistics. Tous droits réservés.</p>
      </footer>

    </div>
  );
};

export default TrackingDashboard;
