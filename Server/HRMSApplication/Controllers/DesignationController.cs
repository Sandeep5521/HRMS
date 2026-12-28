using HRMSApplication.Contracts;
using Microsoft.AspNetCore.Mvc;

namespace HRMSApplication.Controllers
{
    [Route("designation")]
    [ApiController]
    public class DesignationController : Controller
    {
        private readonly IDesignationService _designationService;
        public DesignationController(IDesignationService designationService)
        {
            _designationService = designationService;
        }

        [HttpGet]
        public async Task<IActionResult> GetDesignations()
        {
            try
            {
                return Ok(await _designationService.GetDesignations());
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }


        [HttpGet]
        [Route("{id:int}")]
        public async Task<IActionResult> GetDesignations(int id)
        {
            try
            {
                return Ok(await _designationService.GetDesignationById(id));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}
