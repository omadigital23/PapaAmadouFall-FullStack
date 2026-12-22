export default function Footer({ fr }: { fr: boolean }) {
  return (
    <footer className="footer shell">
      <span>© {new Date().getFullYear()} Papa Amadou Fall</span>
      <span>{fr ? "Campbell River, Colombie-Britannique, Canada" : "Campbell River, British Columbia, Canada"}</span>
      <a href="#top">{fr ? "Haut de page" : "Back to top"} ↑</a>
    </footer>
  );
}
