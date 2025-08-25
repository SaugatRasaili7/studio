export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {currentYear} Saugat Rasaili. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
