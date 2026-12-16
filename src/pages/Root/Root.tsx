import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../customHooks/useAuth/useAuth";
import { useAuthContext } from "../../context/authContext/authContext";
import { useEffect } from "react";
import { NavBar } from "../../components/NavBar/NavBar";
import { Header } from "../../components/Header/Header";

export const Root = () => {
  const { data, error, loading } = useAuth()
  const { setAuthContext, authContext } = useAuthContext()

  const execute = () => {
    if (!data) return
    setAuthContext({ role: data.result.role, name: data.result.user_name })
  }

  useEffect(() => {
    execute()
  }, [data])

  if (loading) return <p>loading</p>

  if (data?.success === false || error) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="grid h-screen grid-cols-20 grid-rows-14">
      <NavBar />
      <Header 
        name={authContext.name}
        role={authContext.role}
      />
      
      <main className="col-span-17 row-span-12 bg-slate-200 overflow-y-auto p-5">
        <Outlet />
      </main>
    </div>
  );
};
