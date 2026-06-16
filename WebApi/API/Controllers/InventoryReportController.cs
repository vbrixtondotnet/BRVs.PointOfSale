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

        var result = await _inventoryReportService.SubmitAsync(
            LoggedInUserId,
            items,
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
}
