using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace POS.WebApi.Data.Migrations
{
    /// <inheritdoc />
    public partial class SeedBranchInventorySettings : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "BranchInventorySettings",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    InventoryItemId = table.Column<int>(type: "int", nullable: false),
                    BranchId = table.Column<int>(type: "int", nullable: false),
                    BeginningQty = table.Column<int>(type: "int", nullable: false),
                    CriticalQty = table.Column<int>(type: "int", nullable: false),
                    CurrentQty = table.Column<int>(type: "int", nullable: false),
                    TotalQty = table.Column<int>(type: "int", nullable: false),
                    TotalUsed = table.Column<int>(type: "int", nullable: false),
                    DateCreated = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateModified = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BranchInventorySettings", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BranchInventorySettings_Branches_BranchId",
                        column: x => x.BranchId,
                        principalTable: "Branches",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_BranchInventorySettings_InventoryItems_InventoryItemId",
                        column: x => x.InventoryItemId,
                        principalTable: "InventoryItems",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.InsertData(
                table: "BranchInventorySettings",
                columns: new[] { "Id", "BeginningQty", "BranchId", "CriticalQty", "CurrentQty", "DateCreated", "DateModified", "InventoryItemId", "TotalQty", "TotalUsed" },
                values: new object[,]
                {
                    { 1, 10, 1, 0, 10, new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 1, 10, 0 },
                    { 2, 10, 1, 0, 10, new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 2, 10, 0 },
                    { 3, 10, 1, 0, 10, new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 3, 10, 0 },
                    { 4, 150, 1, 0, 150, new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 4, 150, 0 },
                    { 5, 2, 1, 0, 2, new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 5, 2, 0 },
                    { 6, 4, 1, 0, 4, new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 1, 1, 0, 0, 0, 0, DateTimeKind.Utc), 6, 4, 0 }
                });

            migrationBuilder.CreateIndex(
                name: "IX_BranchInventorySettings_BranchId_InventoryItemId",
                table: "BranchInventorySettings",
                columns: new[] { "BranchId", "InventoryItemId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_BranchInventorySettings_InventoryItemId",
                table: "BranchInventorySettings",
                column: "InventoryItemId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "BranchInventorySettings");
        }
    }
}
