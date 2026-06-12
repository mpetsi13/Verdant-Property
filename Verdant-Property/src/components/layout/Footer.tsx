export default function Footer() {
  return (
    <footer id="contact" className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-xl tracking-wide">Verdant Property</p>
            <p className="mt-2 text-sm text-gold-muted">
              Exceptional homes across the United Kingdom
            </p>
          </div>
          <div className="text-sm text-gold-muted">
            <p>enquiries@verdantproperty.co.uk</p>
            <p className="mt-1">+44 (0)20 7946 0958</p>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-stone">
          <p>&copy; {new Date().getFullYear()} Verdant Property. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
