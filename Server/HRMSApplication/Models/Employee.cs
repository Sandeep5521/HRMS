
using Microsoft.AspNetCore.Mvc.ModelBinding.Validation;
using System.ComponentModel.DataAnnotations;

namespace HRMSApplication.Models
{
    public class Employee
    {
        public int Id { get; set; }

        // Personal Information

        [MaxLength(500)]
        public string? ProfilePictureUrl { get; set; }

        [Required]
        [MaxLength(50)]
        public string EmployeeCode { get; set; } = string.Empty;

        [Required]
        [MaxLength(50)]
        public string FirstName { get; set; } = string.Empty;

        [MaxLength(50)]
        public string? MiddleName { get; set; }

        [Required]
        [MaxLength(50)]
        public string LastName { get; set; } = string.Empty;

        public DateTime DateOfBirth { get; set; }

        [Required]
        public string Gender { get; set; } = string.Empty;

        public string? MaritalStatus { get; set; }


        // Contact Information

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        [MaxLength(15)]
        public string PhoneNumber { get; set; } = string.Empty;

        [MaxLength(15)]
        public string? AlternatePhone { get; set; }

        [Required]
        public string Address { get; set; } = string.Empty;


        // Employment Information

        public int DepartmentId { get; set; }

        [ValidateNever]
        public Department Department { get; set; } = null!;

        public int DesignationId { get; set; }

        [ValidateNever]
        public Designation Designation { get; set; } = null!;

        [Required]
        public string EmploymentType { get; set; } = string.Empty;

        public DateTime JoiningDate { get; set; }

        public string? ReportingManagerID { get; set; }

        public Employee? ReportingManager { get; set; }

        public ICollection<Employee> Reportings { get; set; }
            = new List<Employee>();

        public string? WorkLocation { get; set; }

        public string Status { get; set; } = "Active";


        // Salary Information

        public decimal AnnualCTC { get; set; }

        public decimal BasicSalary { get; set; }

        public string PaymentType { get; set; } = "Monthly";
    }
}
