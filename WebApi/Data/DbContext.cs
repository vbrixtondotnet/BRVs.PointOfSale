using Microsoft.EntityFrameworkCore;
using POS.WebApi.Data.Entities;

namespace POS.WebApi.Data;

public class POSDbContext : DbContext
{
    private static readonly DateTime SeedDate = new(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc);

    private static readonly DateOnly SeedInventoryListDate = new(2026, 6, 15);

    private static readonly DateTime SeedInventoryListAuditDate = new(2026, 6, 15, 0, 0, 0, DateTimeKind.Utc);

    private static readonly DateOnly SeedInventoryStartDate = new(2026, 6, 16);

    private static readonly DateTime SeedInventoryStartAuditDate = new(2026, 6, 16, 0, 0, 0, DateTimeKind.Utc);

    public POSDbContext(DbContextOptions<POSDbContext> options)
        : base(options)
    {
    }

    public DbSet<Branch> Branches => Set<Branch>();

    public DbSet<Role> Roles => Set<Role>();

    public DbSet<User> Users => Set<User>();

    public DbSet<InventoryItem> InventoryItems => Set<InventoryItem>();

    public DbSet<InventoryList> InventoryLists => Set<InventoryList>();

    public DbSet<BranchInventorySettings> BranchInventorySettings => Set<BranchInventorySettings>();

    public DbSet<InventoryStart> InventoryStarts => Set<InventoryStart>();

    public DbSet<InventoryReport> InventoryReports => Set<InventoryReport>();

    public DbSet<Replenishment> Replenishments => Set<Replenishment>();

    public DbSet<InventoryReportMaster> InventoryReportMasters => Set<InventoryReportMaster>();

    public DbSet<SalesReport> SalesReports => Set<SalesReport>();

    public DbSet<SalesReportsExpense> SalesReportsExpenses => Set<SalesReportsExpense>();

    public DbSet<InventoryReportItemsNeeded> InventoryReportItemsNeeded => Set<InventoryReportItemsNeeded>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Branch>(entity =>
        {
            entity.ToTable("Branches");
            entity.HasKey(branch => branch.Id);
            entity.Property(branch => branch.BranchCode).IsRequired().HasMaxLength(50);
            entity.Property(branch => branch.Name).IsRequired().HasMaxLength(200);
            entity.Property(branch => branch.Location).IsRequired().HasMaxLength(300);
            entity.HasIndex(branch => branch.BranchCode).IsUnique();

            entity.HasData(new Branch
            {
                Id = 1,
                BranchCode = "CM-001",
                Name = "Centro-Mandaue",
                Location = "Centro, Mandaue City",
                DateCreated = SeedDate,
                DateModified = SeedDate,
            });
        });

