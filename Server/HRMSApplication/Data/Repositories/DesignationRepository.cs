using HRMSApplication.Contracts;
using HRMSApplication.Models;
using Microsoft.EntityFrameworkCore;

namespace HRMSApplication.Data.Repositories
{
    public class DesignationRepository : IDesignationRepository
    {
        private readonly AppDBContext _dbcontext;
        public DesignationRepository(AppDBContext dBContext) { _dbcontext = dBContext; }
        public async Task Create(Designation designation)
        {
            _dbcontext.Designations.Add(designation);
            await _dbcontext.SaveChangesAsync();
        }

        public async Task Delete(Designation designation)
        {
            _dbcontext.Designations.Remove(designation);
            await _dbcontext.SaveChangesAsync();
        }

        public async Task<Designation?> Get(int id)
        {
            if(_dbcontext.Designations.Where(x=>x.Id == id).Any())
            {
                return await _dbcontext.Designations.Where(x=>x.Id == id).FirstOrDefaultAsync();
            }
            return null;
        }

        public async Task<IEnumerable<Designation>> GetAll()
        {
            return await _dbcontext.Designations.ToListAsync();
        }

        public async Task Update(Designation designation)
        {
            _dbcontext.Update(designation);
            await _dbcontext.SaveChangesAsync();
        }
    }
}
