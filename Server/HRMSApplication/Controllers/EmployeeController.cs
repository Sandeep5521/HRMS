using HRMSApplication.Contracts;
using HRMSApplication.Models;
using HRMSApplication.Services;
using Microsoft.AspNetCore.Mvc;

namespace HRMSApplication.Controllers
{
    [Route("employee")]
    [ApiController]
    public class EmployeeController : Controller
    {
        private readonly IEmployeeService employeeService;

        public EmployeeController(IEmployeeService service)
        {
            employeeService = service;
        }

        [HttpGet]
        [Route("code")]
        public async Task<IActionResult> GetEmployeeCode()
        {
            try
            { // Replace with actual data retrieval logic
                return Ok(await employeeService.GetEmpCode());
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet]
        public async Task<IActionResult> GetEmployees()
        {
            try
            {
                return Ok(await employeeService.GetAll());
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }


        [HttpGet]
        [Route("page")]
        public async Task<IActionResult> GetEmployeesPageLimit(int pageNo, int limit)
        {
            try
            {
                return Ok(await employeeService.GetAllPage(pageNo, limit));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }



        [HttpGet]
        [Route("filter")]
        public async Task<IActionResult> GetEmployeesFilter(string col, string opr,string val)
        {
            try
            {
                return Ok(await employeeService.GetAllPageFilter(col,opr,val));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetEmployeesById(int id)
        {
            try
            {
                var employees = await employeeService.Get(id); // Replace with actual data retrieval logic
                return Ok(employees);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPost]
        public async Task<IActionResult> CreateEmployees(Employee employee)
        {
            try
            {
                await employeeService.Create(employee); // Replace with actual data retrieval logic
                return Ok(new {result = "Success"});
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPut]
        public async Task<IActionResult> EditEmployees(Employee employee)
        {
            try
            {
                await employeeService.Update(employee); // Replace with actual data retrieval logic
                return Ok(new { result = "Success" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPatch]
        public async Task<IActionResult> RemoveEmployees(Employee employee)
        {
            try
            {
                await employeeService.Delete(employee); // Replace with actual data retrieval logic
                return Ok(new { result = "Success" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}
