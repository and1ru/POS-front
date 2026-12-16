import { useState } from "react";
import { ProductAdmin } from "../ProductAdmin/ProductAdmin";
import { useInventoryAdmin } from "../../customHooks/useInventoryAdmin/useInventoryAdmin";

export const InventoryAdmin = () => {
    const [name, setName] = useState<string>("")

    const { data } = useInventoryAdmin(name)

    const inputHandle = (value: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
        setName(value.target.value)
    }
    return (
        <>
            <h2 className="text-center font-bold text-2xl">INVENTORY</h2>
            <section className="my-5 px-10">
                <form className="flex flex-col">
                    <label htmlFor="product">Find Product</label>
                    <input
                        id="product"
                        className="border p-2 outline-none rounded-lg bg-white"
                        type="text"
                        onChange={inputHandle}
                        value={name}
                        placeholder="Find product"
                    />
                    <label htmlFor=""></label>
                </form>
            </section>
            <section className="grid grid-cols-5 gap-5">
                {data?.result.map((product) => (
                    <ProductAdmin
                        image={product.image_url}
                        name={product.name}
                        price={product.sellPriceProduct}
                        key={product.id}
                    />
                ))}
            </section>
        </>
    );
};
