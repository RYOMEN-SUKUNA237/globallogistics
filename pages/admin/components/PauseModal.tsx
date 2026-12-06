import React, { useEffect, useState } from 'react';
import { Pause, Play, X, Loader2 } from 'lucide-react';
import * as api from '../../../services/api';
import { Shipment } from '../types';
import useEscapeKey from './useEscapeKey';

const GENERAL_CATEGORIES = ['Retenue en douane', 'Retard météo', 'Congestion portuaire', 'Problème de document', 'Changement de transit', 'Destinataire absent', 'Contrôle de sécurité', 'Panne de véhicule', 'Autre'];
const ANIMAL_CATEGORIES = ['Contrôle vétérinaire', 'Visite vétérinaire d’urgence', 'Alimentation et hydratation', 'Promenade / exercice', 'Période de repos (obligatoire)', 'Température hors plage', 'Quarantaine requise', 'Gestion du stress / anxiété', 'Toilettage et hygiène', 'Entretien de la caisse', 'Météo — dangereuse pour l’animal', 'Problème de carnet vaccinal', 'Blocage permis import/export', 'Autre'];

interface Props {
  shipment: Shipment | null;
  onClose: () => void;
  onDone: (message: string) => void;
}

/**
 * Pause (with a hold category and reason) or resume a shipment. Customers are
 * emailed by the server either way.
 */
const PauseModal: React.FC<Props> = ({ shipment, onClose, onDone }) => {
  const [category, setCategory] = useState('');
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setCategory('');
    setReason('');
    setError('');
  }, [shipment?.id]);

  useEscapeKey(onClose, !!shipment);

  if (!shipment) return null;
  const resuming = shipment.isPaused;
  const categories = shipment.type === 'Live Animals' || shipment.type === 'Animaux vivants' ? ANIMAL_CATEGORIES : GENERAL_CATEGORIES;

  const confirm = async () => {
    setBusy(true);
    setError('');
    try {
      await api.shipments.togglePause(shipment.trackingId, resuming ? {} : { pause_category: category, pause_reason: reason.trim() || undefined });
      onDone(resuming ? `▶️ ${shipment.trackingId} reprise` : `⏸ ${shipment.trackingId} mise en pause`);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Impossible de mettre à jour l’expédition.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-bold text-[#0a192f]">{resuming ? '▶ Reprendre l’expédition' : '⏸ Mettre l’expédition en pause'}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg" aria-label="Fermer"><X size={20} className="text-gray-500" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="bg-gray-50 px-4 py-3 rounded-lg flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">Expédition</p>
              <p className="font-mono font-bold text-[#0a192f]">{shipment.trackingId}</p>
            </div>
            <div className="text-right min-w-0">
              <p className="text-xs text-gray-400 truncate">{shipment.origin}</p>
              <p className="text-xs text-gray-400 truncate">→ {shipment.destination}</p>
            </div>
          </div>

          {!resuming && (
            <>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Motif de blocage *</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:border-[#0a192f] outline-none bg-white">
                  <option value="">Sélectionner une catégorie…</option>
                  {categories.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Raison / détails</label>
                <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3}
                  placeholder="Brève explication — incluse dans l’e-mail envoyé au client"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:border-[#0a192f] outline-none resize-none" />
              </div>
              <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-2.5 rounded-lg">
                ⚡ L’expéditeur et le destinataire recevront le motif par e-mail dès confirmation.
              </p>
            </>
          )}
          {resuming && (
            <p className="text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-2.5 rounded-lg">
              ✅ L’expédition reprend là où elle s’est arrêtée et son heure d’arrivée est décalée de la durée de la pause.
              {shipment.pauseCategory ? ` Pause actuelle : ${shipment.pauseCategory}${shipment.pauseReason ? ` — ${shipment.pauseReason}` : ''}.` : ''}
            </p>
          )}

          {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">{error}</p>}

          <div className="flex gap-3 pt-1">
            <button onClick={onClose} className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">Annuler</button>
            <button onClick={confirm} disabled={busy || (!resuming && !category)}
              className={`flex-1 px-4 py-2.5 text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed ${resuming ? 'bg-green-600 hover:bg-green-500' : 'bg-amber-500 hover:bg-amber-400'}`}>
              {busy ? <Loader2 size={14} className="animate-spin" /> : resuming ? <Play size={14} /> : <Pause size={14} />}
              {resuming ? 'Reprendre et notifier' : 'Mettre en pause et notifier'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PauseModal;
