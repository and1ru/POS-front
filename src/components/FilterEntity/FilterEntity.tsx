interface Props {
    entity: string
    onChange: (value:string) => void
}

export const FilterEntity = ({ entity, onChange }:Props) => {
    const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value
        onChange(value)
    }

    return (
        <select
            onChange={handleSelect}
            value={entity}
            className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-200"
        >
            <option value="all">Seleccionar entidad</option>
            <option value="products">Productos</option>
            <option value="employees">Cajeros</option>
            <option value="branches">Sucursales</option>
            <option value="company">Company</option>
        </select>
    );
};
