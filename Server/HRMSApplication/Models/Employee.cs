namespace HRMSApplication.Models
{
    public class Employee
    {
        public int Id { get; set; }

        public string EmployeeCode { get; set; } = string.Empty;

        public string FirstName { get; set; } = string.Empty;

        public string LastName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        // Department relationship
        public int DepartmentId { get; set; }

        public Department Department { get; set; } = null!;

        // Designation relationship
        public int DesignationId { get; set; }

        public Designation Designation { get; set; } = null!;

        // Self-referencing relationship
        public int? ReportingManagerID { get; set; }

        public Employee? ReportingManager { get; set; }

        public ICollection<Employee> Reportings { get; set; }
            = new List<Employee>();

        public DateTime JoiningDate { get; set; }

        public decimal Salary { get; set; }

        public string Status { get; set; } = "Active";
    }
}