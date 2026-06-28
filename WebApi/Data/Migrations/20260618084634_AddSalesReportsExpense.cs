using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace POS.WebApi.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddSalesReportsExpense : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "SalesReportsExpenses",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ReportId = table.Column<int>(type: "int", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(300)", maxLength: 300, nullable: false),
                    Amount = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SalesReportsExpenses", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SalesReportsExpenses_SalesReports_ReportId",
                        column: x => x.ReportId,
                        principalTable: "SalesReports",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_SalesReportsExpenses_ReportId",
                table: "SalesReportsExpenses",
                column: "ReportId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "SalesReportsExpenses");
        }
    }
}
