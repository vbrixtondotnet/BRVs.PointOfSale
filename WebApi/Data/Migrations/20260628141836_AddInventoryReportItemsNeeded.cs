using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace POS.WebApi.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddInventoryReportItemsNeeded : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "InventoryReportItemsNeeded",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ReportId = table.Column<int>(type: "int", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(300)", maxLength: 300, nullable: false),
                    DateCreated = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_InventoryReportItemsNeeded", x => x.Id);
                    table.ForeignKey(
                        name: "FK_InventoryReportItemsNeeded_InventoryReportMasters_ReportId",
                        column: x => x.ReportId,
                        principalTable: "InventoryReportMasters",
                        principalColumn: "ReportId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_InventoryReportItemsNeeded_ReportId",
                table: "InventoryReportItemsNeeded",
                column: "ReportId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "InventoryReportItemsNeeded");
        }
    }
}
