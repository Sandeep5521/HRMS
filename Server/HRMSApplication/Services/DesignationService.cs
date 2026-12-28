using HRMSApplication.Contracts;
using HRMSApplication.Data.Repositories;
using HRMSApplication.Models;

namespace HRMSApplication.Services
{
    public class DesignationService: IDesignationService
    {
        private readonly IDesignationRepository _designationRepository;
        public DesignationService(IDesignationRepository designationRepository)
        {
            _designationRepository = designationRepository;
        }

        public async Task<Designation?> GetDesignationById(int id)
        {
            return await _designationRepository.Get(id);
        }

        public async Task<IEnumerable<Designation>> GetDesignations()
        {
            return await _designationRepository.GetAll();
        }
    }
}
