interface Props {
    name: string
    role: string | null
}

export const Header = ({ name, role }: Props) => {
    return (
        <header className="col-span-17 row-span-2 flex items-center justify-end gap-4 px-6">
            <div className="text-right">
                <p className="font-semibold">{name}</p>
                <p className="text-sm">{role}</p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold text-white">
                {name?.charAt(0).toUpperCase()}
            </div>
        </header>
    );
};
