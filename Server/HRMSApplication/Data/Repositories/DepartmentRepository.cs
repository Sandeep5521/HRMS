using HRMSApplication.Contracts;
using HRMSApplication.Models;
using Microsoft.EntityFrameworkCore;

namespace HRMSApplication.Data.Repositories
{
    public class DepartmentRepository : IDepartmentRepository
    {
        private readonly AppDBContext dBContext;
        public DepartmentRepository(AppDBContext appDBContext) { dBContext = appDBContext; }
        public Task Create(Department department)
        {   
            dBContext.Departments.Add(department);
            return dBContext.SaveChangesAsync();
        }

        public async Task Delete(Department department)
        {
            dBContext?.Departments.Remove(department);
            await dBContext?.SaveChangesAsync();
        }

        public async Task<Department?> Get(int id)
        {
            if (dBContext.Departments.Where(x => x.Id == id).Count() == 0) return null;
            return await dBContext.Departments.Where(x=> x.Id == id).FirstAsync();
        }

        public async Task<IEnumerable<Department>> GetAll()
        {
            return await dBContext.Departments.ToListAsync();
        }

        public async Task Update(Department department)
        {
            dBContext?.Departments.Update(department);
            await dBContext?.SaveChangesAsync();
        }
    }
}
