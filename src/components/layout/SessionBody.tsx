import SideBar from "./SideBar"

type Props = {
    children: React.ReactNode;
}

export default function SessionBody({ children }: Props) {
    return <div className="bg-surface font-body text-on-surface">
        <div className="flex min-h-screen">
            <SideBar />
            <main className="flex-1 flex flex-col min-w-0">
                { children }
            </main>
        </div>
    </div>
}