import type { ReactNode } from "react";
import {
  CREATION_NUMERO_TARIF_TEXTE,
  PORTABILITE_TARIF_TEXTE,
  TARIFS_CREATION_NUMERO,
  TARIFS_PORTABILITE,
} from "@/lib/offres/portabilite";
import type { FaqItem } from "@/lib/structured-data";

/**
 * Données FAQ partagées.
 *
 * Chaque entrée porte DEUX représentations de la réponse :
 * - `answer` : le rendu riche (JSX) pour l'affichage <details> accessible.
 * - `answerText` : la version texte brut, pour le JSON-LD FAQPage (Google et les
 *   IA veulent du texte, pas du JSX). C'est cette source qui alimente le schema.
 *
 * Garder les deux synchronisés lors des mises à jour de contenu.
 */
export interface RichFaqItem {
  question: string;
  answer: ReactNode;
  answerText: string;
}

/** FAQ générale VoIP — pages assistance, contact, trunk SIP au compteur. */
export const GENERAL_FAQ: RichFaqItem[] = [
  {
    question: "Définition de SIP et de la VoIP",
    answerText:
      "Le protocole SIP (Session Initiation Protocol) est l'un des protocoles utilisés en VoIP (Voix sur IP) pour assurer le bon acheminement des communications. C'est l'un des protocoles essentiels et les plus connus de la téléphonie IP : vous pouvez communiquer dès lors que vous avez accès à internet.",
    answer: (
      <p>
        Le protocole <strong>SIP</strong>, pour <strong>S</strong>ession{" "}
        <strong>I</strong>nitiation <strong>P</strong>rotocol, est un des
        protocoles utilisé en VoIP (Voix sur IP) pour assurer le bon
        acheminement de vos communications. Il est un des protocoles essentiels
        et les plus connus de la téléphonie IP. Vous pouvez communiquer dès
        lors que vous avez accès à internet !
      </p>
    ),
  },
  {
    question: "C'est quoi un PABX ou un IPBX ?",
    answerText:
      "Un PABX (Private Automatic Branch Exchange) est un autocommutateur téléphonique privé qui fournit les fonctionnalités d'un standard téléphonique d'entreprise. Un IPBX (IP Private Branch Exchange) est un PABX fonctionnant avec le protocole internet (IP) et la VoIP. Plus qu'un simple standard, un IPBX moderne offre des fonctionnalités de communication unifiée.",
    answer: (
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-lg mb-2">Définition d'un PABX</h3>
          <p className="text-ui-muted mb-3">
            Aujourd'hui, les entreprises utilisent ou sont équipées d'un{" "}
            <strong>PABX</strong>, acronyme anglophone pour <strong>P</strong>
            rivate <strong>A</strong>utomatic <strong>B</strong>ranch{" "}
            <strong>EX</strong>change. C'est un autocommutateur téléphonique
            privé qui permet de livrer les fonctionnalités essentiels pour
            disposer d'un standard téléphonique.
          </p>
          <p className="text-ui-muted">
            Un <strong>PABX</strong> est utilisé dans les systèmes de
            communication d'entreprise pour relier les standards et postes
            téléphoniques internes au réseau téléphonique.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-2">Définition d'un IPBX</h3>
          <p className="text-ui-muted mb-3">
            La téléphonie IP et la VoIP ont pris le dessus sur les réseaux
            téléphoniques commutées (RTC) et cuivres classiques. Les IPBX, pour{" "}
            <strong>I</strong>nternet protocol <strong>P</strong>rivate{" "}
            <strong>B</strong>ranch e<strong>X</strong>change ou encore IP PBX,
            se sont ainsi imposés comme autocommutateurs téléphoniques privés de
            référence.
          </p>
          <p className="font-semibold text-gray-dark mb-3">
            Un IPBX c'est un PABX fonctionnant avec le protocole internet (IP)
            et la VoIP.
          </p>
          <p className="text-ui-muted">
            Enfin, plus que de la simple téléphonie, un PBX IP vous permet de
            disposer de fonctionnalités de communication enrichies. On parle
            d'ailleurs souvent de communication unifiée lorsque l'on évoque un
            IPBX moderne.
          </p>
        </div>
      </div>
    ),
  },
  {
    question: "Qui peut souscrire aux offres de passerelles SIP et Trunk SIP ?",
    answerText:
      "Nos offres de Trunk SIP et de gestion de PBX sont réservées aux entreprises enregistrées et en activité en France ou dans les DROM. Un KBIS ou un avis INSEE est demandé à l'ouverture du compte. Nos clients sont notamment des bureaux d'études, des enseignes de la vente, des établissements de santé, des cabinets comptables ou d'assurance, des centres médicaux et des administrations.",
    answer: (
      <div className="space-y-3">
        <p>
          Nos offres de Trunk SIP ou de gestion de PBX sont réservées
          uniquement aux entreprises enregistrées et en activité en France ou
          dans les DROM. Un KBIS ou un avis INSEE est demandé lors de
          l'ouverture de votre compte.
        </p>
        <p>
          Nos clients sont généralement, des bureaux d'études, des enseignes du
          secteur de la vente, des établissements de santé, des cabinets
          comptables ou d'assurance, des centres médicaux, des administrations,
          et bien d'autres secteurs d'activités.
        </p>
        <p>
          Contactez notre service commercial pour plus d'informations au{" "}
          <a
            href="tel:+594594963500"
            suppressHydrationWarning
            className="text-red-primary hover:underline font-semibold"
          >
            +594 594 963 500
          </a>
        </p>
      </div>
    ),
  },
  {
    question:
      "Y a-t-il des pré-requis techniques à respecter afin de mettre en service une passerelle SIP et un standard téléphonique ?",
    answerText:
      "Nos passerelles Trunk SIP sont hébergées dans des centres de données en France métropolitaine, et nos serveurs de téléphonie IP sur Microsoft Azure ou Amazon AWS en régions françaises ou européennes (conformité RGPD). Pour une bonne qualité de voix, nous recommandons un accès internet de type Fibre FTTO entreprise, Fibre FTTH, Starlink, SDSL cuivre avec 2 Mo dédiés à la VoIP, ou une box 4G 200 Go / illimitée dédiée à la VoIP.",
    answer: (
      <div className="space-y-3">
        <p>
          Nos passerelles Trunk SIP sont hébergées dans des centres de données
          en France Métropolitaine sur une infrastructure opérateur robuste. Nos
          serveurs de téléphonie IP sont hébergés sur Microsoft Azure ou Amazon
          AWS dans des régions Françaises ou Européennes afin de respecter les
          contraintes RGPD.
        </p>
        <p>
          Dans le but de garantir un bon fonctionnement et une bonne qualité de
          la voix, nous vous recommandons d'avoir les accès internet suivants :
        </p>
        <ul className="list-disc list-inside space-y-1 text-ui-muted ml-4">
          <li>Fibre Optique FFTO Entreprise</li>
          <li>Fibre Optique FTTH</li>
          <li>Starlink</li>
          <li>SDSL Cuivre avec 2Mo dédié à la VOIP</li>
          <li>Box 4G 200Go ou illimité dédié à la VOIP</li>
        </ul>
      </div>
    ),
  },
  {
    question: "Puis-je conserver le numéro actuel de mon entreprise ?",
    answerText:
      `Oui. Nous pouvons lancer la portabilité de tous vos numéros actuels. La demande nécessite votre dernière facture opérateur et votre numéro RIO. Si vous ne connaissez pas tous les numéros de votre ligne, nous les recensons par une fiabilisation, facturée ${TARIFS_PORTABILITE.fiabilisationHT} € HT. La portabilité est facturée : ${PORTABILITE_TARIF_TEXTE}. Ces frais sont uniques.`,
    answer: (
      <p>
        Oui. Nous pouvons lancer la portabilité de tous vos numéros actuels.
        La demande nécessite votre dernière facture opérateur et votre numéro RIO.
        Si vous ne connaissez pas tous les numéros de votre ligne, nous les recensons par une fiabilisation,
        facturée {TARIFS_PORTABILITE.fiabilisationHT} € HT.{" "}
        La portabilité est facturée : {PORTABILITE_TARIF_TEXTE}. Ces frais sont uniques.
      </p>
    ),
  },
  {
    question:
      "Est-il possible de créer de nouveaux numéros en zone locale pour ma nouvelle passerelle SIP ?",
    answerText:
      `Oui. Avec notre service de Trunk SIP, vous pouvez créer un numéro en zone locale pour la Guadeloupe, la Martinique, la Guyane ou La Réunion. Pour un numéro SDA France et DOM : ${CREATION_NUMERO_TARIF_TEXTE}. Les frais de création sont uniques.`,
    answer: (
      <p>
        Oui. Avec notre service de Trunk SIP, vous pouvez créer un numéro en zone
        locale pour la Guadeloupe, la Martinique, la Guyane ou La Réunion. Pour un
        numéro SDA France et DOM : {CREATION_NUMERO_TARIF_TEXTE}. Les frais de
        création sont uniques.
      </p>
    ),
  },
  {
    question: "Peut-on créer un numéro de téléphone personnalisé avec une suite logique ?",
    answerText:
      `Oui. Nous pouvons créer un numéro de téléphone respectant une suite logique. Ce service est facturé ${TARIFS_CREATION_NUMERO.suiteLogiqueHT} € HT en frais uniques. La redevance est de ${TARIFS_CREATION_NUMERO.redevanceMensuelleHT} € HT par mois et par numéro.`,
    answer: (
      <p>
        Oui. Nous pouvons créer un numéro de téléphone respectant une suite
        logique. Ce service est facturé {TARIFS_CREATION_NUMERO.suiteLogiqueHT} € HT
        en frais uniques. La redevance est de{" "}
        {TARIFS_CREATION_NUMERO.redevanceMensuelleHT} € HT par mois et par numéro.
      </p>
    ),
  },
  {
    question: "Vous assurez un support technique VoIP ?",
    answerText:
      "Oui, nous proposons un support technique réactif grâce à notre présence en Île-de-France, en Guadeloupe et en Guyane française. Nous supervisons et configurons à distance les postes Fanvil et Yealink via une console dédiée, et nos serveurs de téléphonie IP sont monitorés en temps réel. Cette combinaison de présence dans les DOM et de gestion à distance assure réactivité, disponibilité des lignes et suivi proactif.",
    answer: (
      <div className="space-y-3">
        <p>
          Oui, nous proposons un <strong>support technique réactif</strong>{" "}
          grâce à notre présence en Île-de-France, en Guadeloupe et en
          Guyane Française. Nos experts vous accompagnent pour assurer
          la continuité de votre service.
        </p>
        <p>
          La téléphonie IP offre une grande flexibilité, permettant une{" "}
          <strong>gestion à distance optimale</strong> :
        </p>
        <ul className="list-disc list-inside space-y-2 text-ui-muted ml-4">
          <li>
            Si vous utilisez des postes <strong>Fanvil ou Yealink</strong>,
            notre console dédiée nous permet de superviser et configurer vos
            appareils à distance, sans intervention sur site.
          </li>
          <li>
            Tous vos serveurs de téléphonie IP sont{" "}
            <strong>monitorés en temps réel</strong>, assurant un
            fonctionnement fluide et sécurisé.
          </li>
        </ul>
        <p>
          Cette approche combinant présence dans les DOM et gestion à distance vous
          offre :
        </p>
        <ul className="space-y-1 text-ui-muted">
          <li>✓ <strong>Réactivité</strong> pour les interventions urgentes</li>
          <li>✓ <strong>Disponibilité</strong> permanente de vos lignes</li>
          <li>✓ <strong>Sérénité</strong> avec un suivi proactif</li>
        </ul>
      </div>
    ),
  },
];

