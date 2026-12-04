// Next wraps page.tsx in <Suspense fallback={<Loading />}>. With cacheComponents, the build
// needs that boundary: the page reads params + the DB, which only exist at request time.
export default function Loading() {
  return <p className="p-5 text-sm text-muted-foreground">Carregando...</p>;
}
