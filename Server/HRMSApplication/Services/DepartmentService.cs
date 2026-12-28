using HRMSApplication.Contracts;
using HRMSApplication.Data.Repositories;
using HRMSApplication.Models;

namespace HRMSApplication.Services
{
    public class DepartmentService : IDepartmentService
    {
        private readonly IDepartmentRepository _departmentRepository;
        public DepartmentService(IDepartmentRepository departmentRepository) {
            _departmentRepository = departmentRepository;
        }
        public async Task<Department?> GetDepartmentById(int id)
        {
            return await _departmentRepository.Get(id);
        }

        public async Task<IEnumerable<Department>> GetDepartments()
        {
            return await _departmentRepository.GetAll();
        }
    }
}
