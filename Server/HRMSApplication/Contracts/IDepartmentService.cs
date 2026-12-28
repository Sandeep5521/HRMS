using HRMSApplication.Models;

namespace HRMSApplication.Contracts
{
    public interface IDepartmentService
    {
        Task<Department?> GetDepartmentById(int id);
        Task<IEnumerable<Department>> GetDepartments();
    }
}
