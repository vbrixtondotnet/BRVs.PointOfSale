using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace POS.WebApi.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddInventoryReportMaster : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_InventoryReports_Branches_BranchId",
                table: "InventoryReports");

            migrationBuilder.DropForeignKey(
                name: "FK_InventoryReports_Users_UserId",
                table: "InventoryReports");

            migrationBuilder.DropForeignKey(
                name: "FK_Replenishments_Branches_BranchId",
                table: "Replenishments");

            migrationBuilder.DropForeignKey(
                name: "FK_Replenishments_Users_UserId",
                table: "Replenishments");

            migrationBuilder.DropIndex(
                name: "IX_Replenishments_BranchId",
                table: "Replenishments");

            migrationBuilder.DropIndex(
                name: "IX_InventoryReports_BranchId",
                table: "InventoryReports");

            migrationBuilder.DropColumn(
                name: "BranchId",
                table: "Replenishments");

            migrationBuilder.DropColumn(
                name: "ReportDate",
                table: "Replenishments");

            migrationBuilder.DropColumn(
                name: "BranchId",
                table: "InventoryReports");

            migrationBuilder.DropColumn(
                name: "ReportDate",
                table: "InventoryReports");

            migrationBuilder.RenameColumn(
                name: "UserId",
                table: "Replenishments",
                newName: "ReportId");

            migrationBuilder.RenameIndex(
                name: "IX_Replenishments_UserId",
                table: "Replenishments",
                newName: "IX_Replenishments_ReportId");

            migrationBuilder.RenameColumn(
                name: "UserId",
                table: "InventoryReports",
                newName: "ReportId");

            migrationBuilder.RenameIndex(
                name: "IX_InventoryReports_UserId",
                table: "InventoryReports",
                newName: "IX_InventoryReports_ReportId");

            migrationBuilder.CreateTable(
                name: "InventoryReportMasters",
                columns: table => new
                {
                    ReportId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<int>(type: "int", nullable: false),
                    BranchId = table.Column<int>(type: "int", nullable: false),
                    ReportDate = table.Column<DateOnly>(type: "date", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_InventoryReportMasters", x => x.ReportId);
                    table.ForeignKey(
                        name: "FK_InventoryReportMasters_Branches_BranchId",
                        column: x => x.BranchId,
                        principalTable: "Branches",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_InventoryReportMasters_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_InventoryReportMasters_BranchId_ReportDate",
                table: "InventoryReportMasters",
                columns: new[] { "BranchId", "ReportDate" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_InventoryReportMasters_UserId",
                table: "InventoryReportMasters",
                column: "UserId");

            migrationBuilder.AddForeignKey(
                name: "FK_InventoryReports_InventoryReportMasters_ReportId",
                table: "InventoryReports",
                column: "ReportId",
                principalTable: "InventoryReportMasters",
                principalColumn: "ReportId",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Replenishments_InventoryReportMasters_ReportId",
                table: "Replenishments",
                column: "ReportId",
                principalTable: "InventoryReportMasters",
                principalColumn: "ReportId",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_InventoryReports_InventoryReportMasters_ReportId",
                table: "InventoryReports");

            migrationBuilder.DropForeignKey(
                name: "FK_Replenishments_InventoryReportMasters_ReportId",
                table: "Replenishments");

            migrationBuilder.DropTable(
                name: "InventoryReportMasters");

            migrationBuilder.RenameColumn(
                name: "ReportId",
                table: "Replenishments",
                newName: "UserId");

            migrationBuilder.RenameIndex(
                name: "IX_Replenishments_ReportId",
                table: "Replenishments",
                newName: "IX_Replenishments_UserId");

            migrationBuilder.RenameColumn(
                name: "ReportId",
                table: "InventoryReports",
                newName: "UserId");

            migrationBuilder.RenameIndex(
                name: "IX_InventoryReports_ReportId",
                table: "InventoryReports",
                newName: "IX_InventoryReports_UserId");

            migrationBuilder.AddColumn<int>(
                name: "BranchId",
                table: "Replenishments",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<DateOnly>(
                name: "ReportDate",
                table: "Replenishments",
                type: "date",
                nullable: false,
                defaultValue: new DateOnly(1, 1, 1));

            migrationBuilder.AddColumn<int>(
                name: "BranchId",
                table: "InventoryReports",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<DateOnly>(
                name: "ReportDate",
                table: "InventoryReports",
                type: "date",
                nullable: false,
                defaultValue: new DateOnly(1, 1, 1));

            migrationBuilder.CreateIndex(
                name: "IX_Replenishments_BranchId",
                table: "Replenishments",
                column: "BranchId");

            migrationBuilder.CreateIndex(
                name: "IX_InventoryReports_BranchId",
                table: "InventoryReports",
                column: "BranchId");

            migrationBuilder.AddForeignKey(
                name: "FK_InventoryReports_Branches_BranchId",
                table: "InventoryReports",
                column: "BranchId",
                principalTable: "Branches",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_InventoryReports_Users_UserId",
                table: "InventoryReports",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Replenishments_Branches_BranchId",
                table: "Replenishments",
                column: "BranchId",
                principalTable: "Branches",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Replenishments_Users_UserId",
                table: "Replenishments",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