        modelBuilder.Entity<Role>(entity =>
        {
            entity.ToTable("Roles");
            entity.HasKey(role => role.Id);
            entity.Property(role => role.Name).IsRequired().HasMaxLength(100);
            entity.HasIndex(role => role.Name).IsUnique();

            entity.HasData(
                new Role { Id = 1, Name = "Admin" },
                new Role { Id = 2, Name = "SuperAdmin" },
                new Role { Id = 3, Name = "Staff" });
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.ToTable("Users");
            entity.HasKey(user => user.Id);
            entity.Property(user => user.FirstName).IsRequired().HasMaxLength(100);
            entity.Property(user => user.LastName).IsRequired().HasMaxLength(100);
            entity.Property(user => user.UserName).IsRequired().HasMaxLength(100);
            entity.Property(user => user.PinCode).IsRequired().HasMaxLength(20);
            entity.HasIndex(user => user.UserName).IsUnique();

            entity.HasOne(user => user.Branch)
                .WithMany(branch => branch.Users)
                .HasForeignKey(user => user.BranchId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasData(new User
            {
                Id = 1,
                FirstName = "Francis",
                LastName = "Carueva",
                BranchId = 1,
                UserName = "FrancisC01",
                PinCode = "12345",
            });
        });

        modelBuilder.Entity<InventoryItem>(entity =>
        {
            entity.ToTable("InventoryItems");
            entity.HasKey(item => item.Id);
            entity.Property(item => item.Name).IsRequired().HasMaxLength(200);
            entity.Property(item => item.Unit).IsRequired().HasMaxLength(50);
            entity.Property(item => item.UnitCost).HasPrecision(18, 2);
            entity.HasIndex(item => item.Name).IsUnique();

            entity.HasData(
                new InventoryItem
                {
                    Id = 1,
                    Name = "Pork",
                    Unit = "Pack",
                    UnitCost = 200m,
                    DateCreated = SeedDate,
                    DateModified = SeedDate,
                },
                new InventoryItem
                {
                    Id = 2,
                    Name = "Beef",
                    Unit = "Pack",
                    UnitCost = 200m,
                    DateCreated = SeedDate,
                    DateModified = SeedDate,
                },
                new InventoryItem
                {
                    Id = 3,
                    Name = "Liver",
                    Unit = "Pack",
                    UnitCost = 200m,
                    DateCreated = SeedDate,
                    DateModified = SeedDate,
                },
                new InventoryItem
                {
                    Id = 4,
                    Name = "Eggs",
                    Unit = "Tray",
                    UnitCost = 245m,
                    DateCreated = SeedDate,
                    DateModified = SeedDate,
                },
                new InventoryItem
                {
                    Id = 5,
                    Name = "Fresh Miki",
                    Unit = "Bag",
                    UnitCost = 210m,
                    DateCreated = SeedDate,
                    DateModified = SeedDate,
                },
                new InventoryItem
                {
                    Id = 6,
                    Name = "Chicharon",
                    Unit = "Pack",
                    UnitCost = 150m,
                    DateCreated = SeedDate,
                    DateModified = SeedDate,
                });
        });

        modelBuilder.Entity<InventoryList>(entity =>
        {
            entity.ToTable("InventoryLists");
            entity.HasKey(list => list.Id);
            entity.Property(list => list.QtyStart).IsRequired();
            entity.Property(list => list.QtyEnd).IsRequired();
            entity.Property(list => list.Date).HasColumnType("date");

            entity.HasOne(list => list.InventoryItem)
                .WithMany(item => item.InventoryLists)
                .HasForeignKey(list => list.InventoryItemId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(list => list.Branch)
                .WithMany(branch => branch.InventoryLists)
                .HasForeignKey(list => list.BranchId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasData(
                new InventoryList
                {
                    Id = 1,
                    InventoryItemId = 1,
                    BranchId = 1,
                    QtyStart = 10,
                    QtyEnd = 8,
                    Date = SeedInventoryListDate,
                    DateCreated = SeedInventoryListAuditDate,
                    DateModified = SeedInventoryListAuditDate,
                },
                new InventoryList
                {
                    Id = 2,
                    InventoryItemId = 2,
                    BranchId = 1,
                    QtyStart = 10,
                    QtyEnd = 8,
                    Date = SeedInventoryListDate,
                    DateCreated = SeedInventoryListAuditDate,
                    DateModified = SeedInventoryListAuditDate,
                },
                new InventoryList
                {
                    Id = 3,
                    InventoryItemId = 3,
                    BranchId = 1,
                    QtyStart = 10,
                    QtyEnd = 8,
                    Date = SeedInventoryListDate,
                    DateCreated = SeedInventoryListAuditDate,
                    DateModified = SeedInventoryListAuditDate,
                },
                new InventoryList
                {
                    Id = 4,
                    InventoryItemId = 4,
                    BranchId = 1,
                    QtyStart = 30,
                    QtyEnd = 25,
                    Date = SeedInventoryListDate,
                    DateCreated = SeedInventoryListAuditDate,
                    DateModified = SeedInventoryListAuditDate,
                },
                new InventoryList
                {
                    Id = 5,
                    InventoryItemId = 5,
                    BranchId = 1,
                    QtyStart = 5,
                    QtyEnd = 5,
                    Date = SeedInventoryListDate,
                    DateCreated = SeedInventoryListAuditDate,
                    DateModified = SeedInventoryListAuditDate,
                },
                new InventoryList
                {
                    Id = 6,
                    InventoryItemId = 6,
                    BranchId = 1,
                    QtyStart = 5,
                    QtyEnd = 5,
                    Date = SeedInventoryListDate,
                    DateCreated = SeedInventoryListAuditDate,
                    DateModified = SeedInventoryListAuditDate,
                });
        });

        modelBuilder.Entity<BranchInventorySettings>(entity =>
        {
            entity.ToTable("BranchInventorySettings");
            entity.HasKey(settings => settings.Id);
            entity.Property(settings => settings.BeginningQty).IsRequired();
            entity.Property(settings => settings.CriticalQty).IsRequired();
            entity.Property(settings => settings.CurrentQty).IsRequired();
            entity.Property(settings => settings.TotalQty).IsRequired();
            entity.Property(settings => settings.TotalUsed).IsRequired();
            entity.HasIndex(settings => new { settings.BranchId, settings.InventoryItemId }).IsUnique();

            entity.HasOne(settings => settings.InventoryItem)
                .WithMany(item => item.BranchInventorySettings)
                .HasForeignKey(settings => settings.InventoryItemId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(settings => settings.Branch)
                .WithMany(branch => branch.BranchInventorySettings)
                .HasForeignKey(settings => settings.BranchId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasData(
                new BranchInventorySettings
                {
                    Id = 1,
                    InventoryItemId = 1,
                    BranchId = 1,
                    BeginningQty = 10,
                    CriticalQty = 0,
                    CurrentQty = 10,
                    TotalQty = 10,
                    TotalUsed = 0,
                    DateCreated = SeedDate,
                    DateModified = SeedDate,
                },
                new BranchInventorySettings
                {
                    Id = 2,
                    InventoryItemId = 2,
                    BranchId = 1,
                    BeginningQty = 10,
                    CriticalQty = 0,
                    CurrentQty = 10,
                    TotalQty = 10,
                    TotalUsed = 0,
                    DateCreated = SeedDate,
                    DateModified = SeedDate,
                },
                new BranchInventorySettings
                {
                    Id = 3,
                    InventoryItemId = 3,
                    BranchId = 1,
                    BeginningQty = 10,
                    CriticalQty = 0,
                    CurrentQty = 10,
                    TotalQty = 10,
                    TotalUsed = 0,
                    DateCreated = SeedDate,
                    DateModified = SeedDate,
                },
                new BranchInventorySettings
                {
                    Id = 4,
                    InventoryItemId = 4,
                    BranchId = 1,
                    BeginningQty = 150,
                    CriticalQty = 0,
                    CurrentQty = 150,
                    TotalQty = 150,
                    TotalUsed = 0,
                    DateCreated = SeedDate,
                    DateModified = SeedDate,
                },
                new BranchInventorySettings
                {
                    Id = 5,
                    InventoryItemId = 5,
                    BranchId = 1,
                    BeginningQty = 2,
                    CriticalQty = 0,
                    CurrentQty = 2,
                    TotalQty = 2,
                    TotalUsed = 0,
                    DateCreated = SeedDate,
                    DateModified = SeedDate,
                },
                new BranchInventorySettings
                {
                    Id = 6,
                    InventoryItemId = 6,
                    BranchId = 1,
                    BeginningQty = 4,
                    CriticalQty = 0,
                    CurrentQty = 4,
                    TotalQty = 4,
                    TotalUsed = 0,
                    DateCreated = SeedDate,
                    DateModified = SeedDate,
                });
        });

        modelBuilder.Entity<InventoryStart>(entity =>
        {
            entity.ToTable("InventoryStarts");
            entity.HasKey(start => start.Id);
            entity.Property(start => start.QtyStart).IsRequired();
            entity.Property(start => start.Date).HasColumnType("date");
            entity.HasIndex(start => new { start.BranchId, start.InventoryId, start.Date }).IsUnique();

            entity.HasOne(start => start.InventoryItem)
                .WithMany(item => item.InventoryStarts)
                .HasForeignKey(start => start.InventoryId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(start => start.Branch)
                .WithMany(branch => branch.InventoryStarts)
                .HasForeignKey(start => start.BranchId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasData(
                new InventoryStart
                {
                    Id = 1,
                    InventoryId = 1,
                    BranchId = 1,
                    QtyStart = 10,
                    Date = SeedInventoryStartDate,
                    DateCreated = SeedInventoryStartAuditDate,
                    DateModified = SeedInventoryStartAuditDate,
                },
                new InventoryStart
                {
                    Id = 2,
                    InventoryId = 2,
                    BranchId = 1,
                    QtyStart = 10,
                    Date = SeedInventoryStartDate,
                    DateCreated = SeedInventoryStartAuditDate,
                    DateModified = SeedInventoryStartAuditDate,
                },
                new InventoryStart
                {
                    Id = 3,
                    InventoryId = 3,
                    BranchId = 1,
                    QtyStart = 10,
                    Date = SeedInventoryStartDate,
                    DateCreated = SeedInventoryStartAuditDate,
                    DateModified = SeedInventoryStartAuditDate,
                },
                new InventoryStart
                {
                    Id = 4,
                    InventoryId = 4,
                    BranchId = 1,
                    QtyStart = 150,
                    Date = SeedInventoryStartDate,
                    DateCreated = SeedInventoryStartAuditDate,
                    DateModified = SeedInventoryStartAuditDate,
                },
                new InventoryStart
                {
                    Id = 5,
                    InventoryId = 5,
                    BranchId = 1,
                    QtyStart = 2,
                    Date = SeedInventoryStartDate,
                    DateCreated = SeedInventoryStartAuditDate,
                    DateModified = SeedInventoryStartAuditDate,
                },
                new InventoryStart
                {
                    Id = 6,
                    InventoryId = 6,
                    BranchId = 1,
                    QtyStart = 4,
                    Date = SeedInventoryStartDate,
                    DateCreated = SeedInventoryStartAuditDate,
                    DateModified = SeedInventoryStartAuditDate,
                });
        });

        modelBuilder.Entity<InventoryReportMaster>(entity =>
        {
            entity.ToTable("InventoryReportMasters");
            entity.HasKey(master => master.ReportId);
            entity.Property(master => master.ReportDate).HasColumnType("date");
            entity.HasIndex(master => new { master.BranchId, master.ReportDate }).IsUnique();

            entity.HasOne(master => master.User)
                .WithMany(user => user.InventoryReportMasters)
                .HasForeignKey(master => master.UserId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(master => master.Branch)
                .WithMany(branch => branch.InventoryReportMasters)
                .HasForeignKey(master => master.BranchId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<InventoryReport>(entity =>
        {
            entity.ToTable("InventoryReports");
            entity.HasKey(report => report.Id);
            entity.Property(report => report.ItemName).IsRequired().HasMaxLength(200);
            entity.Property(report => report.Unit).IsRequired().HasMaxLength(50);
            entity.Property(report => report.UnitCost).HasPrecision(18, 2);
            entity.Property(report => report.QtyStart).IsRequired();
            entity.Property(report => report.QtyEnd).IsRequired();

            entity.HasOne(report => report.Report)
                .WithMany(master => master.InventoryReports)
                .HasForeignKey(report => report.ReportId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(report => report.InventoryItem)
                .WithMany(item => item.InventoryReports)
                .HasForeignKey(report => report.ItemId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Replenishment>(entity =>
        {
            entity.ToTable("Replenishments");
            entity.HasKey(replenishment => replenishment.Id);
            entity.Property(replenishment => replenishment.ItemName).IsRequired().HasMaxLength(200);
            entity.Property(replenishment => replenishment.UnitCost).HasPrecision(18, 2);
            entity.Property(replenishment => replenishment.QtyEnd).IsRequired();
            entity.Property(replenishment => replenishment.CriticalQty).IsRequired();

            entity.HasOne(replenishment => replenishment.Report)
                .WithMany(master => master.Replenishments)
                .HasForeignKey(replenishment => replenishment.ReportId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(replenishment => replenishment.InventoryItem)
                .WithMany(item => item.Replenishments)
                .HasForeignKey(replenishment => replenishment.ItemId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<SalesReport>(entity =>
        {
            entity.ToTable("SalesReports");
            entity.HasKey(report => report.Id);
            entity.Property(report => report.ReportDate).HasColumnType("date");
            entity.Property(report => report.CashStartAmount).HasPrecision(18, 2);
            entity.Property(report => report.GcashTotalAmount).HasPrecision(18, 2);
            entity.Property(report => report.CashEndTotal).HasPrecision(18, 2);
            entity.Property(report => report.CashBalance).HasPrecision(18, 2);
            entity.Property(report => report.NetSales).HasPrecision(18, 2);
            entity.Property(report => report.CashOut).HasPrecision(18, 2);
            entity.Property(report => report.Deno5).HasDefaultValue(0);
            entity.Property(report => report.Deno10).HasDefaultValue(0);
            entity.Property(report => report.Deno20).HasDefaultValue(0);
            entity.Property(report => report.Deno50).HasDefaultValue(0);
            entity.Property(report => report.Deno100).HasDefaultValue(0);
            entity.Property(report => report.Deno500).HasDefaultValue(0);
            entity.Property(report => report.Deno1000).HasDefaultValue(0);
            entity.HasIndex(report => new { report.BranchId, report.ReportDate }).IsUnique();

            entity.HasOne(report => report.User)
                .WithMany(user => user.SalesReports)
                .HasForeignKey(report => report.UserId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(report => report.Branch)
                .WithMany(branch => branch.SalesReports)
                .HasForeignKey(report => report.BranchId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<SalesReportsExpense>(entity =>
        {
            entity.ToTable("SalesReportsExpenses");
            entity.HasKey(expense => expense.Id);
            entity.Property(expense => expense.Description).IsRequired().HasMaxLength(300);
            entity.Property(expense => expense.Amount).HasPrecision(18, 2).IsRequired();

            entity.HasOne(expense => expense.Report)
                .WithMany(report => report.Expenses)
                .HasForeignKey(expense => expense.ReportId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<InventoryReportItemsNeeded>(entity =>
        {
            entity.ToTable("InventoryReportItemsNeeded");
            entity.HasKey(item => item.Id);
            entity.Property(item => item.Description).IsRequired().HasMaxLength(300);
            entity.Property(item => item.DateCreated).IsRequired();

            entity.HasOne(item => item.Report)
                .WithMany(master => master.ItemsNeeded)
                .HasForeignKey(item => item.ReportId)
                .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
