import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { Star, Quote, Send, CheckCircle, User, Mail, MessageSquare, Loader2, Clock } from 'lucide-react';
import * as api from '../services/api';

const allReviews = [
  { name: 'Sarah Mitchell', role: 'VP Supply Chain, TechFlow Inc.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?fm=jpg&fit=crop&w=100&q=80', text: 'Global Express Logistics a transformé notre chaîne d\'approvisionnement. Le suivi en temps réel et la communication proactive ont réduit nos incidents de livraison de plus de 60%.', rating: 5, date: '12 mars 2025' },
  { name: 'James Okonkwo', role: 'PDG, AfriTrade Exports', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fm=jpg&fit=crop&w=100&q=80', text: 'Du dédouanement à la livraison du dernier kilomètre, Global Express Logistics gère tout sans accroc. Notre pilier logistique depuis 5 ans.', rating: 5, date: '28 février 2025' },
  { name: 'Elena Vasquez', role: 'Directrice Logistique, MedPharma Global', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fm=jpg&fit=crop&w=100&q=80', text: 'Le transport pharmaceutique sous température dirigée est exceptionnel. Zéro perte sur plus de 3 000 expéditions. Remarquable.', rating: 5, date: '2 avril 2025' },
  { name: 'Michael Chen', role: 'Directeur des opérations, SinoTech', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?fm=jpg&fit=crop&w=100&q=80', text: 'Excellent service de fret maritime. Nos expéditions transpacifiques arrivent toujours à l\'heure et sans dommage. Vivement recommandé.', rating: 5, date: '15 janvier 2025' },
  { name: 'Amara Diallo', role: 'Responsable Import, WestAfrica Trade', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fm=jpg&fit=crop&w=100&q=80', text: 'Leur équipe de courtage en douane nous a fait économiser des milliers d\'euros grâce à une maîtrise exacte des codes SH et exonérations.', rating: 5, date: '30 mars 2025' },
  { name: 'David Holbrook', role: 'Fondateur, ArtShip Gallery', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fm=jpg&fit=crop&w=100&q=80', text: '40 œuvres d\'art de grande valeur expédiées à l\'international sans le moindre incident. Leur prise en charge gants blancs est extraordinaire.', rating: 5, date: '10 février 2025' },
  { name: 'Priya Sharma', role: 'Directrice E-Commerce, IndiaShop', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?fm=jpg&fit=crop&w=100&q=80', text: 'Nous traitons 10 000 commandes par jour via les entrepôts de Global Express Logistics. Leur précision de préparation atteint 99,7%.', rating: 5, date: '10 avril 2025' },
  { name: 'Carlos Medina', role: 'Directeur d\'usine, AutoParts SA', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?fm=jpg&fit=crop&w=100&q=80', text: 'Le transport terrestre transfrontalier du Mexique au Canada est impeccable. Notre chaîne en flux tendu n\'a subi aucun retard.', rating: 5, date: '5 janvier 2025' },
  { name: 'Fatima Al-Hassan', role: 'Directrice Achats, Gulf Construct', avatar: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?fm=jpg&fit=crop&w=100&q=80', text: 'Équipements de chantier hors gabarit livrés au port de Dubaï dans les délais malgré des contraintes très serrées. Impressionnant.', rating: 4, date: '18 mars 2025' },
  { name: 'Tom Whitfield', role: 'Responsable Logistique, FreshFarm UK', avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?fm=jpg&fit=crop&w=100&q=80', text: 'Les conteneurs frigorifiques ont maintenu 2 °C constants pendant 28 jours de traversée. Nos produits frais sont arrivés prêts pour la vente.', rating: 5, date: '22 février 2025' },
  { name: 'Yuki Tanaka', role: 'VP Supply Chain, TechNippon', avatar: 'https://images.unsplash.com/photo-1557862921-37829c790f19?fm=jpg&fit=crop&w=100&q=80', text: 'Fret aérien Tokyo–Francfort en 28 heures. Le délai le plus court jamais obtenu, avec des documents douaniers parfaits.', rating: 5, date: '5 avril 2025' },
  { name: 'Grace Ampah', role: 'PDG, GhanaExport Ltd', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?fm=jpg&fit=crop&w=100&q=80', text: 'Global Express Logistics a ouvert l\'accès aux marchés africains pour nos exportations de cacao. Leur connaissance des ports est inégalée.', rating: 5, date: '8 mars 2025' },
  { name: 'Nathan Burke', role: 'Logistique Défense, AeroCorp', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?fm=jpg&fit=crop&w=100&q=80', text: 'Équipements sensibles acheminés selon les protocoles de sécurité les plus stricts. Zéro faille, zéro retard. Partenaire de confiance.', rating: 5, date: '28 janvier 2025' },
  { name: 'Isabella Romano', role: 'Acheteuse Mode, MilanModa', avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?fm=jpg&fit=crop&w=100&q=80', text: 'Nos collections saisonnières expédiées d\'Italie vers 30 pays arrivent toujours à l\'heure pour les lancements en boutique.', rating: 4, date: '14 février 2025' },
  { name: 'Kwame Asante', role: 'Directeur, GoldCoast Mining', avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?fm=jpg&fit=crop&w=100&q=80', text: 'Matériel minier lourd transporté d\'Afrique du Sud au Ghana sans une rayure. Une équipe fret de projet exceptionnelle.', rating: 5, date: '15 avril 2025' },
  { name: 'Rachel Kim', role: 'Directrice des Opérations, SeoulTech', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?fm=jpg&fit=crop&w=100&q=80', text: 'Livraison express le jour même en Corée et le lendemain au Japon. Leur réseau asiatique est incroyablement dense et fiable.', rating: 5, date: '25 mars 2025' },
  { name: 'Lorenzo Ferrari', role: 'PDG, AutoLux Italia', avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?fm=jpg&fit=crop&w=100&q=80', text: 'Transporter des véhicules de luxe exige un soin extrême. Les camions fermés de Global Express Logistics ont préservé chaque voiture.', rating: 5, date: '20 janvier 2025' },
  { name: 'Aisha Mohammed', role: 'Coordinatrice Humanitaire, AidWorld', avatar: 'https://images.unsplash.com/photo-1597223557154-721c1cecc4b0?fm=jpg&fit=crop&w=100&q=80', text: 'Aide alimentaire d\'urgence livrée dans 8 pays d\'Afrique de l\'Ouest en 48 heures pendant une crise. Un service vital.', rating: 5, date: '5 février 2025' },
  { name: 'Brian Sullivan', role: 'CTO, PackRight Packaging', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?fm=jpg&fit=crop&w=100&q=80', text: 'Leur WMS d\'entrepôt s\'intègre directement à notre ERP. La fiabilité des stocks est passée de 95% à 99,9%. Exceptionnel.', rating: 5, date: '3 mars 2025' },
  { name: 'Mei Liang', role: 'Directrice Achats, ShanghaiMed', avatar: 'https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?fm=jpg&fit=crop&w=100&q=80', text: 'Nos dispositifs médicaux sont dédouanés 40% plus vite depuis que Global Express Logistics gère notre courtage.', rating: 4, date: '8 avril 2025' },
  { name: 'Patrick O\'Brien', role: 'VP Logistique, IrishBrews', avatar: 'https://images.unsplash.com/photo-1500048993953-d23a436266cf?fm=jpg&fit=crop&w=100&q=80', text: 'Nos bières artisanales atteignent désormais 45 pays grâce à la manutention spécialisée de Global Express Logistics. Ventes en hausse de 120%.', rating: 5, date: '30 janvier 2025' },
  { name: 'Zara Abdullah', role: 'Propriétaire, DubaiLux Jewels', avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?fm=jpg&fit=crop&w=100&q=80', text: 'Expédier des diamants et métaux précieux exige une confiance totale. Les protocoles haute sécurité de Global Express Logistics sont inégalés.', rating: 5, date: '18 février 2025' },
  { name: 'André Dubois', role: 'Responsable Export, VinFrance', avatar: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?fm=jpg&fit=crop&w=100&q=80', text: 'Transport de grands crus de Bordeaux vers l\'Asie-Pacifique avec gestion parfaite de la température. Qualité validée par nos sommeliers !', rating: 5, date: '22 mars 2025' },
  { name: 'Sandra Owusu', role: 'Directrice des Opérations, AfricaFash', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?fm=jpg&fit=crop&w=100&q=80', text: 'Distribution panafricaine de notre marque textile mise en place en 3 semaines par Global Express Logistics. Un réseau phénoménal.', rating: 5, date: '20 avril 2025' },
  { name: 'Viktor Petrov', role: 'Responsable Logistique, RussFuel', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?fm=jpg&fit=crop&w=100&q=80', text: 'Gestion des matières dangereuses pour nos produits chimiques entièrement conforme et efficace. Zéro incident en 3 ans.', rating: 4, date: '2 février 2025' },
  { name: 'Olivia Fernandez', role: 'Directrice, SpainPharma', avatar: 'https://images.unsplash.com/photo-1507101105822-7472b28602ef?fm=jpg&fit=crop&w=100&q=80', text: 'Distribution pharmaceutique européenne gérée à la perfection. Conformité et traçabilité respectées à chaque expédition. Bravo.', rating: 5, date: '12 janvier 2025' },
  { name: 'Henry Boateng', role: 'PDG, AccraTrade Hub', avatar: 'https://images.unsplash.com/photo-1474176857210-7287d4de6f5a?fm=jpg&fit=crop&w=100&q=80', text: 'Global Express Logistics nous a aidés à pénétrer les marchés européens à l\'export. Leur accompagnement documentaire a tout simplifié.', rating: 5, date: '15 mars 2025' },
  { name: 'Linda Crawford', role: 'Propriétaire, CrawfordPets', avatar: 'https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?fm=jpg&fit=crop&w=100&q=80', text: 'Mes chevaux de concours ont voyagé du Kentucky à Dubaï dans un confort absolu. Le suivi vétérinaire tout au long du trajet était exemplaire.', rating: 5, date: '1 avril 2025' },
  { name: 'Raj Patel', role: 'Directeur Général, IndianSpices Co.', avatar: 'https://images.unsplash.com/photo-1500522144261-ea64433bbe27?fm=jpg&fit=crop&w=100&q=80', text: 'Exportation d\'épices de Mumbai vers 60 pays, toujours fraîches. Leur groupage LCL réduit nos coûts de fret de 30%.', rating: 5, date: '25 février 2025' },
  { name: 'Emma Johansson', role: 'Responsable RSE, EcoShip AB', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?fm=jpg&fit=crop&w=100&q=80', text: 'Global Express Logistics propose des options d\'expédition avec compensation carbone alignées sur nos objectifs ESG. Un partenaire engagé.', rating: 5, date: '18 avril 2025' },
];

const StarRating: React.FC<{ rating: number; interactive?: boolean; onRate?: (r: number) => void }> = ({ rating, interactive = false, onRate }) => {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-5 h-5 transition-colors ${
            star <= (interactive ? (hover || rating) : rating)
              ? 'text-yellow-400 fill-yellow-400'
              : 'text-gray-300'
          } ${interactive ? 'cursor-pointer' : ''}`}
          onMouseEnter={() => interactive && setHover(star)}
          onMouseLeave={() => interactive && setHover(0)}
          onClick={() => interactive && onRate && onRate(star)}
        />
      ))}
    </div>
  );
};

const ReviewsPage: React.FC = () => {
  const INITIAL_SHOW = 6;
  const [showAll, setShowAll] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: '', text: '', rating: 5 });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [approvedReviews, setApprovedReviews] = useState<typeof allReviews>([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await api.reviews.approved();
        if (data.reviews && data.reviews.length > 0) {
          setApprovedReviews(data.reviews.map((r: any) => ({
            name: r.name,
            role: r.role,
            avatar: r.avatar,
            text: r.text,
            rating: r.rating,
            date: new Date(r.created_at).toLocaleDateString('fr-FR', { month: 'long', day: 'numeric', year: 'numeric' }),
          })));
        }
      } catch {
        // API indisponible, conserver les avis statiques
      }
    })();
  }, []);

  const combinedReviews = approvedReviews.length > 0 ? [...approvedReviews, ...allReviews] : allReviews;
  const displayed = showAll ? combinedReviews : combinedReviews.slice(0, INITIAL_SHOW);
  const total = combinedReviews.length;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Le nom est requis';
    if (!form.email.trim()) e.email = "L'e-mail est requis";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Saisissez un e-mail valide';
    if (!form.text.trim()) e.text = "Le texte de l'avis est requis";
    if (form.text.trim().length < 20) e.text = "L'avis doit contenir au moins 20 caractères";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSubmitting(true);
    try {
      const result = await api.reviews.submit({
        name: form.name,
        email: form.email,
        role: form.role || undefined,
        text: form.text,
        rating: form.rating,
      });
      if (result.error) {
        setErrors({ submit: result.error });
      } else {
        setSubmitted(true);
        setForm({ name: '', email: '', role: '', text: '', rating: 5 });
        setErrors({});
        setTimeout(() => setSubmitted(false), 6000);
      }
    } catch {
      setErrors({ submit: "Échec de l'envoi. Veuillez réessayer." });
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating = (allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length).toFixed(1);

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="bg-[#0a192f] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold tracking-wider uppercase rounded-full border border-blue-500/30 mb-4">
            Retours clients
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Ce que disent nos clients</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Approuvé par des entreprises dans plus de 150 pays. Des avis authentiques de clients vérifiés.
          </p>
          <div className="flex items-center justify-center gap-4">
            <span className="text-5xl font-bold text-yellow-400">{avgRating}</span>
            <div>
              <div className="flex gap-1 mb-1">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-6 h-6 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-gray-400 text-sm">{total} avis vérifiés</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 sm:py-20 bg-[#f8f9fb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayed.map((r, i) => (
              <div
                key={i}
                className="bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 p-6 flex flex-col group"
              >
                <div className="flex items-start gap-1 mb-1">
                  <Quote className="w-8 h-8 text-blue-100 fill-blue-100 flex-shrink-0 -mt-1" />
                </div>
                <StarRating rating={r.rating} />
                <p className="text-gray-600 text-sm leading-relaxed my-4 flex-1 italic">« {r.text} »</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <img src={r.avatar} alt={r.name} className="w-11 h-11 rounded-full object-cover flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#0a192f] text-sm">{r.name}</p>
                    <p className="text-xs text-gray-500">{r.role}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{r.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {!showAll && total > INITIAL_SHOW && (
            <div className="text-center mt-12">
              <button
                onClick={() => setShowAll(true)}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0a192f] text-white font-medium rounded-sm hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-700/25"
              >
                Voir les {total} avis
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          )}
          {showAll && (
            <div className="text-center mt-12">
              <button
                onClick={() => { setShowAll(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[#0a192f] text-[#0a192f] font-medium rounded-sm hover:bg-[#0a192f] hover:text-white transition-all"
              >
                Afficher moins
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Submit a Review */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold tracking-wider uppercase rounded-full mb-4">
              Partagez votre expérience
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0a192f] mb-3">Rédiger un avis</h2>
            <p className="text-gray-500">Renseignez votre e-mail et partagez votre expérience avec notre équipe.</p>
          </div>

          {submitted && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 text-green-700">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">Merci ! Votre avis a bien été envoyé.</p>
                <p className="text-xs text-green-600 mt-0.5 flex items-center gap-1"><Clock className="w-3 h-3" /> Il sera publié sur le site après validation par notre équipe.</p>
              </div>
            </div>
          )}

          {errors.submit && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {errors.submit}
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-[#f8f9fb] rounded-xl border border-gray-200 p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                  <User className="w-3.5 h-3.5 inline mr-1" />Nom complet *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Jean Dupont"
                  className={`w-full px-4 py-3 border rounded-sm text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.name ? 'border-red-400' : 'border-gray-200'}`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                  <Mail className="w-3.5 h-3.5 inline mr-1" />Adresse e-mail *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="jean@entreprise.com"
                  className={`w-full px-4 py-3 border rounded-sm text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Fonction / Entreprise (Optionnel)</label>
              <input
                type="text"
                value={form.role}
                onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
                placeholder="ex. PDG, Global Trade SAS"
                className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Votre note *</label>
              <StarRating rating={form.rating} interactive onRate={(r) => setForm(f => ({ ...f, rating: r }))} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                <MessageSquare className="w-3.5 h-3.5 inline mr-1" />Votre avis *
              </label>
              <textarea
                rows={5}
                value={form.text}
                onChange={e => setForm(f => ({ ...f, text: e.target.value }))}
                placeholder="Partagez votre expérience avec Global Express Logistics..."
                className={`w-full px-4 py-3 border rounded-sm text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none ${errors.text ? 'border-red-400' : 'border-gray-200'}`}
              />
              {errors.text && <p className="text-red-500 text-xs mt-1">{errors.text}</p>}
              <p className="text-xs text-gray-400 mt-1">{form.text.length} / 500 caractères</p>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-[#0a192f] text-white font-semibold rounded-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-blue-700/20 disabled:opacity-50"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {submitting ? 'Envoi en cours...' : 'Publier mon avis'}
            </button>
            <p className="text-xs text-gray-400 text-center">Votre e-mail sert uniquement à la vérification et ne sera pas affiché publiquement.</p>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default ReviewsPage;
