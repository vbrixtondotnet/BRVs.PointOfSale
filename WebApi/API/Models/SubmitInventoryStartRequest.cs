namespace POS.WebApi.API.Models;

public class SubmitInventoryStartRequest
{
    public required IReadOnlyList<SubmitInventoryStartItemRequest> Items { get; set; }
}
