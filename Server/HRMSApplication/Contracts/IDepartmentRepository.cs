using HRMSApplication.Models;

namespace HRMSApplication.Contracts
{
    public interface IDepartmentRepository
    {
        Task Create(Department department);
        Task<Department?> Get(int id);
        Task<IEnumerable<Department>> GetAll();
        Task Update(Department department);
        Task Delete(Department department);
    }
}