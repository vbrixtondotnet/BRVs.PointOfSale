using Microsoft.AspNetCore.Mvc;
using POS.WebApi.API.Models;
using POS.WebApi.Services.Interfaces;
using SubmitInventoryStartItemDto = POS.WebApi.Services.Dtos.SubmitInventoryStartItemDto;

namespace POS.WebApi.API.Controllers;

[ApiController]
[Route("api/inventorystart")]
public class InventoryStartController : ControllerBase
{
    private const int LoggedInUserId = 1;

    private readonly IInventoryStartService _inventoryStartService;
    private readonly IUserService _userService;

    public InventoryStartController(
        IInventoryStartService inventoryStartService,
        IUserService userService)
    {
        _inventoryStartService = inventoryStartService;
        _userService = userService;
    }

    [HttpGet("yesterday")]
    public async Task<ActionResult<IReadOnlyList<LatestInventoryDto>>> GetYesterday(
        CancellationToken cancellationToken)
    {
        var user = await _userService.GetByIdAsync(LoggedInUserId, cancellationToken);

        if (user is null)
        {
            return NotFound();
        }

        var records = await _inventoryStartService.GetYesterdayByUserBranchAsync(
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

    [HttpPost("save")]
    public async Task<ActionResult<SubmitInventoryStartResponse>> Save(
        [FromBody] SubmitInventoryStartRequest request,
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
            .Select(item => new SubmitInventoryStartItemDto
            {
                ItemId = item.ItemId,
                QtyEnd = item.QtyEnd,
            })
            .ToList();

        var result = await _inventoryStartService.SubmitAsync(
            LoggedInUserId,
            items,
            cancellationToken);

        if (result is null)
        {
            return BadRequest("Unable to save inventory start.");
        }

        return Ok(new SubmitInventoryStartResponse
        {
            RecordCount = result.RecordCount,
            StartDate = result.StartDate,
        });
    }
}
