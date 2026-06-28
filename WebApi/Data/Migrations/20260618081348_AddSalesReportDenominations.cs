using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace POS.WebApi.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddSalesReportDenominations : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "Deno10",
                table: "SalesReports",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "Deno100",
                table: "SalesReports",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "Deno1000",
                table: "SalesReports",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "Deno20",
                table: "SalesReports",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "Deno5",
                table: "SalesReports",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "Deno50",
                table: "SalesReports",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "Deno500",
                table: "SalesReports",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Deno10",
                table: "SalesReports");

            migrationBuilder.DropColumn(
                name: "Deno100",
                table: "SalesReports");

            migrationBuilder.DropColumn(
                name: "Deno1000",
                table: "SalesReports");

            migrationBuilder.DropColumn(
                name: "Deno20",
                table: "SalesReports");

            migrationBuilder.DropColumn(
                name: "Deno5",
                table: "SalesReports");

            migrationBuilder.DropColumn(
                name: "Deno50",
                table: "SalesReports");

            migrationBuilder.DropColumn(
                name: "Deno500",
                table: "SalesReports");
        }
    }
}
