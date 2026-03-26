import React, { useEffect, useState } from "react";
import { getEmployees } from "../services/employeeService";
import Navbar from "../components/Navbar";
import EmployeeTable from "../components/EmployeeTable";
import FilterPanel from "../components/FilterPanel";

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [filters, setFilters] = useState({});

  const fetchEmployees = async () => {
    try {
      const res = await getEmployees(filters);
      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
    const interval = setInterval(fetchEmployees, 60000);
    return () => clearInterval(interval);
  }, [filters]);

  return (
    <div>
      <Navbar />
      <FilterPanel setFilters={setFilters} />
      <EmployeeTable employees={employees} />
    </div>
  );
};

export default Dashboard;