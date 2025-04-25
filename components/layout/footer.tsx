export function Footer() {
  return (
    <footer className="h-12 border-t bg-card flex items-center px-6">
      <div className="container mx-auto flex items-center justify-between text-xs text-muted-foreground">
        <div>© 2025 EduLMS. All rights reserved.</div>
        <div className="flex items-center space-x-4">
          <span>Help Center</span>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>v1.0.0</span>
        </div>
      </div>
    </footer>
  );
}