
import { useAuthContext } from "../../context/authContext/authContext";

export const Inventory = () => {
  const { authContext:{ role } } = useAuthContext()

  return (
    <>

    hola
    </>
  );
};