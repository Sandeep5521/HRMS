using HRMSApplication.Models;

namespace HRMSApplication.Contracts
{
    public interface IDesignationRepository
    {
        Task Create(Designation designation);
        Task<Designation?> Get(int id);
        Task<IEnumerable<Designation>> GetAll();
        Task Update(Designation designation);
        Task Delete(Designation designation);
    }
}
