export default function RootLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-gold"></div>
        <p className="mt-4 text-neutral-600">Ładowanie...</p>
      </div>
    </div>
  );
}
