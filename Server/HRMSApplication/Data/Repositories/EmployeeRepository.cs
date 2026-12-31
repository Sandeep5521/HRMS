using HRMSApplication.Contracts;
using HRMSApplication.Models;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace HRMSApplication.Data.Repositories
{
    public class EmployeeRepository : IEmployeeRepository
    {
        private readonly AppDBContext _appDBContext;
        public EmployeeRepository(AppDBContext appDBContext) {
            _appDBContext = appDBContext;
        }

        public async Task<IEnumerable<Employee>> GetEmployeesByFilter(Expression<Func<Employee,bool>> filter)
        {
            return await _appDBContext.Employees.Where(filter).ToListAsync();
        }

        public async Task Create(Employee employee)
        {
            try
            {
                await _appDBContext.Employees.AddAsync(employee);
                await _appDBContext.SaveChangesAsync();
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task Delete(Employee employee)
        {
            employee.Status = "Inactive";
            _appDBContext.Employees.Update(employee);
            await _appDBContext.SaveChangesAsync();
        }

        public async Task<Employee?> Get(int id)
        {
            return await _appDBContext.Employees.FirstOrDefaultAsync(e => e.Id == id);
        }

        public async Task<IEnumerable<Employee>> GetAll()
        {
            return await _appDBContext.Employees.ToListAsync();
        }

        public async Task<IEnumerable<Employee>> GetAllPage(int pageNo = 1, int limit = 0)
        {
            if (limit > 0)
            {
                return await _appDBContext.Employees
                    .Include(x=>x.Department)
                    .Include(x=>x.Designation)
                    .Skip(limit * (pageNo - 1)).Take(limit).ToListAsync();
            }
            return await _appDBContext.Employees.ToListAsync();
        }

        public async Task<int> GetCode()
        {
            if (_appDBContext.Employees.Count() == 0) return 1;
            var codeData = await _appDBContext.Employees.OrderBy(x=>x.Id).LastAsync();
            return int.Parse(codeData.EmployeeCode) + 1;
        }

        public async Task Update(Employee employee)
        {
            _appDBContext.Update(employee);
            await _appDBContext.SaveChangesAsync();
        }
    }
}
