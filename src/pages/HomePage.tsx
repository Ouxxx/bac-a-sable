export function HomePage() {
  return (
    <main>
      <div className="mx-auto max-w-6xl px-6 py-10">
        <section className="mb-10">
          <h1 className="text-4xl font-bold text-slate-900">hello world</h1>
          <p className="mt-3 max-w-2xl text-slate-700">
            Fais défiler la page pour vérifier le comportement du header et le rendu du layout.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-slate-900">Exemples de contenu</h2>

          <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 10 }).map((_, i) => (
              <article
                key={i}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  Carte {i + 1}
                </h3>
                <p className="mt-2 text-slate-700">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod
                  bibendum laoreet. Proin gravida dolor sit amet lacus accumsan et viverra
                  justo commodo.
                </p>
                <div className="mt-4 h-6 rounded bg-slate-100" />
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="mb-4 text-xl font-semibold text-slate-900">Plus bas dans la page</h2>
          <div className="space-y-4 text-slate-700">
            <p>
              Ceci est un contenu additionnel pour générer du scroll. Le header se comporte comme un
              composant de layout standard (non “sticky”), donc il disparaîtra lors de la navigation vers le bas.
            </p>
            <p>
              Ajoute autant de contenu que nécessaire pour valider visuellement la mise en page.
              Quand on aura besoin, on pourra rendre le header “sticky” ou ajouter une barre de navigation.
            </p>
            <p>
              Fin de section.
            </p>
          </div>
          <div className="mt-12 h-96 rounded-xl border border-dashed border-slate-300 bg-white" />
        </section>
      </div>
    </main>
  )
}
