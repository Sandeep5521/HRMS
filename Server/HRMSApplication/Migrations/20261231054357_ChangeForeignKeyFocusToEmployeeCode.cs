using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace HRMSApplication.Migrations
{
    /// <inheritdoc />
    public partial class ChangeForeignKeyFocusToEmployeeCode : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Employees_Employees_ReportingManagerID",
                table: "Employees");

            migrationBuilder.AlterColumn<string>(
                name: "ReportingManagerID",
                table: "Employees",
                type: "nvarchar(50)",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "int",
                oldNullable: true);

            migrationBuilder.AddUniqueConstraint(
                name: "AK_Employees_EmployeeCode",
                table: "Employees",
                column: "EmployeeCode");

            migrationBuilder.AddForeignKey(
                name: "FK_Employees_Employees_ReportingManagerID",
                table: "Employees",
                column: "ReportingManagerID",
                principalTable: "Employees",
                principalColumn: "EmployeeCode",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Employees_Employees_ReportingManagerID",
                table: "Employees");

            migrationBuilder.DropUniqueConstraint(
                name: "AK_Employees_EmployeeCode",
                table: "Employees");

            migrationBuilder.AlterColumn<int>(
                name: "ReportingManagerID",
                table: "Employees",
                type: "int",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "nvarchar(50)",
                oldNullable: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Employees_Employees_ReportingManagerID",
                table: "Employees",
                column: "ReportingManagerID",
                principalTable: "Employees",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
