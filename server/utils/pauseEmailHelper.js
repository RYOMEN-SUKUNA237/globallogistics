/**
 * pauseEmailHelper.js
 * Professional, category-specific hold messaging for shipment pause emails.
 * Imported by mailer.js — DO NOT rename without updating that import.
 */

const COMPANY_EMAIL_REF = process.env.COMPANY_EMAIL || 'support@globalexpresslogistics.com';
const COMPANY_PHONE_REF = '+1 (412) 227-3484';

/**
 * Returns professional copy for each pause category.
 * @param {string} pauseCategory
 * @param {string|null} location  — where the parcel is held
 */
function getPauseCategoryContent(pauseCategory, location) {
  const cat = (pauseCategory || '').toLowerCase();
  const held = location ? `à <strong>${location}</strong>` : 'dans une installation de transit intermédiaire';

  if (cat.includes('transit stop') || cat.includes('layover') || cat.includes('escale')) {
    return {
      emoji: '✈️',
      label: 'Escale aérienne programmée',
      color: '#0284c7',
      headline: 'Appareil posé pour une escale technique programmée',
      body: `Nous vous informons que l’appareil transportant votre expédition s’est posé ${held} pour une escale de transit planifiée. Cet arrêt fait partie intégrante du plan de vol pour les opérations logistiques, le ravitaillement, le tri du fret et les autorisations aéronautiques.<br><br>
      La cargaison reste sécurisée à bord de l’appareil ou dans la zone de transit sécurisée de l’aéroport. Le vol poursuivra son trajet vers sa destination finale dès l’achèvement des procédures de transit.`,
      action: 'Aucune action n’est requise de votre part. L’expédition reprendra son statut de vol actif sous peu.',
      urgency: null,
    };
  }

  if (cat.includes('custom') || cat.includes('douane') || cat.includes('permit') || cat.includes('permis')) {
    return {
      emoji: '🛃',
      label: 'Retenue douanière et formalités d’importation',
      color: '#7c3aed',
      headline: 'Votre expédition est en cours de traitement par les autorités douanières',
      body: `Nous vous informons que votre expédition est actuellement retenue ${held} dans l’attente du dédouanement. Il s’agit d’une procédure réglementaire standard exigée par les autorités d’importation du pays de destination. Notre équipe logistique coordonne activement avec les agents des douanes pour accélérer la mainlevée de votre cargaison.<br><br>
      Des justificatifs complémentaires peuvent être demandés (facture commerciale, certificat d’origine, liste de colisage ou permis d’importation). Veuillez nous contacter immédiatement si vous avez reçu une notification des douanes ou si vous avez besoin d’aide pour préparer ces documents.`,
      action: 'Notre équipe conformité vous avertira dès que votre expédition sera dédouanée et prête à poursuivre son acheminement.',
      urgency: 'Veuillez répondre rapidement à toute demande de documents douaniers afin d’éviter des retards supplémentaires ou des frais de magasinage.',
    };
  }

  if (cat.includes('weather') || cat.includes('hazard') || cat.includes('météo') || cat.includes('intempérie') || cat.includes('danger')) {
    return {
      emoji: '🌪️',
      label: 'Intempéries sévères — Transit suspendu',
      color: '#0369a1',
      headline: 'Le transit a été temporairement suspendu en raison de conditions météorologiques défavorables',
      body: `La sécurité de votre cargaison et de nos équipes opérationnelles est notre priorité absolue. Votre expédition, actuellement sécurisée ${held}, est momentanément immobilisée en raison de conditions météorologiques dégradées sur l’itinéraire (orages, inondations, températures extrêmes ou autres aléas rendant le transport risqué).<br><br>
      Nos opérations surveillent en continu l’évolution météorologique en lien avec les transporteurs, les autorités portuaires et aéronautiques. Le transit reprendra dès que la situation permettra une circulation sûre.`,
      action: 'Aucune action n’est requise de votre part pour le moment. Vous recevrez une mise à jour dès la reprise de l’acheminement.',
      urgency: null,
    };
  }

  if (cat.includes('security') || cat.includes('inspect') || cat.includes('sécurité') || cat.includes('contrôle') || cat.includes('vétérinaire') || cat.includes('quarantaine') || cat.includes('quarantine')) {
    return {
      emoji: '🔒',
      label: 'Contrôle obligatoire — Suspension temporaire',
      color: '#b45309',
      headline: 'Votre expédition fait l’objet d’une inspection obligatoire',
      body: `Nous vous informons que votre expédition, actuellement retenue ${held}, a été sélectionnée pour un contrôle réglementaire ou de sécurité par les autorités compétentes. Il s’agit d’une procédure de routine appliquée aux expéditions internationales et qui n’indique pas nécessairement une anomalie.<br><br>
      Notre équipe conformité coopère pleinement avec les inspecteurs afin de finaliser le contrôle dans les meilleurs délais tout en préservant l’intégrité de votre cargaison.`,
      action: 'Le transit reprendra immédiatement après validation du contrôle et libération officielle par les autorités.',
      urgency: 'Si vous pensez que votre envoi contient des articles nécessitant une déclaration particulière, contactez-nous sans délai.',
    };
  }

  if (cat.includes('address') || cat.includes('delivery') || cat.includes('adresse') || cat.includes('destinataire') || cat.includes('recipient')) {
    return {
      emoji: '📍',
      label: 'Problème d’adresse ou de remise — Action urgente requise',
      color: '#dc2626',
      headline: 'Livraison impossible en raison d’une anomalie d’adresse ou d’indisponibilité',
      body: `Notre équipe de livraison a rencontré une difficulté concernant les coordonnées de livraison pour votre expédition, actuellement retenue ${held}. L’adresse figurant au dossier est incomplète, introuvable ou le destinataire n’était pas joignable lors de la présentation.<br><br>
      Afin d’éviter des frais de stockage supplémentaires et de garantir la livraison dans les plus brefs délais, nous vous invitons à vérifier et confirmer les informations de livraison.`,
      action: `Veuillez contacter immédiatement notre service client à <a href="mailto:${COMPANY_EMAIL_REF}" style="color:#3b82f6;">${COMPANY_EMAIL_REF}</a> ou par téléphone au ${COMPANY_PHONE_REF}.`,
      urgency: 'URGENT : Sans réponse sous 48 heures, l’expédition pourra être retournée à l’expéditeur ou conservée en entrepôt avec frais supplémentaires.',
    };
  }

  if (cat.includes('vehicle') || cat.includes('mechanical') || cat.includes('breakdown') || cat.includes('véhicule') || cat.includes('panne')) {
    return {
      emoji: '🔧',
      label: 'Incident technique sur véhicule — Transit en pause',
      color: '#374151',
      headline: 'Le transit est momentanément interrompu suite à un aléa mécanique',
      body: `Nous vous informons que le véhicule assurant le transport de votre expédition a rencontré un incident technique en cours de trajet. Votre cargaison est sécurisée ${held} pendant que notre équipe affrète un véhicule de remplacement.<br><br>
      Nos coordinateurs logistiques mettent tout en œuvre pour réaffecter votre envoi avec un impact minimal sur le délai de livraison.`,
      action: 'Le transit reprendra prochainement. Une date de livraison estimée révisée vous sera communiquée dès confirmation du véhicule de relève.',
      urgency: null,
    };
  }

  if (cat.includes('transit') || cat.includes('delay') || cat.includes('congestion') || cat.includes('retard') || cat.includes('port')) {
    return {
      emoji: '⏱️',
      label: 'Retard de transit — Suspension temporaire',
      color: '#0a192f',
      headline: 'Votre expédition subit un ralentissement imprévu en transit',
      body: `Nous vous informons que votre expédition, actuellement retenue ${held}, connaît un retard ponctuel lié à une congestion sur un hub logistique, un report de correspondance ou des contraintes opérationnelles portuaires/aéroportuaires.<br><br>
      Nos équipes travaillent activement avec les transporteurs et les autorités concernées pour relancer l’acheminement au plus vite. Nous vous prions de nous excuser pour la gêne occasionnée.`,
      action: 'Nous vous transmettrons une estimation d’arrivée actualisée dès que le blocage sera résolu et que le transit aura repris.',
      urgency: null,
    };
  }

  // Default / Other
  return {
    emoji: '📋',
    label: 'Expédition temporairement en pause',
    color: '#374151',
    headline: 'Votre expédition a été mise en pause temporairement',
    body: `Nous vous informons que votre expédition est actuellement retenue ${held}. Notre équipe d’exploitation examine activement la situation afin de la résoudre dans les plus brefs délais.<br><br>
    Nous savons à quel point la ponctualité de votre livraison est importante et vous prions de nous excuser pour ce contretemps. Vous serez informé dès la reprise de l’acheminement.`,
    action: 'Aucune action immédiate n’est requise de votre part. Notre équipe vous tiendra informé prochainement.',
    urgency: null,
  };
}

module.exports = { getPauseCategoryContent };
