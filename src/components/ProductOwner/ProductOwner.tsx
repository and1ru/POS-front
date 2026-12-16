interface Props {
    name: string
    price: number
    image: string
}

export const ProductOwner = ({ name, price, image }: Props) => {
    return (
        <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
            <div className="h-44 w-full overflow-hidden bg-gray-100">
                <img
                    src={image}
                    alt={name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            <div className="flex flex-1 flex-col gap-4 p-4">
                <div>
                    <h3 className="truncate text-lg font-semibold text-gray-800">
                        {name}
                    </h3>

                    <p className="mt-1 text-xl font-bold text-gray-900">
                        $ {price}
                    </p>
                </div>

                <button
                    type="button"
                    className="mt-auto w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                    Update Product
                </button>
            </div>
        </article>
    );
};