/**
 * FAQ spécifique Trunk SIP au compteur (RichFaqItem[] — rendu JSX + texte pour JSON-LD).
 * Utilisée par le composant FaqSection sur la page /telephonie-entreprise/trunk-sip-compteur.
 */
export const COMPTEUR_FAQ: RichFaqItem[] = [
  {
    question:
      "Quelle est la différence entre Trunk SIP au compteur et illimité ?",
    answerText:
      "Le Trunk SIP au compteur facture vos appels émis à la seconde : il convient aux faibles volumes. L'offre illimitée propose un forfait mensuel par appel simultané, avec les appels vers les fixes France et DOM inclus et les mobiles facturés au compteur. Nous comparons les deux formules à partir de vos factures actuelles.",
    answer: (
      <p>
        Le <strong>Trunk SIP au compteur</strong> facture vos appels émis à la seconde : il convient aux faibles volumes.
        L&apos;offre <strong>illimitée</strong> propose un forfait mensuel par appel simultané, avec les appels vers les fixes
        France et DOM inclus et les mobiles facturés au compteur. Nous comparons les deux formules à partir de vos factures actuelles.
      </p>
    ),
  },
  {
    question: "Puis-je garder mes numéros actuels ?",
    answerText:
      `Oui. Nous gérons la portabilité de vos numéros existants et pouvons créer de nouveaux numéros géographiques dans votre zone DOM (0590 Guadeloupe, 0596 Martinique, 0594 Guyane). La portabilité est facturée : ${PORTABILITE_TARIF_TEXTE}. Ces frais sont uniques. Pour un nouveau numéro SDA France et DOM : ${CREATION_NUMERO_TARIF_TEXTE}. Les frais de création sont uniques.`,
    answer: (
      <p>
        <strong>Oui.</strong> Nous gérons la portabilité de vos numéros existants et pouvons créer
        de nouveaux numéros géographiques dans votre zone DOM
        (0590 Guadeloupe, 0596 Martinique, 0594 Guyane).{" "}
        La portabilité est facturée : {PORTABILITE_TARIF_TEXTE}. Ces frais sont uniques.{" "}
        Pour un nouveau numéro SDA France et DOM : {CREATION_NUMERO_TARIF_TEXTE}.
        Les frais de création sont uniques.
      </p>
    ),
  },
  {
    question: "Quel équipement faut-il pour utiliser le Trunk SIP ?",
    answerText:
      "Il faut un IPBX (3CX, Yeastar) ou une passerelle SIP, ainsi qu'une connexion Internet stable (ADSL/Fibre). Si vous n'en avez pas, nous proposons des solutions complètes avec l'équipement et la configuration. Marques compatibles : 3CX, Yeastar, Grandstream, Avaya, Asterisk, et d'autres.",
    answer: (
      <div className="space-y-3">
        <p>
          Vous avez besoin d'un <strong>IPBX</strong> (comme 3CX, Yeastar) ou d'une <strong>passerelle SIP</strong>.
          Si vous n'en avez pas, nous proposons des solutions complètes incluant l'équipement et la configuration.
        </p>
        <p>Une connexion Internet stable (ADSL/Fibre) est également requise.</p>
        <p>
          <strong>Marques compatibles :</strong> 3CX, Yeastar, Grandstream, Avaya, Asterisk, et bien d'autres.
        </p>
      </div>
    ),
  },
  {
    question: "Le support technique est-il disponible localement ?",
    answerText:
      "Oui. Nous sommes présents en Martinique, Guadeloupe et Guyane. Le support à distance est disponible du lundi au vendredi de 8h à 18h (heure locale). Numéros : Guyane 05 94 96 35 00, France 01 89 56 05 00.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Oui, c'est notre avantage principal !</strong> Nous sommes présents en
          <strong> Martinique, Guadeloupe et Guyane</strong>. Support à distance du lundi au vendredi de 8h à 18h (heure locale).
        </p>
        <p>Gestion à distance de vos postes et de votre instance de téléphonie.</p>
        <div className="space-y-1">
          <p><strong>Nos numéros de support :</strong></p>
          <ul className="list-disc list-inside space-y-1 text-ui-muted ml-4">
            <li>Guyane : <a href="tel:+594594963500" className="text-red-primary hover:underline font-semibold">05 94 96 35 00</a></li>
            <li>France : <a href="tel:+33189560500" className="text-red-primary hover:underline font-semibold">01 89 56 05 00</a></li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    question: "Quelle connexion Internet est recommandée ?",
    answerText:
      "Nous recommandons une fibre optique FTTO entreprise (idéal), une SDSL cuivre avec au moins 2 Mb dédiés à la VoIP, une box 4G 200 Go/illimitée en secours, ou une fibre FTTH avec priorité VoIP. La qualité de la connexion impacte directement la qualité des appels.",
    answer: (
      <div className="space-y-3">
        <p><strong>Recommandations techniques :</strong></p>
        <ul className="list-disc list-inside space-y-1 text-ui-muted ml-4">
          <li><strong>Fibre optique FTTO Entreprise</strong> (idéal)</li>
          <li><strong>SDSL Cuivre</strong> avec 2Mb dédiés à la VoIP minimum</li>
          <li><strong>Box 4G</strong> avec forfait 200GB/illimité VoIP en secours</li>
          <li><strong>Fibre FTTH</strong> avec priorité VoIP</li>
        </ul>
        <p className="text-sm text-ui-muted mt-3">
          <strong>Important :</strong> La qualité de votre connexion Internet impacte directement
          la qualité de vos appels. Nous vous accompagnons pour optimiser votre infrastructure.
        </p>
      </div>
    ),
  },
  {
    question: "Comment fonctionne la facturation à la seconde ?",
    answerText:
      "Avec le Trunk SIP au compteur, vous payez uniquement vos communications réelles : facturation dès la première seconde, sans minimum ni paliers de 30 secondes, avec une facture détaillée par appel. Les appels entrants sont gratuits vers un numéro de France métropolitaine et facturés 0,0150 €/min vers un numéro DOM ; sur l'offre BYOC, tout appel entrant est facturé 0,0300 €/min. Exemple : un appel de 1 min 23 s vers un fixe DOM coûte 0,0332 € (83 s × 0,0240 €/min ÷ 60).",
    answer: (
      <div className="space-y-3">
        <p>
          Avec notre <strong>Trunk SIP au compteur</strong>, vous payez uniquement vos communications réelles :
        </p>
        <ul className="space-y-2 text-ui-muted">
          <li className="flex items-start">
            <span className="mr-2 mt-1">✓</span>
            <span><strong>Facturation dès la première seconde</strong> de communication</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 mt-1">✓</span>
            <span><strong>Pas de minimum de facturation</strong> (pas de paliers de 30 secondes)</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 mt-1">✓</span>
            <span><strong>Transparence totale</strong> : facture détaillée avec chaque appel</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 mt-1">✓</span>
            <span><strong>Appels entrants</strong> : gratuits vers un numéro métropole, 0,0150 €/min vers un numéro DOM ; 0,0300 €/min sur tout l'entrant de l'offre BYOC</span>
          </li>
        </ul>
        <p className="rounded-lg border border-red-primary/20 bg-red-primary/5 p-3 text-sm text-gray-dark">
          <strong>Exemple concret :</strong> Un appel de 1 minute 23 secondes vers un fixe DOM
          vous coûtera exactement 0,0332 € (83 secondes × 0,0240 €/minute ÷ 60).
        </p>
      </div>
    ),
  },
];

