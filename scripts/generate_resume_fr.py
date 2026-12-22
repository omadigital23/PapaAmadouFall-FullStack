"""Build the French résumé from the repository root with ReportLab."""
from pathlib import Path
from shutil import copyfile
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

name = "Papa_Amadou_Fall_CV_FR.pdf"
output = Path("output/pdf") / name
output.parent.mkdir(exist_ok=True, parents=True)
pdf = Canvas(str(output), pagesize=LETTER, lang="fr-CA")
pdf.setAuthor("Papa Amadou Fall")
pdf.setTitle("Papa Amadou Fall — Développeur full stack")
forest, ink, muted = "#133C32", "#14231F", "#415B52"
github = "https://github.com/omadigital23"
portfolio = "https://omadigital23.github.io/PapaAmadouFall-FullStack/fr/"
linkedin = "https://www.linkedin.com/in/papa-amadou-fall-bb95a01a1"


def link(url, label):
    return f'<a href="{url}" color="{forest}"><u>{label}</u></a>'


def line(x, y, width, color):
    pdf.setStrokeColor(color)
    pdf.setLineWidth(0.7)
    pdf.line(x, y, x + width, y)


def page(index):
    global y
    y = 758
    line(38, 39, 536, "#BCD0C7")
    pdf.setFont("Helvetica", 9)
    pdf.setFillColor(muted)
    pdf.drawString(38, 23, "Papa Amadou Fall   /   Développeur full stack")
    pdf.drawRightString(574, 23, f"{index} / 2")


def text(content, size=10, gap=4, color=ink, bold=False, indent=0):
    global y
    style = ParagraphStyle("cv", fontName="Helvetica-Bold" if bold else "Helvetica",
                           fontSize=size, leading=size * (1.20 if first_page else 1.22), textColor=color,
                           leftIndent=indent, firstLineIndent=-indent)
    block = Paragraph(content, style)
    _, height = block.wrap(536, 740)
    y -= height
    block.drawOn(pdf, 38, y)
    y -= max(1, gap - 1)


def section(title):
    global y
    y -= 7 if first_page else 5
    text(title.upper(), 11, 3, forest, True)
    line(38, y, 536, "#ADC2B9")
    y -= 7 if first_page else 5


def role(title, detail, items):
    global y
    y -= 3
    text(title, 11, 1, ink, True)
    text(detail, 9.5, 5, muted)
    for item in items:
        text("• &nbsp;" + item, gap=3, indent=10)
    y -= 3


def finish():
    print("Remaining space above footer:", round(y - 39))
    assert y >= 48
    pdf.showPage()


first_page = True
page(1)
text("Papa Amadou Fall", 24, 1, forest, True)
text("Développeur full stack  |  React, TypeScript, Python/Django, MySQL et AWS", 12, 6, ink, True)
text("Campbell River (Colombie-Britannique), Canada &nbsp; | &nbsp; " +
     link("mailto:fallpape199@gmail.com", "fallpape199@gmail.com") + " &nbsp; | &nbsp; " +
     link(portfolio, "Portfolio en français"), gap=2)
text(link(linkedin, "linkedin.com/in/papa-amadou-fall-bb95a01a1") + " &nbsp; | &nbsp; " +
     link(github, "github.com/omadigital23"))
section("Profil professionnel")
text("Je développe des applications web destinées aux clients, des interfaces adaptatives en React et TypeScript aux API REST, à la modélisation des données et au déploiement dans le cloud. Chez Nettransact, j’ai contribué à adapter un site de commerce en ligne à la montée en charge. Je travaille avec Next.js, Python/Django, MySQL, PostgreSQL, Supabase et AWS. Mon expérience comprend aussi le diagnostic d’incidents en production et le support client en français et en anglais.")
section("Compétences techniques")
for title, body in [
    ("Interfaces", "React, TypeScript, Next.js, JavaScript, composants réutilisables, gestion de l’état, formulaires, accessibilité, interfaces adaptatives et notions de performance."),
    ("Serveur", "Python, Django, API REST, routes API Next.js, Node.js, authentification, autorisations, logique métier, validation côté serveur et intégrations."),
    ("Données", "MySQL, PostgreSQL, Supabase, SQL, conception de schémas, migrations, sécurité au niveau des lignes (RLS), notions d’optimisation des requêtes et intégrité des données."),
    ("Cloud et déploiement", "AWS, Google Cloud, Linux, Nginx, DNS, HTTPS, Vercel, GitHub Pages, Git, GitHub Actions et bases de l’intégration et du déploiement continus (CI/CD)."),
    ("Qualité et fiabilité", "TypeScript en mode strict, ESLint, Vitest, Jest, Playwright, tests d’API, débogage, analyse des anomalies, vérifications de sécurité et documentation."),
    ("Automatisation et IA", "n8n, webhooks, automatisation de processus, intégration d’un assistant conversationnel via Groq, notions de génération augmentée par la recherche (RAG) et développement assisté par IA."),
]:
    text(f"<b>{title}</b> — {body}")
