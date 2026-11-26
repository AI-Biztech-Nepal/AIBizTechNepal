import { useWindows } from "./TerminalWindow";

export const Footer = () => {
  const { maxId } = useWindows();
  return (
    <footer data-testid="site-footer" inert={Boolean(maxId)} className="shell-width pb-32 pt-16 text-center">
      <p data-testid="footer-copyright" className="text-sm text-dim">
        © 2026 AI Biztech Nepal. All rights reserved.
      </p>
    </footer>
  );
};