/** FAQ Aircall (page /telephonie-entreprise/aircall). */
export const AIRCALL_FAQ: RichFaqItem[] = [
  {
    question: "Qu'est-ce qu'Aircall ?",
    answerText:
      "Aircall est la plateforme de communication client propulsée par l'IA, pensée pour les équipes commerciales et support modernes. Fondée à Paris en 2014, elle équipe plus de 22 000 entreprises dans 110+ pays et s'intègre nativement à plus de 200 CRM et outils métiers pour gérer appels, SMS et messages WhatsApp depuis un espace de travail unifié.",
    answer: (
      <p>
        Aircall est la plateforme de communication client propulsée par l'IA, pensée pour les équipes commerciales et support modernes. Fondée à Paris en 2014, elle équipe plus de 22 000 entreprises dans 110+ pays et s'intègre nativement à plus de 200 CRM et outils métiers pour gérer appels, SMS et messages WhatsApp depuis un espace de travail unifié.
      </p>
    ),
  },
  {
    question: "Quelle différence entre Aircall et nos solutions 3CX ou Yeastar ?",
    answerText:
      "3CX et Yeastar sont des standards téléphoniques (IPBX) qui équipent toute l'entreprise. Aircall est une plateforme de communication client 100 % cloud, pensée pour les équipes commerciales et support, avec une intégration native dans votre CRM. Les deux approches sont complémentaires : E2I VoIP vous conseille sur la solution la plus adaptée à votre usage.",
    answer: (
      <p>
        3CX et Yeastar sont des standards téléphoniques (IPBX) qui équipent toute l'entreprise. Aircall est une plateforme de communication client 100 % cloud, pensée pour les équipes commerciales et support, avec une intégration native dans votre CRM. Les deux approches sont complémentaires : E2I VoIP vous conseille sur la solution la plus adaptée à votre usage.
      </p>
    ),
  },
  {
    question: "Comment Aircall s'intègre-t-il à mon CRM ?",
    answerText:
      "Aircall propose plus de 200 intégrations natives, dont HubSpot, Salesforce, Zendesk, Pipedrive, Zoho ou Microsoft Teams. La fiche client s'ouvre à chaque appel et les données se synchronisent automatiquement. E2I VoIP paramètre l'intégration avec votre CRM de bout en bout.",
    answer: (
      <p>
        Aircall propose plus de 200 intégrations natives, dont HubSpot, Salesforce, Zendesk, Pipedrive, Zoho ou Microsoft Teams. La fiche client s'ouvre à chaque appel et les données se synchronisent automatiquement. E2I VoIP paramètre l'intégration avec votre CRM de bout en bout.
      </p>
    ),
  },
  {
    question: "Puis-je avoir des numéros locaux dans les DOM avec Aircall ?",
    answerText:
      `Oui. Nous mettons en place des numéros géographiques adaptés à votre zone (Guadeloupe, Martinique, Guyane, La Réunion) ainsi que des numéros internationaux selon vos besoins. Pour un nouveau numéro SDA France et DOM : ${CREATION_NUMERO_TARIF_TEXTE}. Les frais de création sont uniques.`,
    answer: (
      <p>
        Oui. Nous mettons en place des numéros géographiques adaptés à votre zone (Guadeloupe, Martinique, Guyane, La Réunion) ainsi que des numéros internationaux selon vos besoins.{" "}
        Pour un nouveau numéro SDA France et DOM : {CREATION_NUMERO_TARIF_TEXTE}.
        Les frais de création sont uniques.
      </p>
    ),
  },
  {
    question: "Combien coûte Aircall avec E2I VoIP ?",
    answerText:
      "La tarification dépend du nombre d'utilisateurs, des intégrations et de l'accompagnement souhaité. Nous établissons un devis personnalisé après l'étude de votre projet.",
    answer: (
      <p>
        La tarification dépend du nombre d'utilisateurs, des intégrations et de l'accompagnement souhaité. Nous établissons un devis personnalisé après l'étude de votre projet.
      </p>
    ),
  },
];

/** FAQ Devis en ligne (page /devis-en-ligne). */
export const DEVIS_FAQ: RichFaqItem[] = [
  {
    question: "Quel est le délai moyen pour obtenir un devis personnalisé ?",
    answerText:
      "Nous traitons votre demande de devis du lundi au vendredi. Si votre formulaire est complet, vous recevrez une proposition sous 24 heures ouvrées. Si des informations complémentaires sont nécessaires, notre équipe vous contactera rapidement pour affiner votre demande.",
    answer: (
      <p>
        Nous traitons votre demande de devis du lundi au vendredi. Si votre formulaire est complet,
        vous recevrez une proposition sous 24 heures ouvrées. Si des informations complémentaires
        sont nécessaires, notre équipe vous contactera rapidement pour affiner votre demande.
      </p>
    ),
  },
  {
    question: "Quelles différences entre un Trunk SIP 'au compteur' et 'illimité' ?",
    answerText:
      "Nous recommandons systématiquement à nos clients des Trunk SIP au compteur, soigneusement dimensionnés pour correspondre à leur consommation réelle. Cette solution offre l'avantage de ne payer que les appels effectués, ce qui est particulièrement adapté aux PME ayant un volume d'appels variable.",
    answer: (
      <p>
        Nous recommandons systématiquement à nos clients des Trunk SIP au compteur, soigneusement
        dimensionnés pour correspondre à leur consommation réelle. Cette solution offre l'avantage
        de ne payer que les appels effectués, ce qui est particulièrement adapté aux PME ayant un
        volume d'appels variable.
      </p>
    ),
  },
  {
    question: "Puis-je conserver mes numéros actuels avec votre solution ?",
    answerText:
      `Oui, nous prenons en charge la portabilité de vos numéros fixes en France métropolitaine et dans les DOM TOM. Vous devez nous communiquer votre numéro RIO pour cela. Par ailleurs, nous proposons des solutions flexibles adaptées à votre infrastructure existante. La portabilité est facturée : ${PORTABILITE_TARIF_TEXTE}. Ces frais sont uniques.`,
    answer: (
      <p>
        Oui, nous prenons en charge la portabilité de vos numéros fixes en France métropolitaine et
        dans les DOM TOM. Vous devez nous communiquer votre numéro RIO pour cela. Par ailleurs, nous
        proposons des solutions flexibles adaptées à votre infrastructure existante.{" "}
        La portabilité est facturée : {PORTABILITE_TARIF_TEXTE}. Ces frais sont uniques.
      </p>
    ),
  },
  {
    question: "Quel débit internet est nécessaire pour une qualité d'appel optimale ?",
    answerText:
      "Pour bénéficier d'une qualité d'appel optimale avec nos solutions de téléphonie IP, votre accès Internet doit être conforme à nos spécifications techniques. Nous acceptons les connexions Fibre, 4G, 5G et Starlink. Le débit nécessaire est de 100 Kbps par appel simultané.",
    answer: (
      <p>
        Pour bénéficier d'une qualité d'appel optimale avec nos solutions de téléphonie IP, votre
        accès Internet doit être conforme à nos spécifications techniques. Nous acceptons les
        connexions Fibre, 4G, 5G et Starlink. Le débit nécessaire est de 100 Kbps par appel simultané.
      </p>
    ),
  },
];

