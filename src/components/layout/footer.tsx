export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-auto">
      <div className="container mx-auto py-6 text-center text-sm">
        <p>
          &copy; {new Date().getFullYear()} Ulul Azmi Hub. All rights reserved.
        </p>
        <p className="mt-1">
          Jalan Cendekia No. 1, Kota Harapan, 12345
        </p>
      </div>
    </footer>
  );
}
