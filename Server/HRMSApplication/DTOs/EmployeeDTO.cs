using HRMSApplication.Models;
using Microsoft.AspNetCore.Mvc.ModelBinding.Validation;
using System.ComponentModel.DataAnnotations;

namespace HRMSApplication.DTOs
{
    public class EmployeeDTO
    {

        // Personal Information

        public int Id { get; set; }

        public string? ProfilePictureUrl { get; set; }

        public string EmployeeCode { get; set; } = string.Empty;

        public string FirstName { get; set; } = string.Empty;

        public string? MiddleName { get; set; }

        public string LastName { get; set; } = string.Empty;

        public DateTime DateOfBirth { get; set; }

        public string Gender { get; set; } = string.Empty;

        public string? MaritalStatus { get; set; }


        // Contact Information

        public string Email { get; set; } = string.Empty;

        public string PhoneNumber { get; set; } = string.Empty;

        public string? AlternatePhone { get; set; }

        public string Address { get; set; } = string.Empty;


        // Employment Information

        public int DepartmentId { get; set; }

        public int DesignationId { get; set; }

        public string EmploymentType { get; set; } = string.Empty;

        public DateTime JoiningDate { get; set; }

        public string? ReportingManagerID { get; set; }

        public string? WorkLocation { get; set; }

        public string Status { get; set; }


        // Salary Information

        public decimal AnnualCTC { get; set; }

        public decimal BasicSalary { get; set; }

        public string PaymentType { get; set; }
    }
}
