import Input from "../../../components/ui/inputs/Input"
import Button from "../../../components/ui/buttons/Button"

export default function LogIn() {
    return <div className="bg-surface-container-high font-body text-on-surface min-h-screen flex flex-col">
        <div className="flex flex-1">
            <main className="flex-1 flex items-center justify-center p-6 bg-surface-container-high">
                <div
                    className="bg-surface-container-lowest border-4 border-black p-10 md:p-16 max-w-2xl w-full neubrutalism-shadow-lg relative overflow-hidden">
                    <div
                        className="absolute -top-10 -right-10 w-32 h-32 bg-surface-container-highest border-4 border-black rotate-12 z-0">
                    </div>
                    <div className="relative z-10 text-center">
                        <h1
                            className="font-headline font-black text-4xl md:text-6xl text-on-surface uppercase tracking-tighter mb-4">
                            CTRL + Z Bot
                        </h1>
                        <p className="font-body text-secondary mb-12 text-lg">
                            Panel de administración para el bot de Discord CTRL + Z, que permite gestionar y configurar el bot en tu servidor de manera fácil y rápida.
                        </p>
                        <div className="text-left mb-8">
                            <label
                                className="font-headline font-bold uppercase text-xs tracking-widest text-on-surface mb-3 block">
                                Ingresa el ID de tu servidor de Discord
                            </label>
                            <div className="relative">
                                <Input
                                    type="text"
                                    borderSize={4}
                                    borderColor="black"
                                    paddingSize={5}
                                    textSize="xl"
                                    placeholder="Ejemplo: 123456789012345678" />
                            </div>
                        </div>
                        <div className="mt-10">
                            <Button  val={"Conectar Servidor"} />
                        </div>
                        <div className="mt-8">
                            <a className="font-label uppercase text-[10px] font-bold text-outline hover:text-primary transition-colors flex items-center justify-center gap-2"
                                href="#">
                                <span className="material-symbols-outlined text-sm" data-icon="help">help</span>
                                ¿Dónde encuentro el ID de mi servidor?
                            </a>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>
}