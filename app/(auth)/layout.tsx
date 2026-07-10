export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-sm px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">Photo Organizer</h1>
          <p className="text-muted-foreground mt-1 text-sm">Organize suas fotos com IA</p>
        </div>
        {children}
      </div>
    </div>
  )
}
