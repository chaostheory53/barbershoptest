// Fixed year on purpose: `new Date()` here would make the layout dynamic on every page
// (cacheComponents), just to print a number that changes once a year.
export default function Footer() {
  return (
    <footer className="mt-13 bg-secondary px-5 py-6">
      <p className="text-center text-xs font-bold text-muted-foreground opacity-75">
        © 2024 Copyright FSW Barber
      </p>
    </footer>
  );
}