/** FAQ 3CX — page /telephonie-3cx */
export const FAQ_3CX: RichFaqItem[] = [
  {
    question: "Qu'est-ce que 3CX et pourquoi choisir cette solution ?",
    answerText:
      `3CX est un système de téléphonie IP (IPBX) logiciel qui remplace votre standard téléphonique traditionnel. Il s'installe sur Windows, Linux ou dans le cloud. Vous gardez vos numéros actuels, vos collaborateurs utilisent leur PC, smartphone ou téléphone IP. E2I installe et configure 3CX pour vous, avec un support local en Martinique, Guadeloupe et Guyane.`,
    answer: (
      <div className="space-y-3">
        <p>
          <strong>3CX</strong> est un système de téléphonie IP (IPBX) logiciel qui remplace votre standard
          téléphonique traditionnel. Il s'installe sur Windows, Linux ou dans le cloud.
        </p>
        <p>
          Vous gardez vos numéros actuels, vos collaborateurs utilisent leur PC, smartphone ou téléphone IP.
          E2I installe et configure 3CX pour vous, avec un support local en Martinique, Guadeloupe et Guyane.
        </p>
      </div>
    ),
  },
  {
    question: "Quels téléphones et appareils sont compatibles avec 3CX ?",
    answerText:
      "3CX est compatible avec la plupart des téléphones IP du marché (Fanvil, Yealink, Grandstream, Snom) ainsi que les softphones 3CX gratuits pour Windows, Mac, iOS et Android. Vous pouvez aussi utiliser un casque USB. Si vous avez déjà des téléphones IP, ils sont probablement compatibles.",
    answer: (
      <div className="space-y-3">
        <p>
          3CX est compatible avec la plupart des téléphones IP du marché : <strong>Fanvil, Yealink,
          Grandstream, Snom</strong> et bien d'autres.
        </p>
        <p>
          Les softphones 3CX sont <strong>gratuits</strong> pour Windows, Mac, iOS et Android. Vous pouvez
          aussi utiliser un casque USB pour passer et recevoir vos appels depuis votre ordinateur.
        </p>
        <p>Si vous avez déjà des téléphones IP, ils sont probablement compatibles — contactez-nous pour vérifier.</p>
      </div>
    ),
  },
  {
    question: "Combien de temps faut-il pour installer 3CX ?",
    answerText:
      `L'installation d'un système 3CX prend généralement entre 1 et 3 jours selon le nombre de postes et la complexité de votre configuration (groupes d'appels, files d'attente, IVR). E2I gère toute la mise en service : installation, configuration des postes, portabilité des numéros et formation de vos équipes.`,
    answer: (
      <div className="space-y-3">
        <p>
          L'installation prend généralement <strong>entre 1 et 3 jours</strong> selon le nombre de postes et
          la complexité de votre configuration (groupes d'appels, files d'attente, IVR).
        </p>
        <p>
          E2I gère toute la mise en service : installation, configuration des postes, portabilité des numéros
          et formation de vos équipes.
        </p>
      </div>
    ),
  },
  {
    question: "Puis-je garder mes numéros actuels avec 3CX ?",
    answerText:
      `Oui, nous prenons en charge la portabilité de vos numéros fixes et mobiles en France métropolitaine et dans les DOM-TOM. Vous nous communiquez votre numéro RIO et nous gérons toute la procédure de portabilité sans interruption de service. La portabilité est facturée : ${PORTABILITE_TARIF_TEXTE}. Ces frais sont uniques.`,
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Oui</strong>, nous prenons en charge la portabilité de vos numéros fixes et mobiles en
          France métropolitaine et dans les DOM-TOM.
        </p>
        <p>
          Vous nous communiquez votre numéro RIO et nous gérons toute la procédure de portabilité sans
          interruption de service.{" "}
          La portabilité est facturée : {PORTABILITE_TARIF_TEXTE}. Ces frais sont uniques.
        </p>
      </div>
    ),
  },
  {
    question: "Quel support technique E2I propose-t-il pour 3CX ?",
    answerText:
      "E2I propose un support technique local en Martinique, Guadeloupe et Guyane, du lundi au vendredi de 8h à 18h. Nous gérons à distance vos postes et votre instance 3CX. Nous sommes certifiés 3CX et assurons l'installation, la configuration et la maintenance de votre système.",
    answer: (
      <div className="space-y-3">
        <p>
          E2I propose un support technique <strong>local</strong> en Martinique, Guadeloupe et Guyane, du
          lundi au vendredi de 8h à 18h.
        </p>
        <p>
          Nous gérons à distance vos postes et votre instance 3CX. Nous sommes <strong>certifiés 3CX</strong> et
          assurons l'installation, la configuration et la maintenance de votre système.
        </p>
      </div>
    ),
  },
  {
    question: "Comment se passe la migration depuis mon ancien standard ?",
    answerText:
      "E2I accompagne la migration depuis votre ancien standard (PBX classique, autre IPBX) vers 3CX. Nous auditons votre installation actuelle, planifions la migration sans coupure, portons vos numéros et configurons les fonctionnalités équivalentes (groups, IVR, files d'attente). La transition est transparente pour vos collaborateurs.",
    answer: (
      <div className="space-y-3">
        <p>
          E2I accompagne la migration depuis votre ancien standard (PBX classique, autre IPBX) vers 3CX.
        </p>
        <p>Nous auditons votre installation actuelle, planifions la migration <strong>sans coupure</strong>,
          portons vos numéros et configurons les fonctionnalités équivalentes (groups, IVR, files d'attente).</p>
        <p>La transition est transparente pour vos collaborateurs.</p>
      </div>
    ),
  },
];

/** FAQ Téléphonie Entreprise — page /telephonie-entreprise (hub) */
export const FAQ_TELEPHONIE_ENTREPRISE: RichFaqItem[] = [
  {
    question: "Qu'est-ce que la téléphonie d'entreprise IP ?",
    answerText:
      "La téléphonie d'entreprise IP (VoIP) utilise votre connexion Internet pour passer et recevoir des appels, remplaçant les lignes téléphoniques traditionnelles. Elle offre plus de flexibilité, des coûts réduits et des fonctionnalités avancées (transfert, conférence, IVR, mobilité) accessibles depuis un PC, smartphone ou téléphone IP.",
    answer: (
      <div className="space-y-3">
        <p>
          La téléphonie d'entreprise IP (VoIP) utilise votre <strong>connexion Internet</strong> pour passer
          et recevoir des appels, remplaçant les lignes téléphoniques traditionnelles.
        </p>
        <p>
          Elle offre plus de flexibilité, des coûts réduits et des fonctionnalités avancées : transfert,
          conférence, IVR, mobilité — accessibles depuis un PC, smartphone ou téléphone IP.
        </p>
      </div>
    ),
  },
  {
    question: "Quels sont les avantages par rapport à un standard traditionnel ?",
    answerText:
      "La téléphonie IP supprime les contraintes matérielles (pas de carte T2/E1), réduit les coûts (appels via Internet), permet la mobilité (appels depuis n'importe où), et s'adapte à la croissance de l'entreprise (ajout de postes en quelques clics). Elle inclut aussi des fonctionnalités modernes : intégration CRM, vidéo, chat, présence.",
    answer: (
      <div className="space-y-3">
        <p>La téléphonie IP offre des avantages majeurs :</p>
        <ul className="list-disc list-inside space-y-1 text-ui-muted ml-4">
          <li><strong>Coûts réduits</strong> — appels via Internet, pas de lignes téléphoniques dédiées</li>
          <li><strong>Mobilité</strong> — passez vos appels depuis n'importe où</li>
          <li><strong>Évolutivité</strong> — ajout de postes en quelques clics</li>
          <li><strong>Fonctionnalités modernes</strong> — intégration CRM, vidéo, chat, présence</li>
          <li><strong>Pas de contraintes matérielles</strong> — pas de carte T2/E1 à installer</li>
        </ul>
      </div>
    ),
  },
  {
    question: "Quelles solutions E2I propose-t-elle pour la téléphonie d'entreprise ?",
    answerText:
      "E2I propose plusieurs solutions : 3CX (IPBX logiciel), PBX Yeastar (IPBX matériel), Trunk SIP (au compteur ou illimité pour relier votre IPBX existant), et 3CX SMB mutualisée pour les TPE. Nous adaptons la solution à vos besoins, votre budget et votre infrastructure existante.",
    answer: (
      <div className="space-y-3">
        <p>E2I propose plusieurs solutions adaptées à chaque besoin :</p>
        <ul className="list-disc list-inside space-y-1 text-ui-muted ml-4">
          <li><strong>3CX</strong> — IPBX logiciel, idéal pour PME</li>
          <li><strong>PBX Yeastar</strong> — IPBX matériel, robuste et autonome</li>
          <li><strong>Trunk SIP</strong> — au compteur ou illimité, pour relier votre IPBX existant</li>
          <li><strong>3CX SMB mutualisée</strong> — solution légère pour TPE</li>
        </ul>
        <p>Nous adaptons la solution à vos besoins, votre budget et votre infrastructure existante.</p>
      </div>
    ),
  },
  {
    question: "Comment choisir la bonne solution pour mon entreprise ?",
    answerText:
      "Le choix dépend de votre nombre de collaborateurs, votre volume d'appels, votre infrastructure existante et votre budget. Pour une TPE : 3CX SMB mutualisée. Pour une PME : 3CX ou Yeastar avec Trunk SIP. Pour une structure avec un IPBX existant : Trunk SIP seul. Contactez-nous pour un audit gratuit et un devis personnalisé.",
    answer: (
      <div className="space-y-3">
        <p>Le choix dépend de plusieurs critères :</p>
        <ul className="list-disc list-inside space-y-1 text-ui-muted ml-4">
          <li><strong>TPE</strong> : 3CX SMB mutualisée — solution légère et économique</li>
          <li><strong>PME</strong> : 3CX ou Yeastar avec Trunk SIP</li>
          <li><strong>IPBX existant</strong> : Trunk SIP seul pour vos appels sortants</li>
        </ul>
        <p>Contactez-nous pour un audit gratuit et un devis personnalisé.</p>
      </div>
    ),
  },
  {
    question: "E2I est-elle compatible avec mon opérateur actuel ?",
    answerText:
      `Oui. Nos solutions de téléphonie IP sont compatibles avec tous les opérateurs proposant un service SIP. Nous portons vos numéros actuels vers notre Trunk SIP via la portabilité. Vous gardez vos numéros fixes et mobiles sans interruption.`,
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Oui</strong>. Nos solutions de téléphonie IP sont compatibles avec tous les opérateurs
          proposant un service SIP.
        </p>
        <p>
          Nous portons vos numéros actuels vers notre Trunk SIP via la portabilité. Vous gardez vos numéros
          fixes et mobiles sans interruption.
        </p>
      </div>
    ),
  },
];

