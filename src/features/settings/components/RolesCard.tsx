import RoleButton from "./RoleButton"

export default function RolesCard() {
    return <div
        className="bg-surface-container-low border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="text-xl font-extrabold uppercase mb-4">Admin Roles</h3>
        <div className="flex flex-wrap gap-2">
            <RoleButton />
            <RoleButton />
            <RoleButton />
            <button
                className="px-3 py-1 border-2 border-black border-dashed font-bold text-xs uppercase hover:bg-white">+</button>
        </div>
    </div>
}