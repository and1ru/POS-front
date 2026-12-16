import { useState } from "react";
import { useInventoryOwner } from "../../customHooks/useInventoryOwner/useInventoryOwner";
import { ProductOwner } from "../ProductOwner/ProductOwner";

export const InventoryOwner = () => {
    const [name, setName] = useState<string>("")
    const { data } = useInventoryOwner(name)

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
            </form>
        </section>
        <section className="grid grid-cols-5 gap-5">
            {data?.result.map((product) => (
                <ProductOwner
                    image={product.image_url}
                    name={product.name}
                    price={product.price}
                    key={product.id}
                />

            ))}
        </section>
        </>
        
    );
};
