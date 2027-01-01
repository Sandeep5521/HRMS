using HRMSApplication.Models;
using System.Linq.Expressions;

namespace HRMSApplication.Contracts
{
    public interface IEmployeeRepository
    {
        Task Create(Employee employee);
        Task<Employee?> Get(int id);
        Task<IEnumerable<Employee>> GetAll();
        Task<IEnumerable<Employee>> GetAllPage(int pageNo, int limit,string? departmentId);
        Task Update(Employee employee);
        Task Delete(Employee employee);
        Task<int> GetCode();
        Task<IEnumerable<Employee>> GetEmployeesByFilter(Expression<Func<Employee,bool>> filter);
    }
}
