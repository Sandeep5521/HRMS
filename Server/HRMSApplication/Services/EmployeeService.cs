using HRMSApplication.Contracts;
using HRMSApplication.Models;

namespace HRMSApplication.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly IEmployeeRepository _employeeRepository;

        public EmployeeService(IEmployeeRepository employeeRepository)
        {
            _employeeRepository = employeeRepository;
        }
        public async Task Create(Employee employee)
        {
            await _employeeRepository.Create(employee);
        }

        public async Task Delete(Employee employee)
        {
            await _employeeRepository.Delete(employee);
        }

        public async Task<Employee?> Get(int id)
        {
            return await _employeeRepository.Get(id);
        }

        public async Task<IEnumerable<Employee>> GetAll()
        {
            return await _employeeRepository.GetAll();
        }

        public async Task<IEnumerable<Employee>> GetAllPage(int pageNo, int limit)
        {
            return await _employeeRepository.GetAllPage(pageNo,limit);
        }

        public async Task<int> GetEmpCode()
        {
            return await _employeeRepository.GetCode();
        }

        public async Task Update(Employee employee)
        {
            await _employeeRepository.Update(employee);
        }
    }
}
