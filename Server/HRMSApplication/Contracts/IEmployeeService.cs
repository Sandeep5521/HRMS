using HRMSApplication.DTOs;

namespace HRMSApplication.Contracts
{
    public interface IEmployeeService
    {
        Task Create(EmployeeDTO employee);
        Task<EmployeeDTO?> Get(int id);
        Task<int> GetEmpCode();
        Task<IEnumerable<EmployeeDTO>> GetAll();
        Task<IEnumerable<GetEmployeeDTO>> GetAllPage(int pageNo,int limit,string? deptId);
        Task Update(EmployeeDTO employee);
        Task Delete(EmployeeDTO employee);
        Task<IEnumerable<EmployeeDTO>> GetAllPageFilter(string column, string Operator, string value);
    }
}
