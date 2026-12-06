function Footer() {
  return (
    <footer className="bg-[#f9fafb] border-t px-5 py-4 text-center text-sm text-muted-foreground sm:px-8 lg:px-12">
      <p className="text-neutral-700">© {new Date().getFullYear()} Burak Yakan – <a href="https://yakan.dev" className="hover:text-neutral-950">yakan.dev</a></p>
    </footer>
  );
}

export default Footer;