section("Projets full stack")
role("NUBIA AURA — Parcours d’achat et gestion des commandes",
     "Développeur full stack | Next.js, React, TypeScript, Supabase/PostgreSQL | " + link(github + "/NUBIAAURA", "Code sur GitHub"), [
    "Conception d’un panier adaptatif avec calculs en temps réel, d’un parcours d’achat en plusieurs étapes et des écrans de confirmation et d’historique des commandes.",
    "Mise en place des routes API, de l’authentification, de la réservation des stocks, des opérations en base de données, du paiement et des notifications transactionnelles.",
    "Validation des données côté serveur et coordination des stocks, du processus de commande et des messages présentés aux clients.",
    "Analyse des besoins, architecture, conception du schéma de données, développement, tests, déploiement, dépannage et maintenance.",
])
role("OMA Digital — Plateforme bilingue en production",
     "Développement full stack et automatisation | Next.js, React, TypeScript, Supabase, Vitest, Playwright | " + link(github + "/OMADIGITAL", "Code sur GitHub"), [
    "Création d’interfaces bilingues réutilisables, de formulaires de collecte de demandes, de routes API et d’un assistant conversationnel utilisant Groq.",
    "Validation des entrées, limitation distribuée du débit des requêtes et sécurisation des API publiques.",
    "Référencement naturel, application web progressive (PWA), accès hors ligne et maintenance des tests automatisés unitaires et de bout en bout.",
    "Déploiement et maintenance en production, avec des choix techniques adaptés aux besoins des clients.",
])
text("SOJIF Consulting — Deux applications pour le cabinet de Dakar", 11, 2, ink, True)
text("J’ai développé le " + link("https://www.sojifconsulting.com/fr", "site bilingue du cabinet") +
     " pour présenter ses services en comptabilité, fiscalité, droit des affaires, ressources humaines et digitalisation. J’ai aussi créé " +
     link("https://oma-compta.vercel.app/login", "SOJIF Compta") +
     ", l’application interne du cabinet pour gérer les factures, suivre les règlements et assurer le suivi fiscal.")
finish()

first_page = False
page(2)
text("Expérience professionnelle", 20, 7, forest, True)
role("OMA Digital — Développeur full stack et concepteur d’automatisations",
     "Travail indépendant à temps partiel et missions par projet | Depuis 2015", [
    "Développement d’interfaces React et Next.js, d’API REST et de modèles de données relationnels.",
    "Analyse des besoins avec les clients, simplification des processus et conception de fonctionnalités maintenables.",
    "Intégration de l’authentification, de bases de données, d’API externes et de processus automatisés. Typage strict, analyse statique, tests, documentation, déploiement et dépannage dans le cloud.",
])
role("XCM Sourcing — Projet Vidéotron — Agent de support technique bilingue",
     "Décembre 2020 – juin 2026", [
    "Diagnostic à distance et résolution de problèmes de connectivité, de service et de configuration en production.",
    "Recherche des causes, documentation des anomalies complexes et transmission aux équipes spécialisées. Suivi en français et en anglais.",
])
role("Nettransact — Développeur web", "Temps plein | Sénégal | 2014 – 2016", [
    "Contribution à l’adaptation du site de commerce en ligne de l’entreprise à la montée en charge.",
])
role("Tim Hortons — Équipier au service à la clientèle", "Emploi complémentaire au Canada | Depuis juin 2026", [
    "Service à la clientèle, travail en équipe et respect des procédures au quotidien.",
])
section("Assistance informatique et autres compétences")
text(link("https://omadigital23.github.io/PapaAmadouFall/", "Assistance informatique (help desk)") +
     " — Diagnostic à distance en français et en anglais, documentation des tickets et transmission aux équipes spécialisées. Utilisation de Zendesk, de Windows et de Microsoft 365 (Outlook, Teams, OneDrive et SharePoint). Notions d’Active Directory et de Microsoft Entra ID.")
text("<b>Python et Django</b> — Apprentissage à l’Université de Thiès, puis pratique dans le cadre de travaux et de projets personnels. Modèles, vues, formulaires, authentification, migrations, points de terminaison REST et règles métier liées aux données.")
text("<b>AWS, Google Cloud et n8n</b> — Mise en service de machines virtuelles, configuration de Linux, des variables d’environnement, du DNS, de Nginx et de HTTPS. Exploitation de flux par API et webhooks, diagnostic de problèmes applicatifs, réseau et de déploiement.")
section("Méthode de travail")
text("J’accompagne les projets de l’analyse des besoins à la maintenance. Je documente les décisions, rédige du code typé et testable et recherche les causes des incidents. Les retours des utilisateurs m’aident à simplifier les parcours et à améliorer la gestion des erreurs.")
section("Formation")
text("<b>Licence en informatique de gestion</b> — Université de Thiès, Sénégal")
text("Systèmes d’information, Python, bases de données, génie logiciel, développement web, gestion d’entreprise et informatique des organisations.")
section("Langues")
text("<b>Français (TCF Canada)</b> — C1 en compréhension orale et écrite et en expression écrite, B2 en expression orale.")
text("<b>Anglais</b> — Niveau professionnel &nbsp; | &nbsp; <b>Wolof</b> — Langue maternelle")
section("Autorisation de travail au Canada")
text("Je détiens un permis de travail valide lié à un employeur, dispensé d’EIMT dans le cadre du programme Mobilité francophone. Avant de commencer à travailler pour un autre employeur, celui-ci doit effectuer les démarches requises et mon nouveau permis de travail doit être approuvé.")
finish()
pdf.save()
copyfile(output, Path("public/assets") / name)
