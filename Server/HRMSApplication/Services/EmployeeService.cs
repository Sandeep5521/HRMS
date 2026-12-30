using HRMSApplication.Contracts;
using HRMSApplication.Models;
using System.Linq.Expressions;
using System.Reflection;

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

        public async Task<IEnumerable<Employee>?> GetAllPageFilter(string column,string Operator,string value)
        {
            // Reflections
            PropertyInfo propertyInfo = typeof(Employee).GetProperty(column);
            Type type = propertyInfo.PropertyType;
            object convertedValue = Convert.ChangeType(value,type);

            //Expression tress
            ParameterExpression param = Expression.Parameter(typeof(Employee),"p");
            MemberExpression member = Expression.Property(param, column);
            ConstantExpression constant = Expression.Constant(convertedValue);
            BinaryExpression expression = null;
            if(Operator == "eq")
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
            return await _employeeRepository.GetEmployeesByFilter(lambda);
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
