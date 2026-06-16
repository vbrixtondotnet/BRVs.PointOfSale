using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace POS.WebApi.Data.Migrations
{
    /// <inheritdoc />
    public partial class SeedInventoryStart : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "InventoryStarts",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    InventoryId = table.Column<int>(type: "int", nullable: false),
                    BranchId = table.Column<int>(type: "int", nullable: false),
                    QtyStart = table.Column<int>(type: "int", nullable: false),
                    Date = table.Column<DateOnly>(type: "date", nullable: false),
                    DateCreated = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateModified = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_InventoryStarts", x => x.Id);
                    table.ForeignKey(
                        name: "FK_InventoryStarts_Branches_BranchId",
                        column: x => x.BranchId,
                        principalTable: "Branches",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_InventoryStarts_InventoryItems_InventoryId",
                        column: x => x.InventoryId,
                        principalTable: "InventoryItems",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.InsertData(
                table: "InventoryStarts",
                columns: new[] { "Id", "BranchId", "Date", "DateCreated", "DateModified", "InventoryId", "QtyStart" },
                values: new object[,]
                {
                    { 1, 1, new DateOnly(2026, 6, 16), new DateTime(2026, 6, 16, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 6, 16, 0, 0, 0, 0, DateTimeKind.Utc), 1, 10 },
                    { 2, 1, new DateOnly(2026, 6, 16), new DateTime(2026, 6, 16, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 6, 16, 0, 0, 0, 0, DateTimeKind.Utc), 2, 10 },
                    { 3, 1, new DateOnly(2026, 6, 16), new DateTime(2026, 6, 16, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 6, 16, 0, 0, 0, 0, DateTimeKind.Utc), 3, 10 },
                    { 4, 1, new DateOnly(2026, 6, 16), new DateTime(2026, 6, 16, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 6, 16, 0, 0, 0, 0, DateTimeKind.Utc), 4, 150 },
                    { 5, 1, new DateOnly(2026, 6, 16), new DateTime(2026, 6, 16, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 6, 16, 0, 0, 0, 0, DateTimeKind.Utc), 5, 2 },
                    { 6, 1, new DateOnly(2026, 6, 16), new DateTime(2026, 6, 16, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 6, 16, 0, 0, 0, 0, DateTimeKind.Utc), 6, 4 }
                });

            migrationBuilder.CreateIndex(
                name: "IX_InventoryStarts_BranchId_InventoryId_Date",
                table: "InventoryStarts",
                columns: new[] { "BranchId", "InventoryId", "Date" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_InventoryStarts_InventoryId",
                table: "InventoryStarts",
                column: "InventoryId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "InventoryStarts");
        }
    }
}