/** FAQ Trunk SIP Illimité — page /telephonie-entreprise/trunk-sip-illimite */
export const FAQ_TRUNK_ILLIMITE: RichFaqItem[] = [
  {
    question: "Qu'est-ce qu'un Trunk SIP illimité ?",
    answerText:
      "Un Trunk SIP illimité est une liaison VoIP qui vous permet de passer un nombre illimité d'appels vers les fixes de France métropolitaine et des DOM éligibles, pour un coût mensuel fixe. Les appels vers les mobiles sont facturés au compteur. Il se connecte à votre IPBX (3CX, Yeastar, Asterisk) et remplace vos abonnements téléphoniques traditionnels.",
    answer: (
      <div className="space-y-3">
        <p>
          Un <strong>Trunk SIP illimité</strong> est une liaison VoIP qui vous permet de passer un nombre
          <strong> illimité d'appels</strong> vers les <strong>fixes</strong> de France métropolitaine et des
          DOM éligibles, pour un coût mensuel fixe. Les appels vers les <strong>mobiles</strong> sont facturés
          au compteur.
        </p>
        <p>
          Il se connecte à votre IPBX (3CX, Yeastar, Asterisk) et remplace vos abonnements téléphoniques
          traditionnels.
        </p>
      </div>
    ),
  },
  {
    question: "Trunk SIP illimité ou au compteur : que choisir ?",
    answerText:
      "Le Trunk SIP illimité est intéressant si vous avez un volume d'appels important et régulier. Le Trunk SIP au compteur, où vous ne payez que les appels effectués, est souvent plus avantageux pour les PME ayant un volume variable. E2I vous aide à choisir en fonction de votre consommation réelle — demandez une étude personnalisée.",
    answer: (
      <div className="space-y-3">
        <p>
          Le <strong>Trunk SIP illimité</strong> est intéressant si vous avez un volume d'appels important et
          régulier.
        </p>
        <p>
          Le <strong>Trunk SIP au compteur</strong>, où vous ne payez que les appels effectués, est souvent
          plus avantageux pour les PME ayant un volume variable.
        </p>
        <p>E2I vous aide à choisir en fonction de votre consommation réelle — demandez une étude personnalisée.</p>
      </div>
    ),
  },
  {
    question: "Le Trunk SIP illimité est-il compatible avec mon PBX ?",
    answerText:
      "Oui, notre Trunk SIP est compatible avec 3CX, Yeastar, Asterisk, Grandstream, Avaya et la plupart des IPBX du marché supportant le protocole SIP standard. Si vous avez un doute sur la compatibilité, contactez-nous pour vérification.",
    answer: (
      <div className="space-y-3">
        <p>
          Oui, notre Trunk SIP est compatible avec <strong>3CX, Yeastar, Asterisk, Grandstream, Avaya</strong> et
          la plupart des IPBX du marché supportant le protocole SIP standard.
        </p>
        <p>Si vous avez un doute sur la compatibilité, contactez-nous pour vérification.</p>
      </div>
    ),
  },
  {
    question: "Quelle est la qualité d'appel avec le Trunk SIP illimité ?",
    answerText:
      "La qualité d'appel dépend de votre connexion Internet. Nous recommandons la fibre optique (FTTO ou FTTH) pour une qualité optimale. Le codec G.711 assure une qualité voix identique au RTC. Nous surveillons en permanence la qualité de nos Trunks SIP et garantissons un taux de disponibilité élevé.",
    answer: (
      <div className="space-y-3">
        <p>
          La qualité d'appel dépend de votre connexion Internet. Nous recommandons la <strong>fibre
          optique</strong> (FTTO ou FTTH) pour une qualité optimale.
        </p>
        <p>
          Le codec <strong>G.711</strong> assure une qualité voix identique au RTC. Nous surveillons en
          permanence la qualité de nos Trunks SIP et garantissons un taux de disponibilité élevé.
        </p>
      </div>
    ),
  },
  {
    question: "Combien de canaux simultanés sont inclus ?",
    answerText:
      "Le Trunk SIP illimité inclut un nombre de canaux simultanés défini selon votre forfait. Les appels illimités couvrent les fixes de France métropolitaine et des DOM éligibles. Les appels vers les mobiles et à l'international sont facturés au compteur. Contactez-nous pour définir le nombre de canaux adapté à votre activité.",
    answer: (
      <div className="space-y-3">
        <p>
          Le Trunk SIP illimité inclut un nombre de <strong>canaux simultanés</strong> défini selon votre
          forfait.
        </p>
        <p>
          Les appels illimités couvrent les <strong>fixes de France métropolitaine et des DOM éligibles</strong>.
          Les appels vers les <strong>mobiles</strong> et à l'international sont facturés au compteur.
        </p>
        <p>Contactez-nous pour définir le nombre de canaux adapté à votre activité.</p>
      </div>
    ),
  },
];

/** FAQ 3CX SMB Mutualisée — page /telephonie-entreprise/3cx-smb-mutualisee */
export const FAQ_SMB_MUTUALISEE: RichFaqItem[] = [
  {
    question: "Qu'est-ce que 3CX SMB mutualisée ?",
    answerText:
      "3CX SMB mutualisée est une solution de téléphonie hébergée pour 3 à 8 utilisateurs. Vous utilisez les applications 3CX sur smartphone, ordinateur ou navigateur, ainsi que les téléphones de bureau compatibles (téléphone IP ou DECT). E2I gère le serveur. Vous bénéficiez d'une licence mensuelle et de frais de mise en service réduits : 150 € HT de frais d’infrastructure mutualisée, une fois par entreprise, et 90 € HT par utilisateur. Ces frais font l’objet d’un paiement unique à la mise en service.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>3CX SMB mutualisée</strong> est une solution de téléphonie hébergée pour 3 à 8 utilisateurs.
        </p>
        <p>
          Vous utilisez les applications 3CX sur smartphone, ordinateur ou navigateur, ainsi que les téléphones de bureau compatibles (téléphone IP ou DECT). <strong>E2I gère le serveur.</strong>
        </p>
        <p>Vous bénéficiez d'une licence mensuelle et de frais de mise en service réduits : 150 € HT de frais d’infrastructure mutualisée, une fois par entreprise, et 90 € HT par utilisateur. Ces frais font l’objet d’un paiement unique à la mise en service.</p>
      </div>
    ),
  },
  {
    question: "Quelle différence entre 3CX SMB mutualisée et 3CX dédié ?",
    answerText:
      "Avec 3CX SMB mutualisée, l'infrastructure est partagée entre plusieurs clients : licence mensuelle ; frais de mise en service réduits : 150 € HT de frais d’infrastructure mutualisée, une fois par entreprise, et 90 € HT par utilisateur, avec un paiement unique à la mise en service ; applications sur smartphone, ordinateur et navigateur, et téléphones de bureau compatibles. Avec 3CX PRO dédié, vous avez votre propre instance : contrôle total, personnalisation avancée, capacité supérieure. La mutualisée convient aux équipes de 3 à 8 utilisateurs. Au-delà de 8 utilisateurs, E2I recommande 3CX PRO.",
    answer: (
      <div className="space-y-3">
        <p>
          Avec <strong>3CX SMB mutualisée</strong>, l'infrastructure est partagée entre plusieurs clients :
        </p>
        <ul className="list-disc list-inside space-y-1 text-ui-muted ml-4">
          <li>licence mensuelle ;</li>
          <li>frais de mise en service réduits : 150 € HT de frais d’infrastructure mutualisée, une fois par entreprise, et 90 € HT par utilisateur, avec un paiement unique à la mise en service ;</li>
          <li>applications sur smartphone, ordinateur et navigateur, et téléphones de bureau compatibles.</li>
        </ul>
        <p>
          Avec <strong>3CX PRO dédié</strong>, vous avez votre propre instance : contrôle total, personnalisation
          avancée, capacité supérieure.
        </p>
        <p>La mutualisée convient aux équipes de 3 à 8 utilisateurs. Au-delà de 8 utilisateurs, E2I recommande 3CX PRO.</p>
      </div>
    ),
  },
  {
    question: "À qui s'adresse la solution 3CX SMB mutualisée ?",
    answerText:
      "3CX SMB mutualisée s'adresse aux TPE et petites PME (3 à 8 utilisateurs) qui veulent une téléphonie professionnelle sans gérer de serveur. Elle convient aux commerçants, artisans, professions libérales et jeunes entreprises. Vous accédez à vos appels avec les applications 3CX sur smartphone, ordinateur ou navigateur, ou avec un téléphone IP de bureau ou DECT.",
    answer: (
      <div className="space-y-3">
        <p>
          3CX SMB mutualisée s'adresse aux <strong>TPE et petites PME</strong> (3 à 8 utilisateurs) qui veulent une
          téléphonie professionnelle sans gérer de serveur.
        </p>
        <p>
          Elle convient aux commerçants, artisans, professions libérales et jeunes entreprises. Vous accédez à vos appels
          avec les applications 3CX sur smartphone, ordinateur ou navigateur, ou avec un téléphone IP de bureau ou DECT.
        </p>
      </div>
    ),
  },
  {
    question: "Mes données sont-elles sécurisées en mutualisé ?",
    answerText:
      "Oui. Chaque client a son propre environnement isolé. Les données d'appels, configurations et journaux sont séparés entre les clients. L'accès à votre interface d'administration est protégé par mot de passe et chiffrement. E2I applique les mises à jour de sécurité 3CX régulièrement.",
    answer: (
      <div className="space-y-3">
        <p><strong>Oui</strong>. Chaque client a son propre <strong>environnement isolé</strong>.</p>
        <p>
          Les données d'appels, configurations et journaux sont séparés entre les clients. L'accès à votre
          interface d'administration est protégé par mot de passe et chiffrement.
        </p>
        <p>E2I applique les mises à jour de sécurité 3CX régulièrement.</p>
      </div>
    ),
  },
  {
    question: "Puis-je migrer de 3CX SMB mutualisée vers un 3CX dédié ?",
    answerText:
      "Oui, la migration de 3CX SMB mutualisée vers une instance dédiée est possible à tout moment. E2I gère la transition sans interruption : export de votre configuration, déploiement de l'instance dédiée, bascule des canaux SIP. C'est une évolution naturelle quand votre entreprise grandit.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Oui</strong>, la migration de 3CX SMB mutualisée vers une instance dédiée est possible à
          tout moment.
        </p>
        <p>
          E2I gère la transition sans interruption : export de votre configuration, déploiement de l'instance
          dédiée, bascule des canaux SIP.
        </p>
        <p>C'est une évolution naturelle quand votre entreprise grandit.</p>
      </div>
    ),
  },
];

