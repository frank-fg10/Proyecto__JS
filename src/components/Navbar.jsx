import { useState } from "react"
import { NavLink } from "react-router-dom"

function Navbar() {
    const [menuAbierto, setMenuAbierto] = useState(false)

    const enlaces = [
        { nombre: "Inicio", ruta: "/" },
        { nombre: "Nosotros", ruta: "/nosotros" },
        { nombre: "Productos", ruta: "/productos" },
        { nombre: "Promociones", ruta: "/promociones" },
        { nombre: "Contacto", ruta: "/contacto" },
    ]

    function cerrarMenu() {
        setMenuAbierto(false)
    }

    function estilosEnlace({ isActive }) {
        return `px-3 py-2 text-sm font-semibold uppercase tracking-wide transition ${isActive
            ? "text-[var(--brass-bright)]"
            : "text-[var(--parchment-muted)] hover:text-[var(--parchment)]"
            }`
    }

    return (
        <header className="sticky top-0 z-50 border-b border-[var(--brass)]/20 bg-[var(--bg-night)]/95 backdrop-blur">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <NavLink to="/" onClick={cerrarMenu} className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[var(--brass)]/60">
                        <img
                            src="https://pbs.twimg.com/profile_images/1288590495095107586/nG2BdZYN_400x400.jpg"
                            alt="Moe"
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div>
                        <h1 className="font-display text-xl leading-5 text-[var(--parchment)]">
                            La Taberna
                        </h1>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--brass)]">
                            de Moe
                        </p>
                    </div>
                </NavLink>

                <button
                    onClick={() => setMenuAbierto(!menuAbierto)}
                    className="rounded-sm border border-[var(--brass)]/50 px-3 py-1.5 text-sm font-semibold uppercase tracking-wide text-[var(--parchment)] md:hidden"
                >
                    {menuAbierto ? "Cerrar" : "Menú"}
                </button>

                <div className="hidden items-center gap-1 md:flex">
                    {enlaces.map((enlace) => (
                        <NavLink
                            key={enlace.ruta}
                            to={enlace.ruta}
                            end={enlace.ruta === "/"}
                            className={estilosEnlace}
                        >
                            {enlace.nombre}
                        </NavLink>
                    ))}
                </div>
            </nav>

            {menuAbierto && (
                <div className="border-t border-[var(--brass)]/20 bg-[var(--panel-wood)] px-6 py-5 md:hidden">
                    <div className="flex flex-col gap-1">
                        {enlaces.map((enlace) => (
                            <NavLink
                                key={enlace.ruta}
                                to={enlace.ruta}
                                end={enlace.ruta === "/"}
                                onClick={cerrarMenu}
                                className={estilosEnlace}
                            >
                                {enlace.nombre}
                            </NavLink>
                        ))}
                    </div>
                </div>
            )}
        </header>
    )
}

export default Navbar