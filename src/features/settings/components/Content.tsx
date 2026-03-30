import GeneralSettings from "./GeneralSettings";
import RolesCard from "./RolesCard";
import WelcomeMessage from "./WelcomeMessage";

export default function Content() {
    return <div className="p-10 space-y-10 max-w-6xl mx-auto w-full">
        <div className="mb-12 flex items-baseline gap-4">
            <h2 className="text-6xl font-black tracking-tighter text-black uppercase">Configuraciones</h2>
            <div className="h-4 flex-1 bg-black"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-8">
                <GeneralSettings />
                <RolesCard />
            </div>
            <div className="lg:col-span-8">
                <WelcomeMessage />
            </div>
        </div>
    </div>
}