/** FAQ 3CX SMB SOLO — page /telephonie-entreprise/3cx-smb-solo */
export const FAQ_SMB_SOLO: RichFaqItem[] = [
  {
    question: "Qu'est-ce que 3CX SMB SOLO ?",
    answerText:
      "3CX SMB SOLO est un standard téléphonique hébergé pour une seule personne : indépendant, auto-entrepreneur, profession libérale ou artisan sans salarié. Vous disposez d'un numéro géographique local, de deux appels simultanés et de l'application 3CX sur votre mobile, pour 39,99 € HT par mois avec 3 h d'appels entrants et 3 h d'appels sortants incluses. Aucun matériel n'est obligatoire.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>3CX SMB SOLO</strong> est un standard téléphonique hébergé pour une seule
          personne : indépendant, auto-entrepreneur, profession libérale ou artisan sans salarié.
        </p>
        <p>
          Vous disposez d&apos;un numéro géographique local, de deux appels simultanés et de
          l&apos;application 3CX sur votre mobile, pour <strong>39,99 € HT par mois</strong> avec
          3 h d&apos;appels entrants et 3 h d&apos;appels sortants incluses. Aucun matériel
          n&apos;est obligatoire.
        </p>
      </div>
    ),
  },
  {
    question: "À quoi correspondent 3 h d'appels entrants et 3 h d'appels sortants ?",
    answerText:
      "3 h représentent 180 minutes, soit environ 60 appels de 3 minutes par mois, ou encore 3 appels entrants et 3 appels sortants par jour ouvré. La formule Advanced porte ce volume à 5 h + 5 h pour 49,99 € HT par mois. Les dépassements ne coupent pas la ligne : ils sont facturés à la seconde, au tarif en vigueur communiqué dans votre devis.",
    answer: (
      <div className="space-y-3">
        <p>
          3 h représentent 180 minutes, soit environ <strong>60 appels de 3 minutes</strong> par
          mois, ou encore 3 appels entrants et 3 appels sortants par jour ouvré.
        </p>
        <p>
          La formule <strong>Advanced</strong> porte ce volume à 5 h + 5 h pour 49,99 € HT par
          mois. Les dépassements ne coupent pas la ligne : ils sont facturés à la seconde, au
          tarif en vigueur communiqué dans votre devis.
        </p>
      </div>
    ),
  },
  {
    question: "Faut-il acheter un téléphone pour utiliser 3CX SMB SOLO ?",
    answerText:
      "Non. L'application 3CX sur votre smartphone suffit, en wifi ou en 4G/5G : elle reçoit les appels, gère le chat, la messagerie vocale et les transferts. Le client web permet aussi de téléphoner depuis un navigateur, sur PC ou Mac. Un téléphone IP de bureau (Fanvil, Yealink, Snom) peut être ajouté si vous préférez le combiné, mais il reste optionnel.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Non.</strong> L&apos;application 3CX sur votre smartphone suffit, en wifi ou en
          4G/5G : elle reçoit les appels, gère le chat, la messagerie vocale et les transferts.
        </p>
        <p>
          Le client web permet aussi de téléphoner depuis un navigateur, sur PC ou Mac. Un
          téléphone IP de bureau (Fanvil, Yealink, Snom) peut être ajouté si vous préférez le
          combiné, mais il reste optionnel.
        </p>
      </div>
    ),
  },
  {
    question: "Puis-je garder mon numéro actuel avec 3CX SMB SOLO ?",
    answerText:
      "Oui. Nous portons votre numéro fixe existant vers 3CX SMB SOLO, sans interruption de service. Vous gardez le même numéro. La portabilité est facturée 60 € HT pour un numéro. Si vous préférez un nouveau numéro géographique local, la création coûte 50 € HT.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Oui.</strong> Nous portons votre numéro fixe existant vers 3CX SMB SOLO, sans
                    interruption de service. Vous gardez le même numéro.
        </p>
        <p>
          La portabilité est facturée <strong>60 € HT</strong> pour un numéro. Si vous préférez un
          nouveau numéro géographique local, la création coûte <strong>50 € HT</strong>.
        </p>
      </div>
    ),
  },
  {
    question: "Que se passe-t-il si je dépasse mes heures d'appels ?",
    answerText:
      "Aucune coupure : la ligne reste active. Vous payez uniquement ce que vous dépassez, facturé à la seconde, au tarif en vigueur. Vous connaissez donc votre coût fixe à l'avance et ne découvrez pas de mauvaise surprise en fin de mois.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Aucune coupure</strong> : la ligne reste active. Vous payez uniquement ce que
          vous dépassez, facturé à la seconde, au tarif en vigueur.
        </p>
        <p>
          Vous connaissez donc votre coût fixe à l&apos;avance et ne découvrez pas de mauvaise
          surprise en fin de mois.
        </p>
      </div>
    ),
  },
  {
    question: "Pourquoi un engagement de 12 mois sur 3CX SMB SOLO ?",
    answerText:
      "L'engagement initial est de 12 mois, le temps d'amortir la mise en service et la portabilité du numéro. À son terme, vous repartez avec votre numéro : il vous appartient, et nous le portons vers l'opérateur de votre choix. Les conditions de poursuite et de résiliation à l'échéance figurent dans votre devis et dans les conditions générales de vente. Aucun matériel n'est à racheter.",
    answer: (
      <div className="space-y-3">
        <p>
          L&apos;engagement initial est de <strong>12 mois</strong>, le temps d&apos;amortir la
          mise en service et la portabilité du numéro.
        </p>
        <p>
          À son terme, vous repartez avec votre numéro : il vous appartient, et nous le portons
          vers l&apos;opérateur de votre choix. Les conditions de poursuite et de résiliation à
          l&apos;échéance figurent dans votre devis et dans les conditions générales de vente.
          Aucun matériel n&apos;est à racheter.
        </p>
      </div>
    ),
  },
];

/** FAQ PBX Yeastar — page /telephonie-entreprise/pbx-yeastar */
export const FAQ_PBX_YEASTAR: RichFaqItem[] = [
  {
    question: "Qu'est-ce qu'un PBX Yeastar ?",
    answerText:
      "Un PBX Yeastar est un standard téléphonique IP matériel (IPBX) fabriqué par Yeastar, leader des solutions de communications unifiées. Il s'installe dans vos locaux et gère tous vos appels. Contrairement à un IPBX logiciel, le Yeastar est un appareil autonome avec son propre système d'exploitation. E2I est partenaire Yeastar et assure vente, installation et support.",
    answer: (
      <div className="space-y-3">
        <p>
          Un <strong>PBX Yeastar</strong> est un standard téléphonique IP matériel (IPBX) fabriqué par Yeastar,
          leader des solutions de communications unifiées.
        </p>
        <p>
          Il s'installe dans vos locaux et gère tous vos appels. Contrairement à un IPBX logiciel, le Yeastar
          est un appareil <strong>autonome</strong> avec son propre système d'exploitation.
        </p>
        <p>E2I est partenaire Yeastar et assure vente, installation et support.</p>
      </div>
    ),
  },
  {
    question: "Pourquoi choisir Yeastar plutôt que 3CX ?",
    answerText:
      "Yeastar est un IPBX matériel — il fonctionne de manière autonome, sans dépendre d'un serveur Windows/Linux. Il est idéal si vous voulez une solution robuste, peu gourmande en ressources, qui tourne 24/7 sans intervention. 3CX est un logiciel plus flexible et évolutif. Le choix dépend de vos préférences : matériel autonome (Yeastar) vs logiciel flexible (3CX).",
    answer: (
      <div className="space-y-3">
        <p>
          Yeastar est un <strong>IPBX matériel</strong> — il fonctionne de manière autonome, sans dépendre
          d'un serveur Windows/Linux.
        </p>
        <p>Il est idéal si vous voulez une solution :</p>
        <ul className="list-disc list-inside space-y-1 text-ui-muted ml-4">
          <li><strong>Robuste</strong> et peu gourmande en ressources</li>
          <li>Qui tourne <strong>24/7</strong> sans intervention</li>
          <li><strong>Autonome</strong> sans dépendance serveur</li>
        </ul>
        <p>
          3CX est un logiciel plus flexible et évolutif. Le choix dépend de vos préférences : matériel autonome
          (Yeastar) vs logiciel flexible (3CX).
        </p>
      </div>
    ),
  },
  {
    question: "Quels modèles Yeastar sont disponibles chez E2I ?",
    answerText:
      "E2I déploie la gamme Yeastar P-Series en deux éditions : la P-Series Cloud Edition, hébergée et opérée par E2I, et les P-Series Appliances, installées dans vos locaux pour garder la maîtrise de votre infrastructure. Chaque édition supporte un nombre différent de canaux SIP et d'extensions. Contactez-nous pour déterminer l'édition adaptée à vos besoins.",
    answer: (
      <div className="space-y-3">
        <p>E2I déploie la gamme <strong>Yeastar P-Series</strong> en deux éditions :</p>
        <ul className="list-disc list-inside space-y-1 text-ui-muted ml-4">
          <li><strong>P-Series Cloud Edition</strong> — hébergée et opérée par E2I</li>
          <li><strong>P-Series Appliances</strong> — installées dans vos locaux (on-premise)</li>
        </ul>
        <p>
          Chaque édition supporte un nombre différent de canaux SIP et d'extensions. Contactez-nous pour
          déterminer l'édition adaptée à vos besoins.
        </p>
      </div>
    ),
  },
  {
    question: "Le PBX Yeastar est-il compatible avec les opérateurs SIP ?",
    answerText:
      "Oui, le PBX Yeastar est compatible avec tous les opérateurs proposant un service SIP standard. E2I fournit son propre Trunk SIP (au compteur ou illimité) mais vous pouvez aussi utiliser un opérateur tiers. La configuration des trunks SIP se fait via l'interface web du Yeastar.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Oui</strong>, le PBX Yeastar est compatible avec tous les opérateurs proposant un service
          SIP standard.
        </p>
        <p>
          E2I fournit son propre <strong>Trunk SIP</strong> (au compteur ou illimité) mais vous pouvez aussi
          utiliser un opérateur tiers.
        </p>
        <p>La configuration des trunks SIP se fait via l'interface web du Yeastar.</p>
      </div>
    ),
  },
  {
    question: "Quel support E2I propose-t-elle pour les PBX Yeastar ?",
    answerText:
      "E2I est partenaire Yeastar et propose un support complet : installation, configuration, maintenance et mise à jour. Support local en Martinique, Guadeloupe et Guyane du lundi au vendredi de 8h à 18h. Nous gérons à distance votre PBX et assurons les évolutions de firmware.",
    answer: (
      <div className="space-y-3">
        <p>
          E2I est <strong>partenaire Yeastar</strong> et propose un support complet : installation,
          configuration, maintenance et mise à jour.
        </p>
        <p>
          Support <strong>local</strong> en Martinique, Guadeloupe et Guyane, du lundi au vendredi de 8h à 18h.
        </p>
        <p>Nous gérons à distance votre PBX et assurons les évolutions de firmware.</p>
      </div>
    ),
  },
];

