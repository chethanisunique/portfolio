const Footer = () => {
  return (
    <footer className="border-t mt-16">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Chaitanya A M. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
