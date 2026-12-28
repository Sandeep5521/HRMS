using HRMSApplication.Models;

namespace HRMSApplication.Contracts
{
    public interface IDesignationService
    {
        Task<Designation?> GetDesignationById(int id);
        Task<IEnumerable<Designation>> GetDesignations();
    }
}
