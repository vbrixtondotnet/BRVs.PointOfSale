using Microsoft.AspNetCore.Mvc;
using POS.WebApi.API.Models;
using POS.WebApi.Services.Interfaces;

namespace POS.WebApi.API.Controllers;

[ApiController]
[Route("api/inventorylist")]
public class InventoryListController : ControllerBase
{
    private const int LoggedInUserId = 1;

    private readonly IInventoryListService _inventoryListService;
    private readonly IUserService _userService;

    public InventoryListController(
        IInventoryListService inventoryListService,
        IUserService userService)
    {
        _inventoryListService = inventoryListService;
        _userService = userService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<InventoryListDto>>> Get(
        CancellationToken cancellationToken)
    {
        var user = await _userService.GetByIdAsync(LoggedInUserId, cancellationToken);

        if (user is null)
        {
            return NotFound();
        }

        var records = await _inventoryListService.GetInventoryListByBranch(
            user.BranchId,
            DateTime.Today,
            cancellationToken);

        var result = records
            .Select(record => new InventoryListDto
            {
                Id = record.Id,
                InventoryItemId = record.InventoryItemId,
                Name = record.Name,
                QtyStart = record.QtyStart,
                QtyEnd = record.QtyEnd,
                Date = record.Date,
                DateCreated = record.DateCreated,
                DateModified = record.DateModified,
            })
            .ToList();

        return Ok(result);
    }

    [HttpGet("latest")]
    public async Task<ActionResult<IReadOnlyList<LatestInventoryDto>>> GetLatest(
        CancellationToken cancellationToken)
    {
        var records = await _inventoryListService.GetLatestInventoryList(
            LoggedInUserId,
            cancellationToken);

        var result = records
            .Select(record => new LatestInventoryDto
            {
                ItemId = record.ItemId,
                ItemName = record.ItemName,
                QtyStart = record.QtyStart,
                QtyEnd = record.QtyStart,
                Unit = record.Unit,
                UnitCost = record.UnitCost,
            })
            .ToList();

        return Ok(result);
    }
}