/**
 * FAQ de /3cx-free. Prix et limites repris de lib/offres/3cx-free.ts
 * (offre validée le 2026-11-02) : garder les deux synchronisés.
 */
export const FAQ_3CX_FREE: RichFaqItem[] = [
  {
    question: "3CX gratuit : que payez-vous vraiment ?",
    answerText:
      "La licence 3CX Free est gratuite. E2I VoIP facture l'hébergement géré, le trunk SIP et votre numéro, à partir de 76 € HT par mois pour toute l'entreprise, jusqu'à 10 utilisateurs. La mise en service coûte 199 € HT. L'engagement est de 12 mois.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>La licence 3CX Free est gratuite.</strong> E2I VoIP facture l&apos;hébergement géré, le trunk SIP et votre numéro, à partir de <strong>76 € HT par mois</strong> pour toute l&apos;entreprise, jusqu&apos;à 10 utilisateurs.
        </p>
        <p>
          La mise en service coûte 199 € HT. L&apos;engagement est de 12 mois.
        </p>
      </div>
    ),
  },
  {
    question: "Peut-on utiliser des téléphones de bureau avec 3CX Free ?",
    answerText:
      "Non. La licence gratuite n'accepte ni postes IP de bureau ni téléphones sans fil DECT. Vous utilisez uniquement l'application mobile 3CX et le client web (navigateur). Pour utiliser des téléphones de bureau, E2I recommande 3CX SMB (jusqu'à 8 utilisateurs) ou 3CX PRO.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Non.</strong> La licence gratuite n&apos;accepte ni postes IP de bureau ni téléphones sans fil DECT. Vous utilisez uniquement l&apos;application mobile 3CX et le client web (navigateur).
        </p>
        <p>
          Pour utiliser des téléphones de bureau, E2I recommande 3CX SMB (jusqu'à 8 utilisateurs) ou 3CX PRO.
        </p>
      </div>
    ),
  },
  {
    question: "3CX Free permet-il de mettre les appelants en file d'attente ?",
    answerText:
      "Non. Les groupes d'appels de 3CX Free font sonner plusieurs collaborateurs. Ils ne placent pas l'appelant dans une file d'attente jusqu'à ce que quelqu'un soit disponible. Les files d'attente, l'enregistrement des appels et la connexion à votre outil de suivi client (CRM) nécessitent 3CX PRO.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Non.</strong> Les groupes d&apos;appels de 3CX Free font sonner plusieurs collaborateurs. Ils ne placent pas l&apos;appelant dans une file d&apos;attente jusqu&apos;à ce que quelqu&apos;un soit disponible.
        </p>
        <p>
          Les files d&apos;attente, l&apos;enregistrement des appels et la connexion à votre outil de suivi client (CRM) nécessitent 3CX PRO.
        </p>
      </div>
    ),
  },
  {
    question: "Que faire si vous dépassez 4 appels simultanés ?",
    answerText:
      "La licence gratuite est limitée à 4 appels simultanés, c'est-à-dire en même temps. Cette limite ne peut pas être étendue. Au-delà, il faut une licence payante, à partir de 8 appels simultanés : 3CX SMB, ou 3CX PRO si vous avez besoin de files d'attente.",
    answer: (
      <div className="space-y-3">
        <p>
          La licence gratuite est <strong>limitée à 4 appels simultanés</strong>, c&apos;est-à-dire en même temps. Cette limite ne peut pas être étendue.
        </p>
        <p>
          Au-delà, il faut une licence payante, à partir de 8 appels simultanés : 3CX SMB, ou 3CX PRO si vous avez besoin de files d&apos;attente.
        </p>
      </div>
    ),
  },
  {
    question: "Pouvez-vous installer et gérer 3CX Free vous-même ?",
    answerText:
      "Oui. Vous installez 3CX Free sur votre serveur ou votre cloud et vous l'administrez. E2I VoIP fournit le trunk SIP au compteur et vos numéros. Notre support couvre le trunk, pas l'administration de votre 3CX.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Oui.</strong> Vous installez 3CX Free sur votre serveur ou votre cloud et vous l&apos;administrez.
        </p>
        <p>
          E2I VoIP fournit le trunk SIP au compteur et vos numéros. Notre support couvre le trunk, pas l&apos;administration de votre 3CX.
        </p>
      </div>
    ),
  },
  {
    question: "Que comprend l'illimité et quelles sont ses limites ?",
    answerText:
      "Les appels vers les fixes et les mobiles de France métropolitaine et des DOM, hors Mayotte, sont inclus. Des plafonds mensuels d'usage s'appliquent. Au-delà des plafonds, les minutes sont facturées selon la grille au compteur, comme les appels vers Mayotte, l'international et les numéros spéciaux. Les centres d'appels sont exclus.",
    answer: (
      <div className="space-y-3">
        <p>
          Les appels vers les <strong>fixes et les mobiles</strong> de France métropolitaine et des DOM, hors Mayotte, sont inclus. Des plafonds mensuels d&apos;usage s&apos;appliquent.
        </p>
        <p>
          Au-delà des plafonds, les minutes sont facturées selon la grille au compteur, comme les appels vers Mayotte, l&apos;international et les numéros spéciaux. Les centres d&apos;appels sont exclus.
        </p>
      </div>
    ),
  },
];

/** Extrait les paires Q/R en texte brut pour le JSON-LD FAQPage. */
export function toFaqSchemaItems(items: RichFaqItem[]): FaqItem[] {
  return items.map(({ question, answerText }) => ({
    question,
    answer: answerText,
  }));
}

/**
 * FAQ du hub /standard-telephonique — vocabulaire de l'acheteur.
 *
 * Format imposé par la citabilité (Aperçu IA, Perplexity, ChatGPT) : question
 * littérale posée par un dirigeant, réponse directe d'environ 40 mots dans le
 * premier paragraphe. Une réponse qui commence par du contexte avant de
 * répondre ne se fait pas extraire.
 */
