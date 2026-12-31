namespace HRMSApplication.DTOs
{
    public class GetEmployeeDTO
    {
        public int Id { get; set; }

        public string? ProfilePictureUrl { get; set; }

        public string EmployeeCode { get; set; } = string.Empty;

        public string FirstName { get; set; } = string.Empty;

        public string? MiddleName { get; set; }

        public string LastName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string Department { get; set; }

        public string Designation { get; set; }

        public DateTime JoiningDate { get; set; }

        public string Status { get; set; }
    }
}
