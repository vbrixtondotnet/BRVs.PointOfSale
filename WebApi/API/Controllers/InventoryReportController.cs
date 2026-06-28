using Microsoft.AspNetCore.Mvc;
using POS.WebApi.API.Models;
using POS.WebApi.Services.Dtos;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.API.Controllers;

[ApiController]
[Route("api/inventoryreport")]
public class InventoryReportController : ControllerBase
{
    private const int LoggedInUserId = 1;

    private readonly IInventoryReportService _inventoryReportService;
    private readonly IUserService _userService;

    public InventoryReportController(
        IInventoryReportService inventoryReportService,
        IUserService userService)
    {
        _inventoryReportService = inventoryReportService;
        _userService = userService;
    }

    [HttpPost("submit")]
    public async Task<ActionResult<SubmitInventoryReportResponse>> Submit(
        [FromBody] SubmitInventoryReportRequest request,
        CancellationToken cancellationToken)
    {
        var user = await _userService.GetByIdAsync(LoggedInUserId, cancellationToken);

        if (user is null)
        {
            return NotFound();
        }

        if (request.Items is null || request.Items.Count == 0)
        {
            return BadRequest("At least one inventory item is required.");
        }

        var items = request.Items
            .Select(item => new SubmitInventoryReportItemDto
            {
                ItemId = item.ItemId,
                ItemName = item.ItemName,
                QtyStart = item.QtyStart,
                QtyEnd = item.QtyEnd,
                Unit = item.Unit,
                UnitCost = item.UnitCost,
            })
            .ToList();

        var itemsNeeded = request.ItemsNeeded?
            .Select(item => new SubmitInventoryReportItemsNeededDto
            {
                Description = item.Description,
            })
            .ToList() ?? [];

        var result = await _inventoryReportService.SubmitAsync(
            LoggedInUserId,
            items,
            itemsNeeded,
            cancellationToken);

        if (result is null)
        {
            return BadRequest("Unable to submit inventory report.");
        }

        return Ok(new SubmitInventoryReportResponse
        {
            InventoryReportCount = result.InventoryReportCount,
            ReplenishmentCount = result.ReplenishmentCount,
            ReportDate = result.ReportDate,
        });
    }

    [HttpGet("masters")]
    public async Task<ActionResult<IReadOnlyList<InventoryReportMasterListResponse>>> GetMasters(
        CancellationToken cancellationToken)
    {
        var user = await _userService.GetByIdAsync(LoggedInUserId, cancellationToken);

        if (user is null)
        {
            return NotFound();
        }

        var masters = await _inventoryReportService.GetMastersByUserBranchAsync(
            LoggedInUserId,
            cancellationToken);

        return Ok(masters.Select(master => new InventoryReportMasterListResponse
        {
            ReportId = master.ReportId,
            ReportDate = master.ReportDate,
            SubmittedBy = master.SubmittedBy,
        }).ToList());
    }

    [HttpGet("{reportId:int}")]
    public async Task<ActionResult<InventoryReportDetailResponse>> GetDetail(
        int reportId,
        CancellationToken cancellationToken)
    {
        var user = await _userService.GetByIdAsync(LoggedInUserId, cancellationToken);

        if (user is null)
        {
            return NotFound();
        }

        var detail = await _inventoryReportService.GetDetailAsync(
            reportId,
            LoggedInUserId,
            cancellationToken);

        if (detail is null)
        {
            return NotFound();
        }

        return Ok(new InventoryReportDetailResponse
        {
            ReportId = detail.ReportId,
            ReportDate = detail.ReportDate,
            BranchId = detail.BranchId,
            UserId = detail.UserId,
            Items = detail.Items
                .Select(item => new InventoryReportDetailItemResponse
                {
                    ItemId = item.ItemId,
                    ItemName = item.ItemName,
                    QtyStart = item.QtyStart,
                    QtyEnd = item.QtyEnd,
                    Unit = item.Unit,
                    UnitCost = item.UnitCost,
                })
                .ToList(),
            Replenishments = detail.Replenishments
                .Select(replenishment => new InventoryReportDetailReplenishmentResponse
                {
                    ItemId = replenishment.ItemId,
                    ItemName = replenishment.ItemName,
                    QtyEnd = replenishment.QtyEnd,
                    CriticalQty = replenishment.CriticalQty,
                    UnitCost = replenishment.UnitCost,
                })
                .ToList(),
            ItemsNeeded = detail.ItemsNeeded
                .Select(item => new InventoryReportDetailItemsNeededResponse
                {
                    Description = item.Description,
                })
                .ToList(),
        });
    }
}