export const FAQ_STANDARD_TELEPHONIQUE: RichFaqItem[] = [
  {
    question: "Qu'est-ce qu'un standard téléphonique, en clair ?",
    answerText:
      "C'est le système qui reçoit les appels de votre entreprise, les oriente vers la bonne personne et permet de transférer, mettre en attente ou laisser un message. Un standard sert aussi à présenter un numéro unique et un accueil professionnel au lieu de plusieurs lignes séparées.",
    answer: (
      <div className="space-y-3">
        <p>
          C'est le système qui <strong>reçoit les appels de votre entreprise</strong>,
          les oriente vers la bonne personne et permet de transférer, mettre en attente
          ou laisser un message.
        </p>
        <p>
          Un standard sert aussi à présenter un <strong>numéro unique</strong> et un
          accueil professionnel, au lieu de plusieurs lignes séparées.
        </p>
      </div>
    ),
  },
  {
    question: "Quelle différence entre standard téléphonique, PABX et IPBX ?",
    answerText:
      "« Standard téléphonique » désigne ce que voit l'utilisateur : l'accueil et l'orientation des appels. PABX et IPBX désignent l'équipement qui se cache derrière. Un PABX fonctionne sur lignes cuivre classiques, un IPBX passe par internet. Peu importe le nom : l'usage visé est le même.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>« Standard téléphonique »</strong> désigne ce que voit l'utilisateur :
          l&apos;accueil et l&apos;orientation des appels.
        </p>
        <p>
          <strong>PABX</strong> et <strong>IPBX</strong> désignent l&apos;équipement qui
          se cache derrière. Un PABX fonctionne sur lignes cuivre classiques, un IPBX
          passe par internet.
        </p>
        <p>Peu importe le nom : l&apos;usage visé est le même.</p>
      </div>
    ),
  },
  {
    question: "Faut-il changer de standard à cause de la fin du réseau cuivre ?",
    answerText:
      "Oui, si votre installation dépend de lignes cuivre. Après la fermeture commerciale, plus aucun nouvel abonnement cuivre n'est possible ; la coupure physique suit par lots. Un standard analogique raccordé au cuivre cesse alors de fonctionner. La date dépend de votre commune, pas du département.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Oui</strong>, si votre installation dépend de lignes cuivre. Après la
          fermeture commerciale, plus aucun nouvel abonnement cuivre n&apos;est possible ;
          la coupure physique suit par lots.
        </p>
        <p>
          Un standard analogique raccordé au cuivre <strong>cesse alors de fonctionner</strong>.
          La date dépend de votre commune, pas du département.
        </p>
      </div>
    ),
  },
  {
    question: "Peut-on garder son numéro actuel en changeant de standard ?",
    answerText:
      `Oui. La portabilité de vos numéros existants est prise en charge, y compris pour les numéros géographiques 0590, 0596, 0594 et 0262. Vos clients continuent de vous joindre sur le même numéro après la bascule : aucun changement à communiquer. La portabilité est facturée : ${PORTABILITE_TARIF_TEXTE}. Ces frais sont uniques.`,
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Oui.</strong> La portabilité de vos numéros existants est prise en charge,
          y compris pour les numéros géographiques{" "}
          <strong>0590, 0596, 0594 et 0262</strong>.
        </p>
        <p>
          Vos clients continuent de vous joindre sur le même numéro après la bascule :
          aucun changement à communiquer.{" "}
          La portabilité est facturée : {PORTABILITE_TARIF_TEXTE}. Ces frais sont uniques.
        </p>
      </div>
    ),
  },
  {
    question: "Combien coûte un standard téléphonique d'entreprise ?",
    answerText:
      "Le coût dépend du nombre de postes et du mode d'hébergement. Une solution hébergée partagée se facture par utilisateur et par mois, sans matériel sur site ; une instance dédiée se facture au forfait. Le trunk SIP, lui, se facture au canal d'appel simultané, jamais par utilisateur.",
    answer: (
      <div className="space-y-3">
        <p>
          Le coût dépend du <strong>nombre de postes</strong> et du mode d&apos;hébergement.
        </p>
        <p>
          Une solution hébergée partagée se facture <strong>par utilisateur et par mois</strong>,
          sans matériel sur site ; une instance dédiée se facture au forfait.
        </p>
        <p>
          Le <strong>trunk SIP</strong>, lui, se facture au <strong>canal d&apos;appel
          simultané</strong>, jamais par utilisateur.
        </p>
      </div>
    ),
  },
  {
    question: "Combien de temps prend le remplacement d'un standard ?",
    answerText:
      `Comptez quelques jours entre la validation de la configuration et la bascule pour une installation simple, davantage si le câblage ou les postes physiques sont à revoir. La continuité est assurée : les numéros sont portés et l'ancien standard reste actif jusqu'au basculement.`,
    answer: (
      <div className="space-y-3">
        <p>
          Comptez <strong>quelques jours</strong> entre la validation de la configuration
          et la bascule pour une installation simple, davantage si le câblage ou les postes
          physiques sont à revoir.
        </p>
        <p>
          La <strong>continuité est assurée</strong> : les numéros sont portés et l&apos;ancien
          standard reste actif jusqu&apos;au basculement.
        </p>
      </div>
    ),
  },
  {
    question: "Faut-il un téléphone fixe sur chaque bureau ?",
    answerText:
      "Non. Un standard hébergé permet de recevoir et d'émettre depuis un poste IP, un ordinateur ou un mobile, avec le même numéro d'entreprise. Les postes physiques restent utiles à l'accueil et aux fonctions qui exigent un combiné dédié.",
    answer: (
      <div className="space-y-3">
        <p>
          <strong>Non.</strong> Un standard hébergé permet de recevoir et d&apos;émettre
          depuis un poste IP, un ordinateur ou un mobile, avec le même numéro d&apos;entreprise.
        </p>
        <p>
          Les postes physiques restent utiles à <strong>l&apos;accueil</strong> et aux
          fonctions qui exigent un combiné dédié.
        </p>
      </div>
    ),
  },
];

/**
 * FAQ des pages territoriales /standard-telephonique/<territoire>.
 *
 * Générée à partir du registre : la date, le lot et le numéro proviennent de la
 * source unique, donc aucune page ne peut afficher une date cuivre périmée.
 * Le paramètre `territory` est construit par `buildTerritoryFaq()`.
 */
interface TerritoryFaqInput {
  label: string;
  preposition: "en" | "à";
  indicatif: string;
  phone: { number: string };
  copper: {
    alreadyClosed: { commune: string; technicalDate: string }[];
    scheduled: { commune: string; technicalDate: string }[];
    lot: string;
  };
  zones: string[];
}

/**
 * Phrase du calendrier cuivre d'un territoire, commune par commune.
 *
 * Énumère d'abord les communes DÉJÀ coupées — un fait accompli ne se conteste
 * pas et ne périme jamais — puis les échéances planifiées. Un territoire sans
 * aucune commune datée le dit, au lieu d'hériter de la date d'un voisin.
 */
function copperAnswerText(territory: TerritoryFaqInput): string {
  const fait = territory.copper.alreadyClosed.map(
    (c) => `${c.commune} est coupée depuis ${c.technicalDate}`,
  );
  const prevu = territory.copper.scheduled.map(
    (c) => `${c.commune} bascule au ${c.technicalDate}`,
  );
  const phrases = [...fait, ...prevu];

  if (phrases.length === 0) {
    return `${territory.preposition === "à" ? "À" : "En"} ${territory.label} (${territory.copper.lot}), aucune commune n'a encore de date de fermeture publiée.`;
  }

  return `${territory.preposition === "à" ? "À" : "En"} ${territory.label}, le réseau cuivre ferme commune par commune (${territory.copper.lot}) : ${phrases.join(", ")}.`;
}

export function buildTerritoryFaq(territory: TerritoryFaqInput): RichFaqItem[] {
  const zonesSample = territory.zones.slice(0, 4).join(", ");
  return [
    {
      question: `Quel opérateur de standard téléphonique pour une entreprise ${territory.preposition} ${territory.label} ?`,
      answerText: `E2I VoIP installe et maintient des standards téléphoniques hébergés ${territory.preposition} ${territory.label}. Nos clients sont joints sur une ligne locale en ${territory.indicatif} au ${territory.phone.number}. Nous intervenons notamment à ${zonesSample}, avec portabilité des numéros ${territory.indicatif} existants.`,
      answer: (
        <div className="space-y-3">
          <p>
            <strong>E2I VoIP</strong> installe et maintient des standards téléphoniques
            hébergés {territory.preposition} <strong>{territory.label}</strong>.
          </p>
          <p>
            Nos clients sont joints sur une ligne locale en {territory.indicatif} au{" "}
            <strong>{territory.phone.number}</strong>. Nous intervenons notamment à{" "}
            {zonesSample}, avec portabilité des numéros {territory.indicatif} existants.
          </p>
        </div>
      ),
    },
    {
      question: `Quand le réseau cuivre ferme-t-il ${territory.preposition} ${territory.label} ?`,
      // Le calendrier est COMMUNAL, jamais départemental : annoncer une date
      // unique pour un territoire entier est factuellement faux, et c'est aussi
      // se priver du meilleur argument — une commune déjà coupée est une preuve
      // qui ne se conteste pas.
      answerText: `${copperAnswerText(territory)} Les communes non citées n'ont pas encore de date publiée : nous la vérifions pour votre adresse avant tout engagement.`,
      answer: (
        <div className="space-y-3">
          <p>{copperAnswerText(territory)}</p>
          <p>
            Après la coupure, les installations raccordées au cuivre cessent de
            fonctionner. Les communes non citées n&apos;ont pas encore de date
            publiée : nous la vérifions pour votre adresse avant tout engagement.
          </p>
        </div>
      ),
    },
    {
      question: `Peut-on garder ses numéros ${territory.indicatif} en changeant de standard ?`,
      answerText: `Oui. La portabilité des numéros ${territory.indicatif} est prise en charge. Vos correspondants continuent de vous joindre sur le même numéro après la migration vers un standard hébergé, sans interruption de service ni changement de coordonnées à communiquer. La portabilité est facturée : ${PORTABILITE_TARIF_TEXTE}. Ces frais sont uniques.`,
      answer: (
        <div className="space-y-3">
          <p>
            <strong>Oui.</strong> La portabilité des numéros {territory.indicatif} est
            prise en charge.
          </p>
          <p>
            Vos correspondants continuent de vous joindre sur le même numéro après la
            migration vers un standard hébergé, sans interruption de service ni changement
            de coordonnées à communiquer.{" "}
            La portabilité est facturée : {PORTABILITE_TARIF_TEXTE}. Ces frais sont uniques.
          </p>
        </div>
      ),
    },
    {
      question: `Intervenez-vous sur site ${territory.preposition} ${territory.label} ?`,
      // La réponse doit parler du territoire de la page. Une version antérieure
      // répondait « nous sommes établis en Guyane » quel que soit le territoire,
      // ce qui, sur une future page Martinique, répondait à côté de la question.
      answerText: `Oui. Nous intervenons ${territory.preposition} ${territory.label}, notamment à ${zonesSample}, avec une ligne locale en ${territory.indicatif}. Selon la nature du chantier, l'installation se fait à distance ou sur site. Les besoins qui exigent un déplacement sont qualifiés lors de l'audit préalable.`,
      answer: (
        <div className="space-y-3">
          <p>
            Oui. Nous intervenons <strong>{territory.preposition} {territory.label}</strong>,
            notamment à {zonesSample}, avec une ligne locale en{" "}
            {territory.indicatif}.
          </p>
          <p>
            Selon la nature du chantier, l&apos;installation se fait <strong>à distance
            ou sur site</strong>. Les besoins qui exigent un déplacement sont qualifiés
            lors de l&apos;audit préalable.
          </p>
        </div>
      ),
    },
  ];
}
