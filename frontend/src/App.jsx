
import React from 'react'

function App() {
    return (
        <div className="min-h-screen bg-background font-sans antialiased">
            <div className="container mx-auto p-4">
                <header className="mb-8">
                    <h1 className="text-4xl font-bold tracking-tight text-primary">Sistema de Panadería</h1>
                    <p className="text-muted-foreground">Gestión integral de producción y ventas</p>
                </header>
                <main className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
                        <h2 className="text-2xl font-semibold leading-none tracking-tight">Backend</h2>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Asegúrate de ejecutar el servidor backend con Docker o uvicorn.
                        </p>
                    </div>
                    {/* Aquí irán los componentes del dashboard */}
                </main>
            </div>
        </div>
    )
}

export default App
