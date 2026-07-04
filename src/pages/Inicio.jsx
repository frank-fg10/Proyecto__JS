const categoriasHoy = [
    "Cerveza",
    "Vino",
    "Pisco",
    "Whisky",
    "Ron",
]

function Inicio() {
    return (
        <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <div className="grid gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
                <div className="flex flex-col justify-center">
                    <span className="mb-6 inline-flex w-fit items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--brass)]">
                        <span className="h-px w-8 bg-[var(--brass)]" />
                        Barra abierta desde 2026
                    </span>

                    <h1 className="font-display text-5xl font-semibold leading-[1.05] text-[var(--parchment)] md:text-6xl">
                        La Taberna
                        <br />
                        <span className="text-neon text-[var(--brass-bright)]">de Moe</span>
                    </h1>

                    <p className="mt-6 max-w-md text-base leading-7 text-[var(--parchment-muted)]">
                        Proyecto académico de e-commerce hecho con React y Tailwind CSS:
                        un catálogo de bebidas, promociones de temporada y un formulario
                        de contacto, todo servido con la actitud de un bar de barrio.
                    </p>

                    <div className="mt-9 flex flex-wrap items-center gap-4">
                        <a href="/productos" className="rounded-sm bg-[var(--brass)] px-7 py-3 text-sm font-semibold uppercase tracking-wide text-[var(--bg-night)] transition hover:bg-[var(--brass-bright)]">
                            Ver productos
                        </a>

                        <a href="/promociones" className="rounded-sm border border-[var(--parchment-muted)]/40 px-7 py-3 text-sm font-semibold uppercase tracking-wide text-[var(--parchment)] transition hover:border-[var(--brass)] hover:text-[var(--brass-bright)]">
                            Ver promociones
                        </a>
                    </div>

                    <p className="mt-8 text-xs uppercase tracking-widest text-[var(--parchment-muted)]/70">
                        Venta ficticia con fines académicos — prohibida a menores de 18 años
                    </p>
                </div>

                <div className="relative">
                    <div className="absolute -top-3 left-8 h-3 w-3 rounded-full bg-[var(--brass)]/70" />
                    <div className="absolute -top-3 right-8 h-3 w-3 rounded-full bg-[var(--brass)]/70" />

                    <div className="rounded-md border border-dashed border-[var(--brass)]/50 bg-[var(--panel-wood)] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
                        <p className="font-display text-2xl text-[var(--parchment)]">
                            En la barra hoy
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-widest text-[var(--parchment-muted)]">
                            Categorías destacadas del catálogo
                        </p>

                        <ul className="mt-6 divide-y divide-[var(--parchment-muted)]/15">
                            {categoriasHoy.map((categoria) => (
                                <li key={categoria} className="flex items-center justify-between py-3 text-[var(--parchment)]">
                                    <span className="flex items-center gap-3">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--brass)]" />
                                        {categoria}
                                    </span>
                                    <span className="text-xs uppercase tracking-widest text-[var(--parchment-muted)]">
                                        Disponible
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <a href="/productos" className="mt-6 inline-block text-sm font-semibold text-[var(--brass-bright)] underline decoration-[var(--brass)]/40 underline-offset-4 hover:text-[var(--brass)]">
                            Ver catálogo completo →
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Inicio