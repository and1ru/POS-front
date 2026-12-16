import { EmployeeForm } from "../../components/EmployeeForm/EmployeeForm";
import { styles } from "../../helper/style";
import { EmployeeCard } from "../../components/EmployeeCard/EmployeeCard";
import { useEmployees } from "../../customHooks/useEmployees/useEmployees";
import { useState } from "react";
import { useAuthContext } from "../../context/authContext/authContext";

export const ManageEmployees = () => {
  const [employeeBranch, setEmployeeBranch] = useState("")
  const [employeeName, setEmployeeName] = useState("")
  const [employeeRole, setEmployeeRole] = useState("")

  const { authContext: { role } } = useAuthContext()

  const { data, error } = useEmployees({ employeeBranch, employeeName, employeeRole })

  if (role === "cashier" || role === "root") {
    return <p>you cannot see this page</p>
  }

  return (
    <>
      <h2 className={styles.titulos}>Manage Employees</h2>
      <EmployeeForm
        onChangeBranch={setEmployeeBranch}
        onChangeName={setEmployeeName}
        onChangeRole={setEmployeeRole}
      />

      <section className="grid gap-5 px-20 grid-cols-2 xl:grid-cols-3">
        {error ? <p>error</p> : null}
        {data?.result.map((employee) =>
          <EmployeeCard
            branch={employee.branch_name}
            key={employee.id}
            id={employee.id}
            name={employee.name}
            role={employee.role} />)
        }

      </section>
    </>
  );
};