import { useState } from "react"
import { useNavigate } from "react-router-dom"
import EmployeeService from "../services/EmployeeService"
function CreateEmployee()
{
    const navigate = useNavigate();
    const [employees,setEmployees]=useState({
        name:"",
        doj:"",
        dept:{
            deptName:"",
            designation:""
        }
    })

    const handleChange=(e)=>{
        e.preventDefault();
        const {name,value}=e.target;
        if(name=="name" || name=="doj")
        {
            setEmployees({...employees,[name]:value});
        }
        else
        {
            setEmployees({...employees,dept:{...employees.dept,[name]:value}});
        }
        setErrors({...errors,[name]:""});
    }
    const handleCancel=(e)=>{
        e.preventDefault();
        navigate("/");
    }
    const dateFormat=(date)=>{
        const d = new Date(date);
        const day = String(d.getDate()).padStart(2,"0");
        const month = String(d.getMonth()+1).padStart(2,"0");
        const year = d.getFullYear();
        return `${day}-${month}-${year}`;
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(validate())
        {
            const formattedDate = dateFormat(employees.doj);
            const employeeData=
            {
                ...employees,doj:formattedDate
            }

            EmployeeService.addEmployee(employeeData).then(res=>{
                navigate("/");
            })
        }
    }

    const validate=(e)=>{
        const formErrors = {};
        let isValid=true;

        if(!employees.name)
        {
            formErrors.name="Name is mandatory";
            isValid=false;
        }
        if(!employees.doj)
        {
            formErrors.doj="Date is mandatory";
            isValid=false;
        }
        if(!employees.dept.deptName)
        {
            formErrors.dept="Department is mandatory";
            isValid=false;
        }
        setErrors(formErrors);
        return isValid;
    }
    return (
        <div className="mt-5">
            <div className="container pt-3">
                <div className="card w-50 offset-3 p-3">
                    <h5 className="text-center py-3">Add Employees</h5>
                    <form>
                        <label>Name:</label>
                        <input type="text" id="name" name="name" className="form-control"
                        value={employees.name}
                        onChange={handleChange}/>
                        {errors.name && <small className="text-danger">{errors.name}</small>}
                        <br/>

                        <label>DOJ:</label>
                        <input type="date" id="doj" name="doj" className="form-control"
                        value={employees.doj}
                        onChange={handleChange}/>
                        {errors.name && <small className="text-danger">{errors.name}</small>}
                        <br/>

                        <label>Department:</label>
                        <input type="text" id="deptname" name="deptname" className="form-control"
                        value={employees.dept.deptName}
                        onChange={handleChange}/>
                        {errors.name && <small className="text-danger">{errors.name}</small>}
                        <br/>

                        <label>Designation:</label>
                        <input type="text" id="designation" name="designation" className="form-control"
                        value={employees.name}
                        onChange={handleChange}/>
                        {errors.name && <small className="text-danger">{errors.name}</small>}
                        <br/>

                        <button className="btn btn-danger mt-3" onClick={handleCancel}>Cancel</button>
                        <button className="btn btn-success mt-3" onClick={handleSubmit}>Submit</button>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default CreateEmployee