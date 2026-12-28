using HRMSApplication.Models;

namespace HRMSApplication.Contracts
{
    public interface IEmployeeService
    {
        Task Create(Employee employee);
        Task<Employee?> Get(int id);
        Task<int> GetEmpCode();
        Task<IEnumerable<Employee>> GetAll();
        Task Update(Employee employee);
        Task Delete(Employee employee);
    }
}
