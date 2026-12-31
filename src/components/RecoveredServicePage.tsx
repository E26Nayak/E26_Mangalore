import { RECOVERY_ROUTES } from '../data/recoveryRoutes';

export function RecoveredServicePage({ path }: { path: string }) {
  const match = RECOVERY_ROUTES.find(r => r.path === path);
  if (!match) return null;
  const { service, category } = match;
  const categoryPath = '/services/' + category.slug;
  return (
    <main className="min-h-screen bg-white px-5 pb-20 pt-28 text-zinc-950 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-2 text-sm text-zinc-600">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          <a href="/services">Services</a><span aria-hidden="true">/</span>
          <a href={categoryPath}>{category.title}</a>
        </nav>
        <header className="border-b border-zinc-200 pb-12">
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-6xl">{service.title}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-zinc-700">{service.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Service capabilities">
            {service.tags.map(tag => <li key={tag} className="rounded-full border border-zinc-200 px-4 py-2 text-sm">{tag}</li>)}
          </ul>
          <a href="/contact" className="mt-8 inline-flex rounded-xl bg-zinc-950 px-6 py-3 font-semibold text-white">Discuss your project</a>
        </header>
        <section className="py-12">
          <h2 className="font-heading text-2xl font-semibold">{category.title}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-zinc-700">{category.visionOverview}</p>
          <h3 className="mt-8 font-heading text-xl font-semibold">Related services</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {category.subcategories.filter(s => s.id !== service.id).map(s => {
              const related = RECOVERY_ROUTES.find(r => r.service.id === s.id);
              return <article key={s.id} className="rounded-2xl border border-zinc-200 p-5">
                <h4 className="font-semibold">{related ? <a className="underline" href={related.path}>{s.title}</a> : s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.description}</p>
              </article>;
            })}
          </div>
          <a href={categoryPath} className="mt-8 inline-block font-semibold underline">Explore all {category.shortTitle} services</a>
        </section>
      </div>
    </main>
  );
}
