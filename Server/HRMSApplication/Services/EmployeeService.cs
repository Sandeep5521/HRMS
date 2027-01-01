using HRMSApplication.Contracts;
using HRMSApplication.DTOs;
using HRMSApplication.Models;
using System.Linq.Expressions;
using System.Reflection;

namespace HRMSApplication.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly IEmployeeRepository _employeeRepository;

        private IEnumerable<EmployeeDTO> ConvertToDTOList(IEnumerable<Employee> employees)
        {
            List<EmployeeDTO> employeeDTOList = new List<EmployeeDTO>();
            foreach (Employee employee in employees)
            {
                EmployeeDTO employeeDTO = new EmployeeDTO()
                {
                    Id = employee.Id,
                    ProfilePictureUrl = employee.ProfilePictureUrl,
                    EmployeeCode = employee.EmployeeCode,
                    FirstName = employee.FirstName,
                    MiddleName = employee.MiddleName,
                    LastName = employee.LastName,
                    DateOfBirth = employee.DateOfBirth,
                    Gender = employee.Gender,
                    MaritalStatus = employee.MaritalStatus,
                    Email = employee.Email,
                    PhoneNumber = employee.PhoneNumber,
                    AlternatePhone = employee.AlternatePhone,
                    Address = employee.Address,
                    DepartmentId = employee.DepartmentId,
                    DesignationId = employee.DesignationId,
                    EmploymentType = employee.EmploymentType,
                    JoiningDate = employee.JoiningDate,
                    ReportingManagerID = employee.ReportingManagerID,
                    WorkLocation = employee.WorkLocation,
                    Status = employee.Status,
                    AnnualCTC = employee.AnnualCTC,
                    BasicSalary = employee.BasicSalary,
                    PaymentType = employee.PaymentType,
                };
                employeeDTOList.Add(employeeDTO);
            }
            return employeeDTOList;
        }

        private Employee ConvertToEmployee(EmployeeDTO employee)
        {
            return new Employee()
            {
                Id = employee.Id,
                ProfilePictureUrl = employee.ProfilePictureUrl,
                EmployeeCode = employee.EmployeeCode,
                FirstName = employee.FirstName,
                MiddleName = employee.MiddleName,
                LastName = employee.LastName,
                DateOfBirth = employee.DateOfBirth,
                Gender = employee.Gender,
                MaritalStatus = employee.MaritalStatus,
                Email = employee.Email,
                PhoneNumber = employee.PhoneNumber,
                AlternatePhone = employee.AlternatePhone,
                Address = employee.Address,
                DepartmentId = employee.DepartmentId,
                DesignationId = employee.DesignationId,
                EmploymentType = employee.EmploymentType,
                JoiningDate = employee.JoiningDate,
                ReportingManagerID = employee.ReportingManagerID,
                WorkLocation = employee.WorkLocation,
                Status = employee.Status,
                AnnualCTC = employee.AnnualCTC,
                BasicSalary = employee.BasicSalary,
                PaymentType = employee.PaymentType,
            };
        }

        private EmployeeDTO ConvertToDTO(Employee employee)
        {
            return new EmployeeDTO()
            {
                Id = employee.Id,
                ProfilePictureUrl = employee.ProfilePictureUrl,
                EmployeeCode = employee.EmployeeCode,
                FirstName = employee.FirstName,
                MiddleName = employee.MiddleName,
                LastName = employee.LastName,
                DateOfBirth = employee.DateOfBirth,
                Gender = employee.Gender,
                MaritalStatus = employee.MaritalStatus,
                Email = employee.Email,
                PhoneNumber = employee.PhoneNumber,
                AlternatePhone = employee.AlternatePhone,
                Address = employee.Address,
                DepartmentId = employee.DepartmentId,
                DesignationId = employee.DesignationId,
                EmploymentType = employee.EmploymentType,
                JoiningDate = employee.JoiningDate,
                ReportingManagerID = employee.ReportingManagerID,
                WorkLocation = employee.WorkLocation,
                Status = employee.Status,
                AnnualCTC = employee.AnnualCTC,
                BasicSalary = employee.BasicSalary,
                PaymentType = employee.PaymentType,
            };
        }

        public EmployeeService(IEmployeeRepository employeeRepository)
        {
            _employeeRepository = employeeRepository;
        }
        public async Task Create(EmployeeDTO employee)
        {
            await _employeeRepository.Create(ConvertToEmployee(employee));
        }

        public async Task Delete(EmployeeDTO employee)
        {
            await _employeeRepository.Delete(ConvertToEmployee(employee));
        }

        public async Task<EmployeeDTO?> Get(int id)
        {
            Employee? employee = await _employeeRepository.Get(id);
            if (employee == null) return null;
            return ConvertToDTO(employee);
        }

        public async Task<IEnumerable<EmployeeDTO>> GetAll()
        {
            var employees = await _employeeRepository.GetAll();
            return ConvertToDTOList(employees);
        }

        public async Task<IEnumerable<GetEmployeeDTO>> GetAllPage(int pageNo, int limit,string? deptId)
        {
            IEnumerable<Employee> employees = await _employeeRepository.GetAllPage(pageNo, limit,deptId);
            List<GetEmployeeDTO> result = new List<GetEmployeeDTO>();
            foreach (var employee in employees)
            {
                result.Add(new GetEmployeeDTO()
                {
                    Id = employee.Id,
                    ProfilePictureUrl = employee.ProfilePictureUrl,
                    EmployeeCode = employee.EmployeeCode,
                    FirstName = employee.FirstName,
                    MiddleName = employee.MiddleName,
                    LastName = employee.LastName,
                    Email = employee.Email,
                    Department = employee.Department?.Name,
                    Designation = employee.Designation?.Title,
                    JoiningDate = employee.JoiningDate,
                    Status = employee.Status
                });
            }
            return result;
        }

        public async Task<IEnumerable<EmployeeDTO>> GetAllPageFilter(string column, string Operator, string value)
        {
            //if (column == "Department")
            //{
            //    PropertyInfo propertyInfoD = typeof(Department).GetProperty(nameof(Department.Name));
            //    Type typeD = propertyInfoD.PropertyType;
            //    object convertedValueD = Convert.ChangeType(value, typeD);

            //    ParameterExpression paramD = Expression.Parameter(typeof(Employee), "p");
            //    MemberExpression memberD = Expression.Property(paramD, column);
            //    MemberExpression memberExpression = Expression.Property(memberD, nameof(Employee.Department.Name));
            //    ConstantExpression constantD = Expression.Constant(convertedValueD);
            //    BinaryExpression expressionD = Expression.Equal(memberExpression, constantD);
            //    Expression<Func<Employee, bool>> exp = Expression.Lambda<Func<Employee, bool>>(expressionD, paramD);
            //    var employeesD = await _employeeRepository.GetEmployeesByFilter(exp);
            //    return ConvertToDTOList(employeesD);
            //}

            // Reflections
            PropertyInfo propertyInfo = typeof(Employee).GetProperty(column);
            Type type = propertyInfo.PropertyType;
            object convertedValue = Convert.ChangeType(value, type);

            //Expression tress
            ParameterExpression param = Expression.Parameter(typeof(Employee), "p");
            MemberExpression member = Expression.Property(param, column);
            ConstantExpression constant = Expression.Constant(convertedValue);
            BinaryExpression expression = null;
            if (Operator == "eq")
            {
                expression = Expression.Equal(member, constant);
            }
            else if (Operator == "neq")
            {
                expression = Expression.NotEqual(member, constant);
            }
            else if (Operator == "gt")
            {
                expression = Expression.GreaterThan(member, constant);
            }
            else if (Operator == "gte")
            {
                expression = Expression.GreaterThanOrEqual(member, constant);
            }
            else if (Operator == "lt")
            {
                expression = Expression.LessThan(member, constant);
            }
            else if (Operator == "lte")
            {
                expression = Expression.LessThanOrEqual(member, constant);
            }
            Expression<Func<Employee, bool>> lambda = Expression.Lambda<Func<Employee, bool>>(expression, param);
            var employees = await _employeeRepository.GetEmployeesByFilter(lambda);
            return ConvertToDTOList(employees);
        }

        public async Task<int> GetEmpCode()
        {
            return await _employeeRepository.GetCode();
        }

        public async Task Update(EmployeeDTO employee)
        {
            await _employeeRepository.Update(ConvertToEmployee(employee));
        }
    }
}
