export function Footer() {
  return (
    <footer className="bg-background mt-32 py-12 border-t border-border">
      <div className="max-w-screen-xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Arthur Lee. All rights reserved.
        </div>

        <div className="flex gap-6 text-xs text-muted-foreground">
          <a
            href="https://www.instagram.com/starthur.lee/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/in/arthur-lee-615157375/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:studioarthurlee@gmail.com"
            className="hover:text-foreground transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
