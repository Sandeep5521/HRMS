using HRMSApplication.Models;

namespace HRMSApplication.Contracts
{
    public interface IEmployeeRepository
    {
        Task Create(Employee employee);
        Task<Employee?> Get(int id);
        Task<IEnumerable<Employee>> GetAll();
        Task<IEnumerable<Employee>> GetAllPage(int pageNo, int limit);
        Task Update(Employee employee);
        Task Delete(Employee employee);
        Task<int> GetCode();
    }
}
