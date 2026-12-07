const LAST_UPDATED = 'lundi 7 décembre 2026';

function renderParagraph(paragraph) {
  if (paragraph === 'contact@skedioo.fr') {
    return <a href="mailto:contact@skedioo.fr">contact@skedioo.fr</a>;
  }
  if (paragraph === 'Email : contact@skedioo.fr') {
    return (
      <>
        Email : <a href="mailto:contact@skedioo.fr">contact@skedioo.fr</a>
      </>
    );
  }
  if (paragraph === 'Site web : https://www.skedioo.fr') {
    return (
      <>
        Site web : <a href="https://www.skedioo.fr">https://www.skedioo.fr</a>
      </>
    );
  }
  if (paragraph.includes('{confidentialite}')) {
    const [before, after] = paragraph.split('{confidentialite}');
    return (
      <>
        {before}
        <a href="/confidentialite">politique de confidentialité</a>
        {after}
      </>
    );
  }
  return paragraph;
}

const cguSections = [
  {
    title: '1. Objet',
    content: [
      'Les présentes conditions générales d\'utilisation (ci-après « CGU ») définissent les règles d\'accès et d\'utilisation de l\'application Skedioo, disponible sur mobile (Android et iOS) et sur le web.',
      'Skedioo est une application professionnelle dédiée au suivi et à la gestion des projets de construction. Elle permet notamment :',
    ],
    items: [
      'De consulter le planning et l\'arborescence des tâches d\'un projet (bâtiments, niveaux, zones, lots)',
      'De visualiser les plans du projet et d\'y ajouter des annotations',
      'De saisir et de mettre à jour l\'avancement des tâches',
      'De suivre la progression du projet par zone et par lot',
      'D\'exporter des états d\'avancement',
    ],
    footer: [
      'Toute utilisation de l\'application implique l\'acceptation pleine et entière des présentes CGU.',
    ],
  },
  {
    title: '2. Éditeur',
    content: [
      'L\'application est éditée par :',
      'Skedioo',
      '36 rue Erlanger',
      '75016 Paris - France',
      'Email : contact@skedioo.fr',
      'Site web : https://www.skedioo.fr',
    ],
  },
  {
    title: '3. Accès au service',
    content: [
      'Skedioo est destinée à un usage exclusivement professionnel. L\'application n\'est pas conçue pour être utilisée par des personnes âgées de moins de 18 ans.',
      'L\'accès au service est réservé aux utilisateurs disposant d\'un compte. Les comptes sont créés par Skedioo ou par un administrateur du projet concerné : il n\'existe pas d\'inscription libre.',
      'Chaque utilisateur est rattaché à un ou plusieurs projets, avec un rôle qui détermine les informations qu\'il peut consulter et les actions qu\'il peut effectuer.',
      'L\'utilisation du service peut être soumise à un contrat ou à des conditions commerciales conclus entre Skedioo et l\'entreprise de l\'utilisateur. En cas de contradiction, ce contrat prévaut sur les présentes CGU.',
    ],
  },
  {
    title: '4. Compte et identifiants',
    content: [
      'L\'utilisateur se connecte à l\'aide de son adresse email et d\'un mot de passe. Il s\'engage à :',
    ],
    items: [
      'Garder ses identifiants strictement personnels et confidentiels',
      'Ne pas partager son compte avec un tiers',
      'Informer sans délai Skedioo de toute utilisation non autorisée de son compte',
    ],
    footer: [
      'Toute action réalisée depuis un compte est réputée effectuée par son titulaire. En cas d\'oubli, le mot de passe peut être réinitialisé depuis l\'application.',
    ],
  },
  {
    title: '5. Utilisation du service',
    content: ['L\'utilisateur s\'engage à utiliser Skedioo de manière loyale et conforme à sa destination. Il s\'interdit notamment :'],
    items: [
      'De saisir des informations volontairement fausses ou trompeuses, notamment sur l\'avancement des travaux',
      'D\'accéder ou de tenter d\'accéder à des projets ou à des données pour lesquels il ne dispose pas de droits',
      'De perturber, surcharger ou tenter de contourner les mesures de sécurité du service',
      'De copier, extraire ou réutiliser l\'application ou ses contenus en dehors du cadre prévu',
      'D\'utiliser le service à des fins illicites',
    ],
  },
  {
    title: '6. Données et contenus des projets',
    content: [
      'Les informations saisies dans l\'application (avancements, annotations, commentaires) et les données des projets (plannings, plans) restent la propriété de leurs titulaires respectifs.',
      'L\'utilisateur est responsable de l\'exactitude des informations qu\'il saisit. Les mises à jour sont horodatées et associées à son compte.',
      'Lorsque la connexion réseau n\'est pas disponible, certaines saisies peuvent être conservées temporairement sur l\'appareil, puis synchronisées automatiquement dès le retour de la connexion. L\'utilisateur doit s\'assurer que cette synchronisation a bien eu lieu.',
    ],
  },
  {
    title: '7. Données personnelles',
    content: [
      'Le traitement des données personnelles des utilisateurs est décrit dans la {confidentialite} de Skedioo.',
    ],
  },
  {
    title: '8. Propriété intellectuelle',
    content: [
      'L\'application Skedioo, sa structure, ses interfaces, son code, ses logos et l\'ensemble de ses éléments graphiques sont la propriété exclusive de Skedioo et sont protégés par le droit de la propriété intellectuelle.',
      'Skedioo concède à l\'utilisateur un droit d\'utilisation personnel, non exclusif et non transférable de l\'application, pour la durée de son accès au service et dans le seul cadre de son activité professionnelle.',
    ],
  },
  {
    title: '9. Disponibilité et évolution du service',
    content: [
      'Skedioo s\'efforce d\'assurer un accès au service 24h/24 et 7j/7, sans pouvoir le garantir. L\'accès peut être interrompu, notamment pour des opérations de maintenance, de mise à jour ou en cas de panne.',
      'Skedioo peut faire évoluer l\'application, ajouter, modifier ou retirer des fonctionnalités. Certaines mises à jour peuvent être nécessaires pour continuer à utiliser l\'application.',
    ],
  },
  {
    title: '10. Responsabilité',
    content: [
      'Skedioo est un outil d\'aide au suivi de chantier. Les informations affichées dépendent des données fournies et saisies par les utilisateurs et ne se substituent pas aux documents contractuels, techniques ou réglementaires du projet.',
      'Dans les limites prévues par la loi, Skedioo ne saurait être tenue responsable :',
    ],
    items: [
      'Des décisions prises sur la base des informations saisies dans l\'application',
      'Des erreurs ou omissions dans les données fournies ou saisies par les utilisateurs',
      'Des interruptions temporaires du service ou des pertes de saisies non synchronisées',
      'D\'une utilisation du service non conforme aux présentes CGU',
    ],
  },
  {
    title: '11. Suspension et suppression du compte',
    content: [
      'Skedioo ou l\'administrateur du projet peut suspendre ou retirer l\'accès d\'un utilisateur à un projet, notamment en cas de non-respect des présentes CGU ou à la fin de sa mission sur le projet.',
      'L\'utilisateur peut demander à tout moment la suppression de son compte et des données associées en écrivant à :',
      'contact@skedioo.fr',
    ],
  },
  {
    title: '12. Modification des CGU',
    content: [
      'Skedioo peut modifier les présentes CGU à tout moment, notamment pour tenir compte des évolutions légales, techniques ou fonctionnelles du service.',
      'En cas de modification importante, les utilisateurs seront informés dans l\'application ou par email. La date de dernière mise à jour est indiquée en haut du document.',
    ],
  },
  {
    title: '13. Droit applicable',
    content: [
      'Les présentes CGU sont soumises au droit français.',
      'En cas de litige, les parties rechercheront en priorité une solution amiable. À défaut, le litige sera porté devant les tribunaux compétents de Paris.',
    ],
  },
  {
    title: '14. Contact',
    content: [
      'Pour toute question relative aux présentes CGU ou à l\'utilisation de l\'application :',
      'contact@skedioo.fr',
    ],
  },
];

function ConditionsUtilisationPage() {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <div className="container legal-hero-inner">
          <p className="legal-kicker">Informations juridiques</p>
          <h1>Conditions d&apos;utilisation</h1>
          <p className="legal-intro">
            Règles d&apos;accès et d&apos;utilisation de l&apos;application Skedioo
            sur mobile et sur le web.
          </p>
          <p className="legal-updated">Dernière mise à jour : {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="legal-content">
        <div className="container legal-content-inner">
          {cguSections.map((section) => (
            <article className="legal-block" key={section.title}>
              <h2>{section.title}</h2>

              {section.content?.map((paragraph) => (
                <p key={paragraph}>{renderParagraph(paragraph)}</p>
              ))}

              {section.items ? (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}

              {(section.footer || []).map((paragraph) => (
                <p key={paragraph}>{renderParagraph(paragraph)}</p>
              ))}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default ConditionsUtilisationPage;
